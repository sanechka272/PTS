import {websitePortfolio} from '@/lib/website-portfolio'
import {inspectFramePolicy} from '@/lib/frame-policy'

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
  const status=inspectFramePolicy(parent,new URL(response.url||site.url).origin,response.headers.get('x-frame-options')??'',response.headers.get('content-security-policy')??'',response.ok)
  await response.body?.cancel().catch(()=>{})
  return Response.json({status},{headers:{'Cache-Control':'public, max-age=300'}})
 }catch{return Response.json({status:'unknown'},{headers:{'Cache-Control':'no-store'}})}
 finally{clearTimeout(timer)}
}
