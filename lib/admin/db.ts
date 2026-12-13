import {getCloudflareContext} from '@opennextjs/cloudflare'
import type {Member} from './types'
export interface Statement {bind(...values:(string|number|null)[]):Statement;first<T>():Promise<T|null>;all<T>():Promise<{results:T[]}>;run():Promise<{meta:{changes?:number}}>}
export interface Database {prepare(sql:string):Statement;batch(statements:Statement[]):Promise<{meta:{changes?:number}}[]>}
export type AdminEnv={SEO_DB:Database;GSC_SERVICE_ACCOUNT_JSON?:string;GSC_SITE_URL?:string;ADMIN_ORIGIN?:string}
export const defaultOrigin='https://pts.oleksandr9german.workers.dev'
export async function adminEnv(){
 const {env}=await getCloudflareContext({async:true})
 const e=env as unknown as AdminEnv
 if(!e.SEO_DB)throw new Error('SEO_DB binding missing')
 return e
}
export const now=()=>Math.floor(Date.now()/1000)
export const origin=(e:AdminEnv)=>new URL(e.ADMIN_ORIGIN||defaultOrigin).origin
export const memberFields='id,email,name,role,active,created_at'
export class AdminError extends Error{constructor(public status:number,message:string){super(message)}}
export async function log(db:Database,user:Member,action:string,detail:string){await db.prepare('INSERT INTO activity(user_id,action,detail,created_at) VALUES(?,?,?,?)').bind(user.id,action,detail.slice(0,500),now()).run()}
