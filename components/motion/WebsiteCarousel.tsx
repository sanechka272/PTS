'use client'
import {useRef,useState,type CSSProperties,type PointerEvent as ReactPointerEvent} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {projects} from '@/lib/projects'
const sites=projects.map(p=>({...p,preview:'/portfolio/sites/'+p.slug+'.jpg'}))
const count=sites.length
const mod=(n:number,m:number)=>((n%m)+m)%m
const offset=(i:number,p:number)=>mod(i-p+count/2,count)-count/2
function pose(d:number){
 const a=Math.abs(d)
 return {x:d*68,y:a*8,scale:1-Math.min(a,2)*.19,r:-d*8,ry:-d*16,opacity:Math.max(0,Math.min(1,2-a)),z:Math.round(100-a*30)}
}
export default function WebsiteCarousel(){
 const root=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),wave=useRef<HTMLDivElement>(null),foam=useRef<HTMLDivElement>(null)
 const go=useRef<(d:number)=>void>(()=>{}),control=useRef<(p:boolean)=>void>(()=>{})
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false)
 const start=useRef<{x:number;y:number;id:number}|null>(null),swiped=useRef(false)
 useGSAP(()=>{
  const el=root.current,track=stage.current
  if(!el||!track)return
  const cards=Array.from(track.querySelectorAll<HTMLElement>('.site-wave-card'))
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false,hover=false,focus=false,userPaused=false,disposed=false,busy=false,next=0
  let timer:gsap.core.Tween|null=null,tween:gsap.core.Tween|null=null
  const model={p:0}
  const draw=()=>{
   cards.forEach((card,i)=>{const p=pose(offset(i,model.p));gsap.set(card,{xPercent:p.x,yPercent:p.y,scale:p.scale,rotation:p.r,rotationY:p.ry,opacity:p.opacity,zIndex:p.z,pointerEvents:p.opacity>.15?'auto':'none'})})
   const cycle=model.p*Math.PI/2
   if(wave.current)gsap.set(wave.current,{xPercent:Math.sin(cycle)*7,yPercent:Math.sin(cycle)*2})
   if(foam.current)gsap.set(foam.current,{xPercent:Math.sin(cycle+.75)*5,yPercent:Math.cos(cycle)*3})
  }
  const stop=()=>{timer?.kill();timer=null}
  const schedule=()=>{stop();if(!disposed&&visible&&!hover&&!focus&&!userPaused&&!media.matches&&!document.hidden&&!busy)timer=gsap.delayedCall(4,()=>move(1,false))}
  const move=(dir:number,manual:boolean)=>{
   if(disposed)return
   stop()
   if(busy){if(!manual)return;tween?.kill();next=Math.round(model.p)}
   next+=dir;busy=true
   const finish=()=>{busy=false;model.p=mod(next,count);next=model.p;draw();setActive(mod(Math.round(next),count));schedule()}
   if(media.matches){model.p=next;finish();return}
   tween=gsap.to(model,{p:next,duration:1.15,ease:'power2.inOut',onUpdate:draw,onComplete:finish,overwrite:true})
  }
  go.current=d=>move(d,true)
  control.current=p=>{userPaused=p;schedule()}
  const observer=new IntersectionObserver(entries=>{visible=!!entries[0]?.isIntersecting;schedule()},{threshold:.12})
  observer.observe(el)
  const enter=()=>{hover=true;stop()},leave=()=>{hover=false;schedule()}
  const focusIn=()=>{focus=true;stop()},focusOut=(e:FocusEvent)=>{if(!(e.relatedTarget instanceof Node)||!el.contains(e.relatedTarget)){focus=false;schedule()}}
  const changed=()=>{if(media.matches&&busy)tween?.progress(1);schedule()}
  el.addEventListener('pointerenter',enter);el.addEventListener('pointerleave',leave);el.addEventListener('focusin',focusIn);el.addEventListener('focusout',focusOut);document.addEventListener('visibilitychange',changed);media.addEventListener('change',changed)
  draw()
  return()=>{disposed=true;observer.disconnect();stop();tween?.kill();el.removeEventListener('pointerenter',enter);el.removeEventListener('pointerleave',leave);el.removeEventListener('focusin',focusIn);el.removeEventListener('focusout',focusOut);document.removeEventListener('visibilitychange',changed);media.removeEventListener('change',changed);go.current=()=>{};control.current=()=>{}}
 },{scope:root})
 const down=(e:ReactPointerEvent<HTMLDivElement>)=>{if(e.button!==0||!e.isPrimary)return;start.current={x:e.clientX,y:e.clientY,id:e.pointerId};swiped.current=false}
 const up=(e:ReactPointerEvent<HTMLDivElement>)=>{const p=start.current;start.current=null;if(!p||p.id!==e.pointerId)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped.current=true;go.current(dx<0?1:-1)}}
 return <div ref={root} className="website-wave-carousel" role="region" aria-roledescription="карусель" aria-label="Реалізовані сайти PTS">
  <div ref={stage} className="website-wave-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={()=>{start.current=null}} onClickCapture={e=>{if(swiped.current){e.preventDefault();e.stopPropagation();swiped.current=false}}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go.current(e.key==='ArrowLeft'?-1:1)}}}>
   {sites.map((site,i)=>{const p=pose(offset(i,0));return <a key={site.slug} className="site-wave-card" href={site.url} target="_blank" rel="noreferrer" aria-label={site.name+' — відкрити сайт'} tabIndex={Math.abs(offset(i,active))<1.5?0:-1} style={{'--initial-x':p.x+'%','--initial-y':p.y+'%','--initial-scale':p.scale,'--initial-r':p.r+'deg','--initial-ry':p.ry+'deg',opacity:p.opacity,zIndex:p.z} as CSSProperties}>
    <div className="site-wave-browser"><div className="site-wave-browser-bar"><span><i/><i/><i/></span><span>{site.url?new URL(site.url).hostname:site.name}</span><span>↗</span></div><img src={site.preview} alt={'Головна сторінка '+site.name} width={640} height={400} loading="lazy" draggable={false}/></div>
    <span className="site-wave-name">{site.name}</span>
   </a>})}
  </div>
  <div className="website-wave-water" aria-hidden="true"><div ref={wave} className="website-wave-swell"/><div ref={foam} className="website-wave-foam"/></div>
  <div className="site-wave-controls"><button type="button" aria-label="Попередній сайт" onClick={()=>go.current(-1)}>←</button><span className="site-wave-count" aria-live="off">{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span><button type="button" aria-label="Наступний сайт" onClick={()=>go.current(1)}>→</button><button type="button" aria-label={paused?'Продовжити автоматичне прокручування':'Призупинити автоматичне прокручування'} aria-pressed={paused} onClick={()=>{const p=!paused;setPaused(p);control.current(p)}}>{paused?'▶':'Ⅱ'}</button></div>
 </div>
}
