import {websitePortfolio} from '@/lib/website-portfolio'

export const dynamic='force-dynamic'
export async function GET(request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const site=websitePortfolio.find(p=>p.slug===slug)
 if(!site)return Response.json({status:'unknown'},{status:404})
 const parent=new URL(request.url).origin
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),4500)
 try{
  const response=await fetch(site.url,{method:'GET',redirect:'follow',signal:controller.signal,headers:{Accept:'text/html'},cache:'no-store'})
  const xfo=response.headers.get('x-frame-options')??''
  const csp=response.headers.get('content-security-policy')??''
  const ancestors=Array.from(csp.matchAll(/(?:^|[;,])\s*frame-ancestors\s+([^;,]+)/gi),m=>m[1].trim())
  const target=new URL(response.url||site.url).origin
  await response.body?.cancel().catch(()=>{})
  const definitelyBlocked=ancestors.some(v=>v==="'none'"||(v==="'self'"&&target!==parent))
    ||(!ancestors.length&&(/\bDENY\b/i.test(xfo)||(/\bSAMEORIGIN\b/i.test(xfo)&&target!==parent)))
  const status=definitelyBlocked?'blocked':!response.ok||ancestors.length||xfo?'unknown':'no-block-header'
  return Response.json({status},{headers:{'Cache-Control':'public, max-age=300'}})
 }catch{return Response.json({status:'unknown'},{headers:{'Cache-Control':'no-store'}})}
 finally{clearTimeout(timer)}
}
