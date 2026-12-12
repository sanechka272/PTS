'use client'
import dynamic from 'next/dynamic'
import {createPortal} from 'react-dom'
import {useEffect,useLayoutEffect,useRef,useState,useCallback,type RefObject} from 'react'
import {usePathname} from 'next/navigation'
import type {RibbonMotion} from './RibbonModel'

const King=dynamic(()=>import('./RibbonModel'),{ssr:false})
type Route='/cases'|'/sites'
type Registration={route:Route;target:HTMLDivElement;motion:RefObject<RibbonMotion>;render:()=>void}
type Transfer={from:Route;to:Route;rect:DOMRect;w:number;h:number;snapshot:HTMLElement|null;frame:number;timer:number;settling:boolean;animations:Animation[];origin:Pick<RibbonMotion,'yaw'|'pitch'|'roll'|'zoom'>;destination:HTMLElement|null;docked:boolean}
const pose:RefObject<RibbonMotion>={current:{yaw:.72,pitch:.12,roll:-.085,zoom:1}}
let host:HTMLDivElement|null=null,active:Registration|null=null,transfer:Transfer|null=null
let rasterWidth=0,rasterHeight=0
export const isKingRoute=(path:string):path is Route=>path==='/cases'||path==='/sites'
export const isKingPair=(a:string,b:string)=>isKingRoute(a)&&isKingRoute(b)&&a!==b
export function initialKingYaw(fallback:number){return transfer?transfer.origin.yaw:fallback}
export function kingTransitionActive(){return !!transfer}
const copyPose=(m:RibbonMotion)=>{pose.current.yaw=m.yaw;pose.current.pitch=m.pitch;pose.current.roll=m.roll;pose.current.zoom=m.zoom??1;pose.current.requestRender?.()}
// Keep the drawing buffer's CSS dimensions invariant for the lifetime of the
// shared canvas. Only a compositor transform changes its visible footprint.
function ensureRaster(target:HTMLDivElement){
 if(rasterWidth&&rasterHeight)return
 rasterHeight=Math.max(1,target.offsetHeight,Math.ceil(window.innerHeight*.87))
 rasterWidth=Math.max(1,Math.round(rasterHeight*.72))
}
function localBase(node:HTMLDivElement){
 node.style.cssText='position:absolute;inset:0 auto auto 0;width:'+rasterWidth+'px;height:'+rasterHeight+'px;transform-origin:0 0;pointer-events:none;'
}
function place(reg:Registration){
 if(!host||!reg.target.isConnected)return
 ensureRaster(reg.target)
 if(host.parentNode!==reg.target){localBase(host);reg.target.appendChild(host)}
 // Local percentages cannot account for a fixed-size WebGL surface.
 host.style.transform='scale('+reg.target.clientWidth/rasterWidth+','+reg.target.clientHeight/rasterHeight+')'
 reg.target.dataset.sharedMounted='true'
 pose.current.requestRender?.()
}
// Convert the same screen-space rectangle into either the fixed transfer
// layer or the destination anchor's local coordinates. Both map to identical
// pixels even when the parent has its own scale/translation.
function paintRect(t:Transfer,node:HTMLDivElement,reg:Registration,x:number,y:number,w:number,h:number){
 if(t.docked){
  const r=reg.target.getBoundingClientRect()
  const sx=r.width/Math.max(1,reg.target.offsetWidth),sy=r.height/Math.max(1,reg.target.offsetHeight)
  if(sx<=0||sy<=0)return
  node.style.transform='translate3d('+((x-r.left)/sx)+'px,'+((y-r.top)/sy)+'px,0) scale('+(w/t.w/sx)+','+(h/t.h/sy)+')'
 }else node.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+w/t.w+','+h/t.h+')'
}
function removeSnapshot(t:Transfer){cancelAnimationFrame(t.frame);clearTimeout(t.timer);t.animations.forEach(a=>a.cancel());t.destination?.removeAttribute('data-king-arrival');t.snapshot?.remove();document.documentElement.removeAttribute('data-pts-king-transfer')}
function finish(){
 const t=transfer;if(!t)return
 transfer=null;removeSnapshot(t)
 if(active?.target.isConnected){place(active);copyPose(active.motion.current)}
 else if(host){host.remove();host.style.cssText=''}
}
const smooth=(v:number)=>{const t=Math.max(0,Math.min(1,v));return t*t*(3-2*t)}
const cardSelector='.co-case-card,.ref-orbit-card'
function animateCards(t:Transfer,scene:HTMLElement,incoming:boolean){
 const bounds=scene.getBoundingClientRect()
 const mobile=window.matchMedia('(max-width:768px)').matches
 const cards=Array.from(scene.querySelectorAll<HTMLElement>(cardSelector)).filter(card=>{
  const r=card.getBoundingClientRect(),style=getComputedStyle(card)
  return style.visibility!=='hidden'&&Number(style.opacity)>.025&&r.width>1&&r.height>1&&r.right>bounds.left&&r.left<bounds.right&&r.bottom>bounds.top&&r.top<bounds.bottom
 })
 cards.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top)
 cards.forEach((card,i)=>{
  const r=card.getBoundingClientRect(),opacity=Number(getComputedStyle(card).opacity)
  let x=r.left+r.width/2-(bounds.left+bounds.width/2),y=r.top+r.height/2-(bounds.top+bounds.height/2)
  if(Math.abs(x)<16)x=i%2?40:-40
  const length=Math.max(1,Math.hypot(x,y)),distance=Math.min(mobile?110:300,bounds.width*(mobile?.27:.18))
  x=x/length*distance;y=y/length*distance*.8
  const sign=t.to==='/sites'?1:-1
  const far={translate:(x+sign*y*.28)+'px '+(y-sign*x*.18)+'px',scale:incoming?'0.72':'1.15',opacity:0}
  const rest={translate:'0px 0px',scale:'1',opacity}
  const animation=card.animate(incoming?[far,rest]:[rest,far],{
   duration:incoming?400:420,delay:incoming?660+Math.min(i,5)*30:Math.min(i,5)*20,
   easing:incoming?'cubic-bezier(.16,1,.3,1)':'cubic-bezier(.55,.05,.8,.4)',fill:'both'
  })
  t.animations.push(animation)
 })
}
function settle(){
 const t=transfer,reg=active,node=host
 if(!t||!reg||!node||reg.route!==t.to||t.settling)return
 t.settling=true
 // The live WebGL object stays mounted while the galleries exchange their cards.
 t.frame=requestAnimationFrame(()=>{
  if(transfer!==t)return
  t.frame=requestAnimationFrame(()=>{
   if(transfer!==t||active!==reg){if(transfer===t)finish();return}
   const scene=reg.target.closest<HTMLElement>('.co-case-orbit,.ref-orbit')
   if(scene){t.destination=scene;scene.dataset.kingArrival='true';animateCards(t,scene,true)}
   if(t.snapshot)animateCards(t,t.snapshot,false)
   const start=performance.now(),duration=1240
   const direction=t.to==='/sites'?1:-1
   const mobile=window.matchMedia('(max-width:768px)').matches
   const origin=t.origin
   // Make a full revolution; the ending orientation is physically identical to
   // the starting yaw, so handing control back to either gallery never snaps.
   const tick=(now:number)=>{
    if(transfer!==t)return
    if(!reg.target.isConnected||active!==reg){finish();return}
    const rect=reg.target.getBoundingClientRect(),p=Math.min(1,(now-start)/duration)
    const e=smooth(p),pulse=Math.pow(Math.sin(Math.PI*p),1.65)
    const width=t.rect.width+(rect.width-t.rect.width)*e
    const height=t.rect.height+(rect.height-t.rect.height)*e
    const boost=1+pulse*(mobile?.08:.15)
    const w=width*boost,h=height*boost
    const x=t.rect.left+(rect.left-t.rect.left)*e-(w-width)/2+direction*pulse*Math.min(window.innerWidth*.022,38)
    const y=t.rect.top+(rect.top-t.rect.top)*e-(h-height)/2-pulse*(mobile?5:16)
    // The old scene is completely gone before docking; the new foreground
    // cards are still invisible. No z-order pop at the last frame.
    if(t.snapshot)t.snapshot.style.opacity=String(1-smooth((p-.12)/.34))
    if(!t.docked&&p>=.48){
     localBase(node);reg.target.appendChild(node);t.docked=true
    }
    paintRect(t,node,reg,x,y,w,h)
    const dest=reg.motion.current
    const yawDelta=Math.atan2(Math.sin(dest.yaw-origin.yaw),Math.cos(dest.yaw-origin.yaw))
    pose.current.yaw=origin.yaw+(direction*Math.PI*2+yawDelta)*e
    pose.current.pitch=origin.pitch+(dest.pitch-origin.pitch)*e-.13*pulse
    pose.current.roll=origin.roll+(dest.roll-origin.roll)*e+direction*.12*pulse
    pose.current.zoom=(origin.zoom??1)+((dest.zoom??1)-(origin.zoom??1))*e
    pose.current.requestRender?.()
    if(p<1)t.frame=requestAnimationFrame(tick)
    else {
     // Keep the exact destination motion state: a full 2π is equivalent
     // to its original yaw. Do not introduce a second camera move on handoff.
     finish()
    }
   }
   t.frame=requestAnimationFrame(tick)
  })
 })
}
export function beginKingTransition(from:string,to:string){
 if(!isKingRoute(from)||!isKingRoute(to)||from===to||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(transfer)return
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
 transfer={from,to,rect,w,h,snapshot,frame:0,timer:0,settling:false,animations:[],origin:{yaw:pose.current.yaw,pitch:pose.current.pitch,roll:pose.current.roll,zoom:pose.current.zoom},destination:null,docked:false}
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
  // Preserve the incoming route's pitch, roll and zoom. Only yaw is shared;
  // settle() interpolates to this route's own resting pose without a snap.
  if(transfer){motion.current.yaw=transfer.origin.yaw}
  motion.current.requestRender=render
  if(transfer?.to===route){node.dataset.sharedMounted='true';settle()}
  else if(!transfer){copyPose(motion.current);place(reg)}
  const observer=new ResizeObserver(()=>{if(active===reg&&!transfer)place(reg)})
  observer.observe(node)
  return()=>{
   observer.disconnect()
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
  host=node;rasterWidth=0;rasterHeight=0;setContainer(node)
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
