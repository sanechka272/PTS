'use client'
import dynamic from 'next/dynamic'
import {createPortal} from 'react-dom'
import {useEffect,useLayoutEffect,useRef,useState,useCallback,type RefObject} from 'react'
import {usePathname} from 'next/navigation'
import type {RibbonMotion} from './RibbonModel'

const King=dynamic(()=>import('./RibbonModel'),{ssr:false})
type Route='/cases'|'/sites'
type Registration={route:Route;target:HTMLDivElement;motion:RefObject<RibbonMotion>;render:()=>void}
type Transfer={from:Route;to:Route;rect:DOMRect;w:number;h:number;snapshot:HTMLElement|null;frame:number;timer:number;settling:boolean}
const pose:RefObject<RibbonMotion>={current:{yaw:.72,pitch:.12,roll:-.085,zoom:1}}
let host:HTMLDivElement|null=null,active:Registration|null=null,transfer:Transfer|null=null
export const isKingRoute=(path:string):path is Route=>path==='/cases'||path==='/sites'
export const isKingPair=(a:string,b:string)=>isKingRoute(a)&&isKingRoute(b)&&a!==b
export function initialKingYaw(fallback:number){return transfer?pose.current.yaw:fallback}
const copyPose=(m:RibbonMotion)=>{pose.current.yaw=m.yaw;pose.current.pitch=m.pitch;pose.current.roll=m.roll;pose.current.zoom=m.zoom??1;pose.current.requestRender?.()}
function place(reg:Registration){
 if(!host||!reg.target.isConnected)return
 host.style.cssText=''
 reg.target.appendChild(host)
 reg.target.dataset.sharedMounted='true'
 pose.current.requestRender?.()
}
function removeSnapshot(t:Transfer){cancelAnimationFrame(t.frame);clearTimeout(t.timer);t.snapshot?.remove();document.documentElement.removeAttribute('data-pts-king-transfer')}
function finish(){
 const t=transfer;if(!t)return
 transfer=null;removeSnapshot(t)
 if(active?.target.isConnected){place(active);copyPose(active.motion.current)}
 else if(host){host.remove();host.style.cssText=''}
}
function settle(){
 const t=transfer,reg=active,node=host
 if(!t||!reg||!node||reg.route!==t.to||t.settling)return
 t.settling=true
 // Allow the destination's layout effects and responsive scene sizing to finish.
 t.frame=requestAnimationFrame(()=>{
  if(transfer!==t)return
  t.frame=requestAnimationFrame(()=>{
   if(transfer!==t||active!==reg)return
   const start=performance.now(),duration=660
   const tick=(now:number)=>{
    if(transfer!==t)return
    if(!reg.target.isConnected){finish();return}
    const rect=reg.target.getBoundingClientRect(),p=Math.min(1,(now-start)/duration)
    const e=p*p*(3-2*p)
    const x=t.rect.left+(rect.left-t.rect.left)*e,y=t.rect.top+(rect.top-t.rect.top)*e
    const w=t.rect.width+(rect.width-t.rect.width)*e,h=t.rect.height+(rect.height-t.rect.height)*e
    node.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+w/t.w+','+h/t.h+')'
    if(t.snapshot)t.snapshot.style.opacity=String(1-e)
    if(p<1)t.frame=requestAnimationFrame(tick);else finish()
   }
   t.frame=requestAnimationFrame(tick)
  })
 })
}
export function beginKingTransition(from:string,to:string){
 if(!isKingRoute(from)||!isKingRoute(to)||from===to||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(transfer)finish()
 if(!host||!active||active.route!==from||!host.isConnected)return
 const rect=host.getBoundingClientRect(),w=host.offsetWidth,h=host.offsetHeight
 if(!w||!h||!rect.width||!rect.height)return
 // Keep the original scene visible until the next route is ready, without duplicating the king.
 const scene=active.target.closest<HTMLElement>('.co-case-orbit,.ref-orbit')
 let snapshot:HTMLElement|null=null
 if(scene){
  const bounds=scene.getBoundingClientRect()
  snapshot=scene.cloneNode(true) as HTMLElement
  snapshot.querySelectorAll('.co-case-king,.ref-figure,dialog').forEach(el=>el.remove())
  snapshot.setAttribute('aria-hidden','true');snapshot.inert=true
  snapshot.classList.add('pts-king-scene-snapshot')
  snapshot.style.cssText='position:fixed!important;inset:auto!important;left:'+bounds.left+'px!important;top:'+bounds.top+'px!important;width:'+bounds.width+'px!important;height:'+bounds.height+'px!important;min-height:0!important;max-height:none!important;margin:0!important;z-index:44!important;pointer-events:none!important;overflow:hidden!important;'
  document.body.appendChild(snapshot)
 }
 // The same DOM canvas, same WebGL context, same geometry and pose survive navigation.
 transfer={from,to,rect,w,h,snapshot,frame:0,timer:0,settling:false}
 const t=transfer
 document.documentElement.setAttribute('data-pts-king-transfer','')
 host.style.cssText='position:fixed;inset:0 auto auto 0;width:'+w+'px;height:'+h+'px;z-index:45;transform-origin:0 0;transform:translate3d('+rect.left+'px,'+rect.top+'px,0) scale('+rect.width/w+','+rect.height/h+');pointer-events:none;'
 document.body.appendChild(host)
 // Failsafe for interrupted navigation: return the model to a live anchor.
 t.timer=window.setTimeout(()=>{if(transfer===t)finish()},5500)
}
export function useSharedKingAnchor(route:Route,target:RefObject<HTMLDivElement|null>,motion:RefObject<RibbonMotion>){
 useLayoutEffect(()=>{
  const node=target.current;if(!node)return
  const old=active
  if(old&&old.target!==node){old.target.removeAttribute('data-shared-mounted');if(old.motion.current.requestRender===old.render)delete old.motion.current.requestRender}
  const render=()=>{if(active===reg&&!transfer)copyPose(motion.current)}
  const reg:Registration={route,target:node,motion,render}
  active=reg
  if(transfer){motion.current.yaw=pose.current.yaw;motion.current.pitch=pose.current.pitch;motion.current.roll=pose.current.roll;motion.current.zoom=pose.current.zoom}
  motion.current.requestRender=render
  if(transfer?.to===route){node.dataset.sharedMounted='true';settle()}
  else if(!transfer){copyPose(motion.current);place(reg)}
  return()=>{
   if(motion.current.requestRender===render)delete motion.current.requestRender
   node.removeAttribute('data-shared-mounted')
   if(active===reg){active=null;if(!transfer&&host?.parentNode===node)host.remove()}
  }
 },[route,target,motion])
}
export function SharedKingAnchor({target}:{target:RefObject<HTMLDivElement|null>}){
 return <div className="pts-king-anchor" aria-hidden="true"><div className="pts-king-target" ref={target}><img className="pts-king-placeholder" src="/brand/spiral-king.svg" alt=""/></div></div>
}
export default function SharedKingLayer(){
 const pathname=usePathname()
 const previous=useRef(pathname)
 const [container,setContainer]=useState<HTMLDivElement|null>(null)
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 const onReady=useCallback(()=>setReady(true),[])
 const onFailure=useCallback(()=>{setReady(false);setFailed(true)},[])
 useLayoutEffect(()=>{
  const node=document.createElement('div');node.className='pts-shared-king-host';node.setAttribute('aria-hidden','true')
  host=node;setContainer(node)
  if(active){copyPose(active.motion.current);place(active)}
  return()=>{if(transfer)finish();node.remove();if(host===node)host=null}
 },[])
 useLayoutEffect(()=>{
  previous.current=pathname
  if(!isKingRoute(pathname)){if(transfer)finish();host?.remove();setReady(false);setFailed(false)}
  else if(transfer?.to===pathname)settle()
  else if(active?.route===pathname&&!transfer)place(active)
 },[pathname])
 useEffect(()=>{
  const pop=()=>{const to=window.location.pathname;if(isKingPair(previous.current,to))beginKingTransition(previous.current,to)}
  window.addEventListener('popstate',pop)
  return()=>window.removeEventListener('popstate',pop)
 },[])
 if(!container||!isKingRoute(pathname))return null
 return createPortal(<><img src="/brand/spiral-king.svg" className={'pts-shared-king-fallback'+(ready&&!failed?' is-hidden':'')} alt=""/>{!failed&&<div className={'pts-shared-king-canvas'+(ready?' is-ready':'')}><King motion={pose} onReady={onReady} onFailure={onFailure}/></div>}</>,container)
}
