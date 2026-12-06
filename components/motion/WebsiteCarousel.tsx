'use client'
import {useRef,useState,type CSSProperties} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {projects} from '@/lib/projects'

const sites=projects.map(p=>({...p,preview:'/portfolio/sites/'+p.slug+'.jpg'}))
const count=sites.length
const mod=(n:number,m:number)=>((n%m)+m)%m
const offset=(i:number,p:number)=>mod(i-p+count/2,count)-count/2
function pose(d:number){
 const a=Math.abs(d)
 return {x:d*79,y:Math.min(a,2)*15,scale:1-Math.min(a,2)*.23,r:-d*10,ry:-d*23,opacity:Math.max(0,Math.min(1,(2-a)*1.12)),z:Math.round(100-a*30)}
}
export default function WebsiteCarousel(){
 const root=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),wave=useRef<HTMLDivElement>(null),foam=useRef<HTMLDivElement>(null)
 const go=useRef<(d:number)=>void>(()=>{}),control=useRef<(p:boolean)=>void>(()=>{})
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false)
 useGSAP(()=>{
  const el=root.current,track=stage.current
  if(!el||!track)return
  const cards=Array.from(track.querySelectorAll<HTMLElement>('.site-wave-card'))
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false,hover=false,focus=false,userPaused=false,disposed=false,busy=false,wheeling=false,dragging=false,blockClick=false
  let timer:gsap.core.Tween|null=null,tween:gsap.core.Tween|null=null,wheelEnd:gsap.core.Tween|null=null
  let target=0,velocity=0,lastWheel=0,lastActive=0,phase=0,energy=0
  let pointer:{id:number;x:number;y:number;lastX:number;lastTime:number;mode:'pending'|'horizontal'|'vertical'}|null=null
  const model={p:0}
  const transforms=cards.map(card=>({
   x:gsap.quickSetter(card,'xPercent'),y:gsap.quickSetter(card,'yPercent'),scale:gsap.quickSetter(card,'scale'),r:gsap.quickSetter(card,'rotation','deg'),ry:gsap.quickSetter(card,'rotationY','deg'),opacity:gsap.quickSetter(card,'opacity'),z:gsap.quickSetter(card,'zIndex')
  }))
  const swellX=wave.current?gsap.quickSetter(wave.current,'xPercent'):null,swellY=wave.current?gsap.quickSetter(wave.current,'yPercent'):null,swellS=wave.current?gsap.quickSetter(wave.current,'scale'):null
  const foamX=foam.current?gsap.quickSetter(foam.current,'xPercent'):null,foamY=foam.current?gsap.quickSetter(foam.current,'yPercent'):null
  const draw=()=>{
   const current=mod(Math.round(model.p),count)
   if(current!==lastActive){lastActive=current;setActive(current)}
   cards.forEach((card,i)=>{
    const d=offset(i,model.p),p=pose(d),s=transforms[i]
    s.x(p.x);s.y(p.y+Math.sin(phase+i*1.5)*1.5*(media.matches?0:1));s.scale(p.scale);s.r(p.r);s.ry(p.ry);s.opacity(p.opacity);s.z(p.z)
    card.style.pointerEvents=p.opacity>.2?'auto':'none'
    card.setAttribute('aria-hidden',p.opacity<.05?'true':'false')
   })
   const cycle=model.p*Math.PI/2
   swellX?.(Math.sin(cycle+phase*.34)*8+energy*3)
   swellY?.(Math.sin(cycle+phase*.65)*4- Math.abs(energy)*3)
   swellS?.(1.015+Math.abs(energy)*.035)
   foamX?.(Math.sin(cycle+phase*.55+.7)*11+energy*4)
   foamY?.(Math.cos(cycle+phase*.8)*5-Math.abs(energy)*4)
  }
  const stop=()=>{timer?.kill();timer=null}
  const stopTween=()=>{tween?.kill();tween=null;busy=false}
  const schedule=()=>{stop();if(!disposed&&visible&&!hover&&!focus&&!userPaused&&!media.matches&&!document.hidden&&!busy&&!wheeling&&!dragging)timer=gsap.delayedCall(3.2,()=>move(1,false))}
  const settle=(destination:number,duration=.8)=>{
   stopTween();busy=true;target=destination
   const finish=()=>{busy=false;model.p=mod(Math.round(destination),count);target=model.p;velocity=0;draw();schedule()}
   if(media.matches){model.p=destination;finish();return}
   tween=gsap.to(model,{p:destination,duration,ease:'power3.out',onUpdate:draw,onComplete:finish,overwrite:true})
  }
  const move=(dir:number,manual:boolean)=>{
   if(disposed||(!manual&&(busy||wheeling||dragging)))return
   stop();wheelEnd?.kill();wheeling=false;velocity=0
   energy=media.matches?0:dir*.75
   settle(Math.round(busy?target:model.p)+dir,1.05)
  }
  const gestureEnd=()=>{
   wheeling=false;dragging=false;track.removeAttribute('data-dragging')
   const projected=target+Math.max(-.65,Math.min(.65,velocity*.13))
   settle(Math.round(projected),.72)
  }
  const wheel=(event:WheelEvent)=>{
   if(event.ctrlKey||event.metaKey)return
   const factor=event.deltaMode===1?16:event.deltaMode===2?track.clientWidth:1
   let dx=event.deltaX*factor,dy=event.deltaY*factor
   if(event.shiftKey&&Math.abs(dx)<Math.abs(dy)){dx=dy;dy=0}
   // Only consume deliberate horizontal gestures. Vertical Lenis scrolling remains native.
   if(Math.abs(dx)<.5||Math.abs(dx)<=Math.abs(dy)*1.15||!event.cancelable)return
   event.preventDefault();event.stopPropagation()
   stop();wheelEnd?.kill()
   const now=performance.now()
   if(!wheeling||now-lastWheel>180){stopTween();target=model.p;velocity=0}
   wheeling=true
   const step=Math.max(-.55,Math.min(.55,dx/Math.max(160,track.clientWidth*.31)))
   velocity=velocity*.6+step/Math.max(.012,Math.min(.08,(now-lastWheel)/1000||.016))*.4
   target+=step;lastWheel=now;energy=Math.max(-1,Math.min(1,velocity*.12))
   if(media.matches){model.p=target;draw()}
   else {tween?.kill();tween=gsap.to(model,{p:target,duration:.19,ease:'power2.out',onUpdate:draw,overwrite:true})}
   wheelEnd=gsap.delayedCall(.19,gestureEnd)
  }
  const pointerDown=(event:PointerEvent)=>{
   if(!event.isPrimary||event.button!==0)return
   blockClick=false;pointer={id:event.pointerId,x:event.clientX,y:event.clientY,lastX:event.clientX,lastTime:performance.now(),mode:'pending'}
  }
  const pointerMove=(event:PointerEvent)=>{
   const p=pointer;if(!p||p.id!==event.pointerId)return
   const dx=event.clientX-p.x,dy=event.clientY-p.y
   if(p.mode==='pending'){
    if(Math.max(Math.abs(dx),Math.abs(dy))<8)return
    if(Math.abs(dy)>Math.abs(dx)*1.15){p.mode='vertical';return}
    if(Math.abs(dx)<Math.abs(dy)*1.15)return
    p.mode='horizontal';dragging=true;blockClick=true;stop();stopTween();wheelEnd?.kill();wheeling=false;velocity=0;target=model.p
    track.setAttribute('data-dragging','true')
    try{track.setPointerCapture(event.pointerId)}catch{}
   }
   if(p.mode!=='horizontal')return
   if(event.cancelable)event.preventDefault()
   const now=performance.now(),step=-(event.clientX-p.lastX)/Math.max(160,track.clientWidth*.31)
   velocity=velocity*.5+step/Math.max(.012,Math.min(.08,(now-p.lastTime)/1000))*.5
   p.lastX=event.clientX;p.lastTime=now;target+=step;model.p=target
   energy=media.matches?0:Math.max(-1,Math.min(1,velocity*.15));draw()
  }
  const pointerEnd=(event:PointerEvent)=>{
   const p=pointer;if(!p||p.id!==event.pointerId)return
   pointer=null
   if(p.mode==='horizontal'){if(performance.now()-p.lastTime>100)velocity=0;gestureEnd()}
   if(track.hasPointerCapture(event.pointerId))track.releasePointerCapture(event.pointerId)
  }
  const click=(event:MouseEvent)=>{if(blockClick){event.preventDefault();event.stopPropagation();blockClick=false}}
  go.current=d=>move(d,true)
  control.current=p=>{userPaused=p;schedule()}
  const observer=new IntersectionObserver(entries=>{visible=!!entries[0]?.isIntersecting;schedule()},{threshold:.1})
  observer.observe(el)
  const enter=()=>{hover=true;stop()},leave=()=>{hover=false;schedule()}
  const focusIn=()=>{focus=true;stop()},focusOut=(e:FocusEvent)=>{if(!(e.relatedTarget instanceof Node)||!el.contains(e.relatedTarget)){focus=false;schedule()}}
  const changed=()=>{if(media.matches){energy=0;phase=0;if(busy)tween?.progress(1);draw()}schedule()}
  const tick=(_time:number,delta:number)=>{
   if(!visible||document.hidden||media.matches||disposed)return
   const dt=Math.min(delta,50)/1000
   phase+=dt*1.3;energy*=Math.pow(.12,dt)
   draw()
  }
  // Capture before Lenis' bubbling wheel handler, but never consume vertical gestures.
  track.addEventListener('wheel',wheel,{passive:false,capture:true})
  track.addEventListener('pointerdown',pointerDown);track.addEventListener('pointermove',pointerMove,{passive:false});track.addEventListener('pointerup',pointerEnd);track.addEventListener('pointercancel',pointerEnd);track.addEventListener('lostpointercapture',pointerEnd);track.addEventListener('click',click,true)
  el.addEventListener('pointerenter',enter);el.addEventListener('pointerleave',leave);el.addEventListener('focusin',focusIn);el.addEventListener('focusout',focusOut);document.addEventListener('visibilitychange',changed);media.addEventListener('change',changed)
  gsap.ticker.add(tick);draw()
  return()=>{
   disposed=true;observer.disconnect();stop();stopTween();wheelEnd?.kill();gsap.ticker.remove(tick)
   track.removeEventListener('wheel',wheel,true);track.removeEventListener('pointerdown',pointerDown);track.removeEventListener('pointermove',pointerMove);track.removeEventListener('pointerup',pointerEnd);track.removeEventListener('pointercancel',pointerEnd);track.removeEventListener('lostpointercapture',pointerEnd);track.removeEventListener('click',click,true)
   el.removeEventListener('pointerenter',enter);el.removeEventListener('pointerleave',leave);el.removeEventListener('focusin',focusIn);el.removeEventListener('focusout',focusOut);document.removeEventListener('visibilitychange',changed);media.removeEventListener('change',changed);go.current=()=>{};control.current=()=>{}
  }
 },{scope:root})
 return <div ref={root} className="website-wave-carousel" role="region" aria-roledescription="карусель" aria-label="Реалізовані сайти PTS">
  <div ref={stage} className="website-wave-stage" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go.current(e.key==='ArrowLeft'?-1:1)}}}>
   {sites.map((site,i)=>{const p=pose(offset(i,0));return <a key={site.slug} className="site-wave-card" href={site.url} target="_blank" rel="noreferrer" aria-label={site.name+' — відкрити сайт'} tabIndex={Math.abs(offset(i,active))<1.5?0:-1} style={{'--initial-x':p.x+'%','--initial-y':p.y+'%','--initial-scale':p.scale,'--initial-r':p.r+'deg','--initial-ry':p.ry+'deg',opacity:p.opacity,zIndex:p.z} as CSSProperties}>
    <div className="site-wave-browser"><div className="site-wave-browser-bar"><span><i/><i/><i/></span><span>{site.url?new URL(site.url).hostname:site.name}</span><span>↗</span></div><img src={site.preview} alt={'Головна сторінка '+site.name} width={640} height={400} loading="lazy" draggable={false}/></div>
    <span className="site-wave-name">{site.name}</span>
   </a>})}
  </div>
  <div className="website-wave-water" aria-hidden="true"><div ref={wave} className="website-wave-swell"/><div ref={foam} className="website-wave-foam"/></div>
  <div className="site-wave-controls"><button type="button" aria-label="Попередній сайт" onClick={()=>go.current(-1)}>←</button><span className="site-wave-count" aria-live="off">{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span><button type="button" aria-label="Наступний сайт" onClick={()=>go.current(1)}>→</button><button type="button" aria-label={paused?'Продовжити автоматичне прокручування':'Призупинити автоматичне прокручування'} aria-pressed={paused} onClick={()=>{const p=!paused;setPaused(p);control.current(p)}}>{paused?'▶':'Ⅱ'}</button><span className="site-wave-hint">← ГОРТАЙ →</span></div>
 </div>
}
