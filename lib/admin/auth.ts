import {createHash,randomBytes,timingSafeEqual} from 'node:crypto'
import type {NextRequest} from 'next/server'
import {AdminError,memberFields,now,type Database} from './db'
import type {Member,Role} from './types'
export const COOKIE='__Host-pts_admin'
export const sessionAge=60*60*12
export const digest=(s:string)=>createHash('sha256').update(s).digest('hex')
export const token=()=>randomBytes(32).toString('base64url')
export function emailValue(s:unknown){const v=String(s||'').trim().toLowerCase();if(v.length>254||!/^\S+@\S+\.\S+$/.test(v))throw new AdminError(400,'Некоректна електронна адреса.');return v}
export function textValue(s:unknown,max:number,min=0){if(typeof s!=='string')throw new AdminError(400,'Некоректне поле.');const v=s.trim();if(v.length<min||v.length>max)throw new AdminError(400,'Некоректна довжина поля.');return v}
export function passwordValue(s:unknown){if(typeof s!=='string'||s.length<14||s.length>256)throw new AdminError(400,'Пароль має містити 14–256 символів.');return s}
async function derive(password:string,salt:string){
 const enc=new TextEncoder()
 const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits'])
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256)
 return Buffer.from(bits).toString('hex')
}
export async function rateLimit(db:Database,req:NextRequest,action:string,email=''){
 const ip=req.headers.get('cf-connecting-ip')||'unknown'
 const keys=[digest(action+':ip:'+ip),...(email?[digest(action+':account:'+email)]:[])]
 for(const k of keys){
  const t=now()
  await db.prepare('INSERT INTO attempts(key,window_start,count) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN window_start<? THEN 1 ELSE count+1 END,window_start=CASE WHEN window_start<? THEN excluded.window_start ELSE window_start END').bind(k,t,t-900,t-900).run()
  const row=await db.prepare('SELECT count FROM attempts WHERE key=?').bind(k).first<{count:number}>()
  if((row?.count||0)>10)throw new AdminError(429,'Забагато спроб. Повторіть через 15 хвилин.')
 }
 await db.prepare('DELETE FROM attempts WHERE window_start<?').bind(now()-86400).run()
}
export async function getUser(db:Database,req:NextRequest){
 const value=req.cookies.get(COOKIE)?.value
 if(!value||value.length>128)return null
 return db.prepare('SELECT '+memberFields.split(',').map(x=>'u.'+x).join(',')+' FROM sessions s JOIN users u ON s.user_id=u.id WHERE s.token_hash=? AND s.expires_at>? AND u.active=1').bind(digest(value),now()).first<Member>()
}
export async function requireUser(db:Database,req:NextRequest){const user=await getUser(db,req);if(!user)throw new AdminError(401,'Необхідно увійти.');return user}
export function editor(user:Member){if(user.role==='viewer')throw new AdminError(403,'Недостатньо прав.')}
export function owner(user:Member){if(user.role!=='owner')throw new AdminError(403,'Потрібні права власника.')}
export async function makeSession(db:Database,id:string){
 const value=token()
 await db.batch([db.prepare('DELETE FROM sessions WHERE expires_at<=?').bind(now()),db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').bind(digest(value),id,now()+sessionAge)])
 return value
}
export async function login(db:Database,req:NextRequest,b:Record<string,unknown>){
 const email=emailValue(b.email)
 const password=typeof b.password==='string'&&b.password.length<=256?b.password:'invalid'
 await rateLimit(db,req,'login',email)
 const u=await db.prepare('SELECT id,password_hash,salt,active FROM users WHERE email=?').bind(email).first<{id:string;password_hash:string;salt:string;active:number}>()
 const computed=await derive(password,u?.salt||'missing-account-fixed-salt')
 const ok=timingSafeEqual(Buffer.from(computed,'hex'),Buffer.from(u?.password_hash||'0'.repeat(64),'hex'))
 if(!u||!ok||u.active!==1)throw new AdminError(401,'Невірний email або пароль.')
 return makeSession(db,u.id)
}
export async function register(db:Database,req:NextRequest,b:Record<string,unknown>){
 const email=emailValue(b.email),name=textValue(b.name,100,2),password=passwordValue(b.password),code=textValue(b.code,128,20)
 await rateLimit(db,req,'register',email)
 const hash=digest(code),invite=await db.prepare('SELECT email,role FROM invites WHERE token_hash=? AND expires_at>?').bind(hash,now()).first<{email:string|null;role:Role}>()
 if(!invite||(invite.email&&invite.email!==email))throw new AdminError(400,'Запрошення недійсне або прострочене.')
 const id=crypto.randomUUID(),salt=token(),passwordHash=await derive(password,salt)
 try{
  const result=await db.batch([
   db.prepare("INSERT INTO users(id,email,name,role,password_hash,salt,created_at) SELECT ?,?,?,role,?,?,? FROM invites WHERE token_hash=? AND expires_at>? AND (email IS NULL OR email=?) AND (role!='owner' OR NOT EXISTS(SELECT 1 FROM users))").bind(id,email,name,passwordHash,salt,now(),hash,now(),email),
   db.prepare('DELETE FROM invites WHERE token_hash=? AND EXISTS(SELECT 1 FROM users WHERE id=?)').bind(hash,id)
  ])
  if(result[0].meta.changes!==1)throw new AdminError(400,'Запрошення вже використано.')
 }catch(e){if(e instanceof AdminError)throw e;throw new AdminError(400,'Не вдалося створити акаунт. Перевірте запрошення та email.')}
 return makeSession(db,id)
}
export async function changePassword(db:Database,user:Member,b:Record<string,unknown>){
 const old=typeof b.oldPassword==='string'&&b.oldPassword.length<=256?b.oldPassword:'invalid'
 const password=passwordValue(b.password)
 const u=await db.prepare('SELECT password_hash,salt FROM users WHERE id=?').bind(user.id).first<{password_hash:string;salt:string}>()
 if(!u||!timingSafeEqual(Buffer.from(await derive(old,u.salt),'hex'),Buffer.from(u.password_hash,'hex')))throw new AdminError(400,'Поточний пароль невірний.')
 const salt=token(),hash=await derive(password,salt)
 await db.batch([db.prepare('UPDATE users SET password_hash=?,salt=? WHERE id=?').bind(hash,salt,user.id),db.prepare('DELETE FROM sessions WHERE user_id=?').bind(user.id)])
 return makeSession(db,user.id)
}
