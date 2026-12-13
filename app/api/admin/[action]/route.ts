import {NextRequest,NextResponse} from 'next/server'
import {AdminError,adminEnv,origin,now,log,memberFields} from '@/lib/admin/db'
import {COOKIE,sessionAge,digest,token,getUser,requireUser,editor,owner,login,register,rateLimit,textValue,emailValue,changePassword} from '@/lib/admin/auth'
import {auditPaths,auditPage} from '@/lib/admin/audit'
import {gscConfigured,syncGsc,inspectGsc} from '@/lib/admin/gsc'
import type {AdminData,Member,Task,Audit,Inspection,SearchSnapshot,Activity} from '@/lib/admin/types'
export const dynamic='force-dynamic'
const headers={'Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'}
const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers})
const session=(value:string)=>{const r=json({ok:true});r.cookies.set(COOKIE,value,{httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:sessionAge});return r}
const fail=(e:unknown)=>e instanceof AdminError?json({error:e.message},e.status):json({error:'Внутрішня помилка SEO-центру. Перевірте конфігурацію та повторіть.'},500)
const periodValue=(v:unknown)=>{const n=Number(v);if(![7,28,90].includes(n))throw new AdminError(400,'Невідомий період.');return n}
const pathValue=(v:unknown)=>{if(typeof v!=='string'||!auditPaths.includes(v))throw new AdminError(400,'Невідомий URL.');return v}
type Context={params:Promise<{action:string}>}
export async function GET(req:NextRequest,{params}:Context){
 try{
  const {action}=await params,e=await adminEnv(),db=e.SEO_DB
  if(req.nextUrl.origin!==origin(e))throw new AdminError(403,'SEO-центр доступний лише на основному домені.')
  if(action==='session')return json({user:await getUser(db,req)})
  const user=await requireUser(db,req)
  if(action==='audit-history'){
   const path=pathValue(req.nextUrl.searchParams.get('path'))
   const rows=await db.prepare('SELECT report FROM audit_results WHERE path=? ORDER BY checked_at DESC,id DESC LIMIT 30').bind(path).all<{report:string}>()
   return json({history:rows.results.map(x=>JSON.parse(x.report))})
  }
  if(action!=='data')throw new AdminError(404,'Невідомий розділ.')
  const period=periodValue(req.nextUrl.searchParams.get('period')||28)
  const [members,tasks,audits,inspections,activity,snapshot,history]=await Promise.all([
   db.prepare('SELECT '+memberFields+' FROM users ORDER BY created_at').all<Member>(),
   db.prepare('SELECT * FROM tasks ORDER BY updated_at DESC LIMIT 1000').all<Task>(),
   db.prepare('SELECT a.report FROM audit_results a WHERE a.id=(SELECT b.id FROM audit_results b WHERE b.path=a.path ORDER BY b.checked_at DESC,b.id DESC LIMIT 1)').all<{report:string}>(),
   db.prepare('SELECT report FROM inspections').all<{report:string}>(),
   db.prepare('SELECT a.id,a.user_id,u.name,a.action,a.detail,a.created_at FROM activity a JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 100').all<Activity>(),
   db.prepare('SELECT payload FROM gsc_snapshots WHERE period=? ORDER BY created_at DESC LIMIT 1').bind(period).first<{payload:string}>(),
   db.prepare("SELECT id,period,start_date,end_date,created_at,json_extract(payload,'$.total.clicks') AS clicks,json_extract(payload,'$.total.impressions') AS impressions FROM gsc_snapshots ORDER BY created_at DESC LIMIT 60").all<AdminData['history'][number]>()
  ])
  const data:AdminData={user,members:members.results,tasks:tasks.results,audits:audits.results.map(x=>JSON.parse(x.report) as Audit),inspections:inspections.results.map(x=>JSON.parse(x.report) as Inspection),paths:auditPaths,activity:activity.results,snapshot:snapshot?JSON.parse(snapshot.payload) as SearchSnapshot:null,history:history.results,configured:gscConfigured(e),site:origin(e),property:e.GSC_SITE_URL||''}
  return json(data)
 }catch(e){return fail(e)}
}
export async function POST(req:NextRequest,{params}:Context){
 try{
  const {action}=await params,e=await adminEnv(),db=e.SEO_DB
  if(req.nextUrl.origin!==origin(e)||req.headers.get('origin')!==origin(e))throw new AdminError(403,'Запит з іншого домену заборонено.')
  if(!req.headers.get('content-type')?.startsWith('application/json'))throw new AdminError(415,'Потрібен JSON.')
  if(Number(req.headers.get('content-length')||0)>32768)throw new AdminError(413,'Запит завеликий.')
  const raw=await req.text();if(raw.length>32768)throw new AdminError(413,'Запит завеликий.')
  let b:Record<string,unknown>
  try{b=JSON.parse(raw);if(!b||typeof b!=='object'||Array.isArray(b))throw Error()}catch{throw new AdminError(400,'Некоректний JSON.')}
  if(action==='login')return session(await login(db,req,b))
  if(action==='register')return session(await register(db,req,b))
  const user=await requireUser(db,req)
  if(action==='logout'){
   const value=req.cookies.get(COOKIE)?.value
   if(value)await db.prepare('DELETE FROM sessions WHERE token_hash=?').bind(digest(value)).run()
   const r=json({ok:true});r.cookies.set(COOKIE,'',{httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:0});return r
  }
  if(action==='password'){await rateLimit(db,req,'password',user.email);return session(await changePassword(db,user,b))}
  if(action==='invite'){
   owner(user)
   const email=emailValue(b.email),role=String(b.role)
   if(!['editor','viewer'].includes(role))throw new AdminError(400,'Некоректна роль.')
   if(await db.prepare('SELECT id FROM users WHERE email=?').bind(email).first())throw new AdminError(409,'Користувач уже існує.')
   const code=token()
   await db.batch([db.prepare('DELETE FROM invites WHERE email=? OR expires_at<=?').bind(email,now()),db.prepare('INSERT INTO invites(token_hash,email,role,expires_at,created_by) VALUES(?,?,?,?,?)').bind(digest(code),email,role,now()+86400*2,user.id)])
   await log(db,user,'Запрошення',email+' / '+role)
   return json({code,email,expiresInHours:48})
  }
  if(action==='member'){
   owner(user);const id=textValue(b.id,100,1),role=String(b.role),active=b.active===true?1:b.active===false?0:-1
   if(id===user.id||!['editor','viewer'].includes(role)||active<0)throw new AdminError(400,'Некоректна зміна користувача.')
   const r=await db.prepare("UPDATE users SET role=?,active=? WHERE id=? AND role!='owner'").bind(role,active,id).run()
   if(r.meta.changes!==1)throw new AdminError(404,'Користувача не знайдено.')
   await db.prepare('DELETE FROM sessions WHERE user_id=?').bind(id).run()
   await log(db,user,'Доступ учасника',id+' / '+role+' / '+active);return json({ok:true})
  }
  editor(user)
  if(action==='task'){
   const title=textValue(b.title,180,2),url=textValue(b.url||'',800),description=textValue(b.description||'',4000),status=String(b.status||'todo'),priority=String(b.priority||'P2')
   if(!['todo','doing','review','done'].includes(status)||!['P1','P2','P3'].includes(priority))throw new AdminError(400,'Некоректний статус або пріоритет.')
   if(url&&!(url.startsWith('/')&&!url.startsWith('//'))&&!/^https:\/\//i.test(url))throw new AdminError(400,'URL має бути HTTPS або внутрішнім шляхом.')
   const assignee=b.assignee?textValue(b.assignee,100):null,due=b.due_date?textValue(b.due_date,10):null
   if(assignee&&!(await db.prepare('SELECT id FROM users WHERE id=? AND active=1').bind(assignee).first()))throw new AdminError(400,'Учасник недоступний.')
   if(due&&(!/^\d{4}-\d{2}-\d{2}$/.test(due)||Number.isNaN(Date.parse(due))))throw new AdminError(400,'Некоректна дата.')
   const id=b.id?textValue(b.id,100):crypto.randomUUID()
   if(b.id){const r=await db.prepare('UPDATE tasks SET title=?,url=?,description=?,status=?,priority=?,assignee=?,due_date=?,updated_at=? WHERE id=?').bind(title,url,description,status,priority,assignee,due,now(),id).run();if(r.meta.changes!==1)throw new AdminError(404,'Завдання не знайдено.')}
   else await db.prepare('INSERT INTO tasks(id,title,url,description,status,priority,assignee,due_date,created_by,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(id,title,url,description,status,priority,assignee,due,user.id,now(),now()).run()
   await log(db,user,b.id?'Оновлено завдання':'Створено завдання',title);return json({ok:true,id})
  }
  if(action==='delete-task'){owner(user);const id=textValue(b.id,100,1);await db.prepare('DELETE FROM tasks WHERE id=?').bind(id).run();await log(db,user,'Видалено завдання',id);return json({ok:true})}
  if(action==='audit'){
   const path=pathValue(b.path),report=await auditPage(origin(e),path)
   await db.prepare('INSERT INTO audit_results(path,checked_at,status,report) VALUES(?,?,?,?)').bind(path,report.checked_at,report.status,JSON.stringify(report)).run()
   await log(db,user,'Технічний аудит',path+' / '+report.status);return json({report})
  }
  if(action==='sync'){
   const period=periodValue(b.period)
   const recent=await db.prepare('SELECT created_at FROM gsc_snapshots WHERE period=? ORDER BY created_at DESC LIMIT 1').bind(period).first<{created_at:number}>()
   if(recent&&recent.created_at>now()-120)throw new AdminError(429,'Цей період щойно синхронізовано. Повторіть через 2 хвилини.')
   const snapshot=await syncGsc(e,period),payload=JSON.stringify(snapshot)
   if(new TextEncoder().encode(payload).byteLength>1800000)throw new AdminError(413,'Звіт перевищує ліміт збереження. Потрібне посторінкове сховище.')
   await db.prepare('INSERT INTO gsc_snapshots(id,period,start_date,end_date,created_at,payload) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),period,snapshot.start,snapshot.end,snapshot.createdAt,payload).run()
   await log(db,user,'Синхронізація GSC',period+' днів');return json({ok:true})
  }
  if(action==='inspect'){
   const path=pathValue(b.path);if(path.endsWith('.txt')||path.endsWith('.xml'))throw new AdminError(400,'URL Inspection призначено для HTML-сторінок.')
   const report=await inspectGsc(e,path,new URL(path,origin(e)).href)
   await db.prepare('INSERT INTO inspections(path,checked_at,report) VALUES(?,?,?) ON CONFLICT(path) DO UPDATE SET checked_at=excluded.checked_at,report=excluded.report').bind(path,report.checked_at,JSON.stringify(report)).run()
   await log(db,user,'URL Inspection',path);return json({report})
  }
  throw new AdminError(404,'Невідома операція.')
 }catch(e){return fail(e)}
}
