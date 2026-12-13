import {createSign} from 'node:crypto'
import {AdminError,type AdminEnv,now} from './db'
import type {Metric,SearchRow,SearchSnapshot,Inspection} from './types'
const zero:Metric={clicks:0,impressions:0,ctr:0,position:0}
export function gscConfigured(e:AdminEnv){return Boolean(e.GSC_SERVICE_ACCOUNT_JSON&&e.GSC_SITE_URL)}
async function accessToken(e:AdminEnv){
 if(!gscConfigured(e))throw new AdminError(409,'Підключіть GSC_SERVICE_ACCOUNT_JSON та GSC_SITE_URL у Cloudflare.')
 let key:{client_email:string;private_key:string}
 try{key=JSON.parse(e.GSC_SERVICE_ACCOUNT_JSON!);if(!key.client_email||!key.private_key)throw Error()}catch{throw new AdminError(409,'Некоректний формат service account JSON.')}
 const encode=(x:unknown)=>Buffer.from(JSON.stringify(x)).toString('base64url')
 const unsigned=encode({alg:'RS256',typ:'JWT'})+'.'+encode({iss:key.client_email,scope:'https://www.googleapis.com/auth/webmasters.readonly',aud:'https://oauth2.googleapis.com/token',iat:now(),exp:now()+3500})
 let assertion:string
 try{assertion=unsigned+'.'+createSign('RSA-SHA256').update(unsigned).sign(key.private_key).toString('base64url')}catch{throw new AdminError(409,'Некоректний ключ service account.')}
 const res=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion}),signal:AbortSignal.timeout(15000),cache:'no-store'})
 if(!res.ok)throw new AdminError(502,'Google OAuth: '+res.status+'. Перевірте service account.')
 const result=await res.json() as {access_token?:string}
 if(!result.access_token)throw new AdminError(502,'Google OAuth не повернув токен.')
 return result.access_token
}
async function google<T>(url:string,bearer:string,body:unknown):Promise<T>{
 const res=await fetch(url,{method:'POST',headers:{authorization:'Bearer '+bearer,'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000),cache:'no-store'})
 if(!res.ok)throw new AdminError(502,'Google Search Console API: '+res.status+'. Перевірте дозволи, property та квоту.')
 return res.json() as Promise<T>
}
function dateShift(s:string,days:number){const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
function todayPT(){const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const v=(k:string)=>p.find(x=>x.type===k)?.value;return v('year')+'-'+v('month')+'-'+v('day')}
export async function syncGsc(e:AdminEnv,period:number):Promise<SearchSnapshot>{
 const bearer=await accessToken(e),property=e.GSC_SITE_URL!
 const url='https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(property)+'/searchAnalytics/query'
 const end=dateShift(todayPT(),-3),start=dateShift(end,1-period),previousEnd=dateShift(start,-1),previousStart=dateShift(previousEnd,1-period)
 const capped:string[]=[]
 async function rows(a:string,b:string,dimensions:string[],name:string,limit=1000){
  const out:SearchRow[]=[];const batch=500
  for(let offset=0;offset<limit;offset+=batch){
   const size=Math.min(batch,limit-offset)
   const data=await google<{rows?:SearchRow[]}>(url,bearer,{startDate:a,endDate:b,type:'web',dataState:'final',dimensions,rowLimit:size,startRow:offset})
   const list=data.rows||[]
   out.push(...list)
   if(list.length<size)return out
  }
  capped.push(name);return out
 }
 const [totals,previousTotals,daily,queries,pages,pairs,previousQueries,previousPages]=await Promise.all([
  rows(start,end,[],'total',1),rows(previousStart,previousEnd,[],'previous total',1),rows(start,end,['date'],'daily',100),
  rows(start,end,['query'],'queries'),rows(start,end,['page'],'pages'),rows(start,end,['query','page'],'query/page',1500),
  rows(previousStart,previousEnd,['query'],'previous queries'),rows(previousStart,previousEnd,['page'],'previous pages')
 ])
 return {period,start,end,previousStart,previousEnd,createdAt:now(),property,total:totals[0]||zero,previousTotal:previousTotals[0]||zero,daily,queries,pages,pairs,previousQueries,previousPages,capped:capped.filter(x=>!['total','previous total'].includes(x))}
}
export async function inspectGsc(e:AdminEnv,path:string,url:string):Promise<Inspection>{
 const bearer=await accessToken(e)
 const r=await google<{inspectionResult?:{indexStatusResult?:Record<string,string>}}>('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',bearer,{inspectionUrl:url,siteUrl:e.GSC_SITE_URL,languageCode:'en-US'})
 const x=r.inspectionResult?.indexStatusResult||{}
 return {path,checked_at:now(),verdict:x.verdict||'UNKNOWN',coverageState:x.coverageState||'',indexingState:x.indexingState||'',robotsTxtState:x.robotsTxtState||'',lastCrawlTime:x.lastCrawlTime||'',googleCanonical:x.googleCanonical||'',userCanonical:x.userCanonical||'',pageFetchState:x.pageFetchState||''}
}
