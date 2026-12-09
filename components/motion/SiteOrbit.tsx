'use client'
import {useRef,useState,useEffect,useCallback} from 'react'
import dynamic from 'next/dynamic'
import type {KingMotion} from './KingModel'
const KingModel=dynamic(()=>import('./KingModel'),{ssr:false})
import {gsap,useGSAP} from '@/lib/gsap'
import {websitePortfolio as sites} from '@/lib/website-portfolio'
import ProjectGallery from './ProjectGallery'

const slides=sites.map((site,i)=>({id:site.slug,project:i,image:site.preview}))
const wrap=(n:number,m:number)=>((n%m)+m)%m
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n))
// Warm only a handful of origins after actual user intent, never preload the full portfolio.
const warmedOrigins=new Set<string>()
function warmProject(url:string){
 try{const origin=new URL(url).origin;if(!origin.startsWith('https://')||warmedOrigins.has(origin)||warmedOrigins.size>=4)return
  warmedOrigins.add(origin);const link=document.createElement('link');link.rel='preconnect';link.href=origin;document.head.appendChild(link)
 }catch{}
}

function ChessFigure(){return <svg className="ref-figure-svg" viewBox="0 0 400 760" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="ref-stone" x1="0" y1="0" x2="1" y2=".18"><stop stopColor="#080808"/><stop offset=".15" stopColor="#3a3936"/><stop offset=".28" stopColor="#6d6962"/><stop offset=".42" stopColor="#1e1e1d"/><stop offset=".74" stopColor="#090909"/><stop offset=".91" stopColor="#302c29"/><stop offset="1" stopColor="#0a0a0a"/></linearGradient>
  <linearGradient id="ref-edge" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#64615b"/><stop offset=".22" stopColor="#282726"/><stop offset=".64" stopColor="#090909"/><stop offset="1" stopColor="#30302e"/></linearGradient>
  <linearGradient id="ref-red" x1="0" x2="1" y1="0" y2=".5"><stop stopColor="#470704"/><stop offset=".24" stopColor="#f02a21"/><stop offset=".42" stopColor="#a91109"/><stop offset=".75" stopColor="#590804"/><stop offset="1" stopColor="#e82a1e"/></linearGradient>
  <radialGradient id="ref-top"><stop stopColor="#6c6862"/><stop offset=".55" stopColor="#2e2c29"/><stop offset="1" stopColor="#101010"/></radialGradient>
 </defs>
 <g stroke="#161514" strokeWidth="1.3" strokeLinejoin="round">
  <path d="M165 30L197 16 230 30 230 82 286 82 302 100 286 131 230 131 230 190 165 190 165 131 110 131 94 109 110 82 165 82Z" fill="url(#ref-stone)"/>
  <path d="M165 30L197 16 230 30 210 42 181 42Z" fill="#77736e"/>
  <path d="M110 82L165 82 165 94 101 100Z M230 82L286 82 302 100 240 94Z" fill="#6e6b63"/>
  <path d="M105 184Q197 151 295 184L276 230Q257 265 224 274L176 274Q138 262 122 229Z" fill="url(#ref-stone)"/>
  <ellipse cx="200" cy="184" rx="95" ry="24" fill="url(#ref-top)"/>
  <path d="M124 241Q200 260 276 241L287 260Q288 279 267 288Q200 308 133 288Q111 278 113 260Z" fill="url(#ref-edge)"/>
  <path d="M163 294Q200 302 237 294L232 356Q225 437 262 493L291 543Q205 573 109 543L138 493Q175 437 168 356Z" fill="url(#ref-stone)"/>
  <path d="M178 310Q183 410 153 479" stroke="#8b857c" strokeOpacity=".38" strokeWidth="3" fill="none"/>
  <ellipse cx="200" cy="540" rx="94" ry="26" fill="url(#ref-top)"/>
  <path d="M101 543Q200 570 299 543L313 572Q320 587 300 600Q200 626 100 600Q80 587 87 572Z" fill="url(#ref-stone)"/>
  <ellipse cx="200" cy="601" rx="112" ry="27" fill="url(#ref-edge)"/>
  <path d="M83 597Q200 625 317 597L334 635Q340 655 317 663Q200 695 83 663Q60 655 66 635Z" fill="url(#ref-stone)"/>
  <path d="M67 654Q200 690 333 654L350 684Q355 706 332 717Q200 751 68 717Q45 706 50 684Z" fill="url(#ref-red)" stroke="#6b120d"/>
  <ellipse cx="200" cy="718" rx="131" ry="24" fill="#590905"/>
  <path d="M64 680Q200 714 336 680" fill="none" stroke="#ff5143" strokeOpacity=".52" strokeWidth="3"/>
 </g>
 </svg>}

export default function SiteOrbit(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),figure=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),gallery=useRef<HTMLDivElement>(null)
 const kingMotion=useRef<KingMotion>({yaw:.34,roll:.13,pitch:.055})
 const [modelEnabled,setModelEnabled]=useState(false),[modelReady,setModelReady]=useState(false),[modelFailed,setModelFailed]=useState(false)
 const onModelReady=useCallback(()=>setModelReady(true),[])
 const onModelFailure=useCallback(()=>{setModelFailed(true);setModelReady(false)},[])
 const [selected,setSelected]=useState<number|null>(null),[focused,setFocused]=useState(0),[floating,setFloating]=useState(true)
 const actions=useRef({choose:(_i:number)=>{},gravity:(_v:boolean)=>{}})
 const blocked=useRef(false),modal=useRef(false),previousFocus=useRef<HTMLElement|null>(null)
 useEffect(()=>{
  const d=dialog.current;if(!d)return
  if(selected!==null){
   modal.current=true
   previousFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null
   if(!d.open)d.showModal()
   if(gallery.current)gallery.current.scrollTop=0
  }else{
   modal.current=false
   if(d.open)d.close()
   previousFocus.current?.focus({preventScroll:true})
  }
 },[selected])
 useGSAP(()=>{
  const el=root.current,area=stage.current
  if(!el||!area)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('ref-orbit-live')
   setModelEnabled(true)
   const cards=Array.from(area.querySelectorAll<HTMLElement>('.ref-orbit-card'))
   const setters=cards.map(c=>({x:gsap.quickSetter(c,'x','px'),y:gsap.quickSetter(c,'y','px'),scale:gsap.quickSetter(c,'scale'),ry:gsap.quickSetter(c,'rotationY','deg'),r:gsap.quickSetter(c,'rotation','deg'),opacity:gsap.quickSetter(c,'opacity'),z:gsap.quickSetter(c,'zIndex')}))
   const fx=figure.current?gsap.quickSetter(figure.current,'x','px'):null,fy=figure.current?gsap.quickSetter(figure.current,'y','px'):null
   let w=0,h=0,position=.045,target=.045,twist=.95,twistTarget=.95,phase=0,free=true,visible=true,disposed=false,drag=false,active=-1
   let velocity=0,angularVelocity=0,lastWheel=0,lastInteraction=0
   let pointer:{id:number;x:number;y:number;lastX:number;lastY:number;time:number;touch:boolean}|null=null
   const step=.155
   const span=slides.length*step
   const draw=()=>{
    let best=-1,bestScore=-Infinity
    cards.forEach((card,i)=>{
     const vertical=wrap(i*step-position+span/2,span)-span/2
     const a=i*1.76-position*8.1+twist
     const depth=Math.cos(a),side=Math.sin(a)
     const front=(depth+1)/2
     const radius=w*(w<650?.35:.305)
     const x=side*radius*(.85+front*.2)
     const y=vertical*h*1.13+Math.sin(a*.9)*h*.038+(free?Math.sin(phase+i*1.9)*5:0)
     const opacity=clamp((.76-Math.abs(vertical))/.16,0,1)
     const s=setters[i]
     if(opacity===0){if(card.style.visibility!=='hidden'){card.style.visibility='hidden';card.style.pointerEvents='none';card.tabIndex=-1}return}
     if(card.style.visibility==='hidden')card.style.visibility='visible'
     s.x(x);s.y(y);s.scale(.72+front*.42);s.ry(-side*56);s.r(-side*5+vertical*8);s.opacity(opacity*(.82+front*.18));s.z(Math.round(100+depth*75))
     const hit=opacity>.4&&depth>-.25
     const pe=hit?'auto':'none',tab=hit?0:-1
     if(card.style.pointerEvents!==pe)card.style.pointerEvents=pe
     if(card.tabIndex!==tab)card.tabIndex=tab
     const score=depth-Math.abs(vertical)*2.2
     if(hit&&score>bestScore){bestScore=score;best=slides[i].project}
    })
    if(best>=0&&best!==active){active=best;setFocused(best)}
    fx?.(Math.sin(twist*.45)*12)
    fy?.(free?Math.sin(phase*.8)*12:0)
    const roll=(Math.sin(position*2+twist*.28)*9+(free?Math.sin(phase*.47)*4:0)-8)*Math.PI/180
    const yaw=.42-position*1.2+twist*.65+(free?Math.sin(phase*.55)*.13:0)
    const pitch=.08+Math.sin(position*1.7+twist*.5)*.12
    const motion=kingMotion.current
    const changed=Math.abs(motion.yaw-yaw)+Math.abs(motion.roll-roll)+Math.abs(motion.pitch-pitch)>.0001
    motion.yaw=yaw;motion.roll=roll;motion.pitch=pitch
    figure.current?.style.setProperty('--king-roll',roll+'rad')
    if(changed)motion.requestRender?.()
   }
   cards.forEach(c=>gsap.set(c,{xPercent:-50,yPercent:-50,force3D:true,transformOrigin:'center'}))
   const resize=()=>{w=area.clientWidth;h=area.clientHeight;draw()}
   const ro=new ResizeObserver(resize);ro.observe(area);resize()
   const io=new IntersectionObserver(e=>{visible=!!e[0]?.isIntersecting});io.observe(area)
   const normalize=()=>{
    if(Math.abs(position)>span*8&&Math.abs(target-position)<span){
     const shift=Math.trunc(position/span)*span;position-=shift;target-=shift
     // Preserve azimuth when rebasing the repeating helix.
     twist-=shift*8.1;twistTarget-=shift*8.1
    }
   }
   const wheel=(e:WheelEvent)=>{
    if(modal.current||dialog.current?.open||e.ctrlKey||e.metaKey||!e.cancelable||(e.target instanceof Element&&e.target.closest('.ref-featured,.ref-project-dialog')))return
    e.preventDefault();e.stopPropagation()
    const now=performance.now(),factor=e.deltaMode===1?16:e.deltaMode===2?h:1
    const dy=e.deltaY*factor,dx=e.deltaX*factor
    const dt=clamp((now-lastWheel)/1000,.012,.08)
    const v=dy/Math.max(h,480)*.86,a=dx/Math.max(w,480)*3.5
    target+=v;twistTarget+=a
    velocity=now-lastWheel>160?0:velocity*.65+v/dt*.35
    angularVelocity=now-lastWheel>160?0:angularVelocity*.65+a/dt*.35
    lastWheel=now;lastInteraction=now
   }
   const begin=(id:number,x:number,y:number,touch:boolean)=>{
    if(modal.current||dialog.current?.open||pointer)return
    const now=performance.now()
    blocked.current=false;velocity=0;angularVelocity=0;lastWheel=0;lastInteraction=now
    target=position;twistTarget=twist
    pointer={id,x,y,lastX:x,lastY:y,time:now,touch}
   }
   const advance=(id:number,x:number,y:number,touch:boolean)=>{
    const p=pointer;if(!p||id!==p.id||p.touch!==touch||modal.current)return false
    if(!drag&&Math.hypot(x-p.x,y-p.y)<(touch?5:7))return false
    if(!drag){drag=true;blocked.current=true;area.dataset.dragging='true';if(!touch){try{area.setPointerCapture(id)}catch{}}}
    const now=performance.now(),dt=clamp((now-p.time)/1000,.012,.08)
    // Vertical swipes browse projects; horizontal swipes rotate the orbit.
    const v=-(y-p.lastY)/Math.max(h,touch?320:480)*(touch?1.35:1.1)
    const a=-(x-p.lastX)/Math.max(w,touch?280:480)*(touch?3.1:4.5)
    target+=v;twistTarget+=a;velocity=velocity*.5+v/dt*.5;angularVelocity=angularVelocity*.5+a/dt*.5
    p.lastX=x;p.lastY=y;p.time=now;lastInteraction=now
    return true
   }
   const finish=(id:number,touch:boolean,cancelled=false)=>{
    const p=pointer;if(!p||p.id!==id||p.touch!==touch)return false
    const wasDragging=drag
    if(drag&&!cancelled&&performance.now()-p.time<120){target+=clamp(velocity*.13,-.25,.25);twistTarget+=clamp(angularVelocity*.13,-.65,.65)}
    velocity=0;angularVelocity=0;pointer=null;drag=false;lastInteraction=performance.now();delete area.dataset.dragging
    if(!touch&&area.hasPointerCapture(id))area.releasePointerCapture(id)
    if(cancelled)blocked.current=false
    return wasDragging
   }
   const down=(e:PointerEvent)=>{
    if(e.pointerType==='touch'||!e.isPrimary||e.button!==0||(e.target instanceof Element&&e.target.closest('button')))return
    begin(e.pointerId,e.clientX,e.clientY,false)
   }
   const move=(e:PointerEvent)=>{if(e.pointerType!=='touch'&&advance(e.pointerId,e.clientX,e.clientY,false)&&e.cancelable)e.preventDefault()}
   const end=(e:PointerEvent)=>{if(e.pointerType!=='touch')finish(e.pointerId,false,e.type==='pointercancel')}
   // Use native Touch Events on mobile instead of relying on 3D pointer capture in WebKit.
   const touchStart=(e:TouchEvent)=>{
    if(e.touches.length!==1){if(pointer?.touch)finish(pointer.id,true,true);return}
    const t=e.changedTouches[0];if(t)begin(t.identifier,t.clientX,t.clientY,true)
   }
   const touchMove=(e:TouchEvent)=>{
    const p=pointer;if(!p?.touch||e.touches.length!==1)return
    const t=Array.from(e.touches).find(t=>t.identifier===p.id)
    if(t&&advance(t.identifier,t.clientX,t.clientY,true)&&e.cancelable)e.preventDefault()
   }
   const touchEnd=(e:TouchEvent)=>{
    const p=pointer;if(!p?.touch)return
    const t=Array.from(e.changedTouches).find(t=>t.identifier===p.id)
    if(t&&finish(t.identifier,true,e.type==='touchcancel')&&e.cancelable)e.preventDefault()
   }
   const key=(e:KeyboardEvent)=>{
    if(modal.current||dialog.current?.open||e.target instanceof HTMLButtonElement||(e.target instanceof Element&&e.target.closest('.ref-project-dialog')))return
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();target+=(e.key==='ArrowDown'?1:-1)*step;lastInteraction=performance.now()}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();twistTarget+=(e.key==='ArrowRight'?1:-1)*.8;lastInteraction=performance.now()}
   }
   actions.current={choose:i=>setSelected(i),gravity:v=>{free=v;setFloating(v)}}
   let lastDraw=0
   const tick=(_t:number,delta:number)=>{
    if(disposed||!visible||document.hidden||modal.current||dialog.current?.open)return
    const dt=Math.min(delta,50)/1000,now=performance.now()
    if(free){phase+=dt;if(!pointer&&now-lastInteraction>1800){target+=dt*.008;twistTarget+=dt*.017}}
    if(!pointer&&now-lastWheel>90&&now-lastWheel<260){target+=clamp(velocity,-1.5,1.5)*dt*.12;twistTarget+=clamp(angularVelocity,-3,3)*dt*.12;velocity*=.88;angularVelocity*=.88}
    const a=1-Math.exp(-dt*(drag?20:8))
    position+=(target-position)*a;twist+=(twistTarget-twist)*a
    normalize()
    const moving=drag||now-lastInteraction<320||Math.abs(target-position)>.0005||Math.abs(twistTarget-twist)>.001
    if(!free&&!moving)return
    if(!moving&&now-lastDraw<32)return
    lastDraw=now;draw()
   }
   el.addEventListener('wheel',wheel,{capture:true,passive:false})
   area.addEventListener('pointerdown',down);area.addEventListener('pointermove',move,{passive:false});area.addEventListener('pointerup',end);area.addEventListener('pointercancel',end);area.addEventListener('lostpointercapture',end);el.addEventListener('keydown',key)
   area.addEventListener('touchstart',touchStart,{passive:true});area.addEventListener('touchmove',touchMove,{passive:false});area.addEventListener('touchend',touchEnd,{passive:false});area.addEventListener('touchcancel',touchEnd,{passive:false})
   gsap.ticker.add(tick);draw()
   return()=>{disposed=true;ro.disconnect();io.disconnect();gsap.ticker.remove(tick);el.removeEventListener('wheel',wheel,true);area.removeEventListener('pointerdown',down);area.removeEventListener('pointermove',move);area.removeEventListener('pointerup',end);area.removeEventListener('pointercancel',end);area.removeEventListener('lostpointercapture',end);area.removeEventListener('touchstart',touchStart);area.removeEventListener('touchmove',touchMove);area.removeEventListener('touchend',touchEnd);area.removeEventListener('touchcancel',touchEnd);el.removeEventListener('keydown',key);el.classList.remove('ref-orbit-live');setModelEnabled(false);setModelReady(false);delete area.dataset.dragging;cards.forEach(c=>{c.removeAttribute('tabindex');c.style.pointerEvents='';c.style.visibility='';c.style.transform='';c.style.opacity='';c.style.zIndex=''});actions.current={choose:i=>setSelected(i),gravity:v=>setFloating(v)}}
  })
  return()=>mm.revert()
 },{scope:root})
 const project=selected!==null?sites[selected]:null
 const warmTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const cancelWarm=()=>{if(warmTimer.current!==null){clearTimeout(warmTimer.current);warmTimer.current=null}}
 const scheduleWarm=(url:string)=>{cancelWarm();warmTimer.current=setTimeout(()=>warmProject(url),220)}
 useEffect(()=>()=>{if(warmTimer.current!==null)clearTimeout(warmTimer.current)},[])
 return <section ref={root} className="ref-orbit" aria-label="Портфоліо сайтів" data-lenis-prevent>
  <h1 className="ref-sr-only">Наші сайти — PTS Cooperation</h1>
  <div className="ref-orbit-stage" ref={stage}>
   <div className="ref-figure" ref={figure} aria-hidden="true">
    <div className={'ref-king-fallback'+(modelReady?' is-hidden':'')}><ChessFigure/></div>
    {modelEnabled&&!modelFailed&&<div className="ref-king-canvas"><KingModel motion={kingMotion} onReady={onModelReady} onFailure={onModelFailure}/></div>}
   </div>
   {slides.map((slide,i)=>{const p=sites[slide.project];return <a key={slide.id} className="ref-orbit-card" href={p.url} target="_blank" rel="noreferrer" aria-label={'Переглянути '+p.name} onPointerEnter={e=>{if(e.pointerType==='mouse')scheduleWarm(p.url)}} onPointerLeave={cancelWarm} onFocus={()=>scheduleWarm(p.url)} onBlur={cancelWarm} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(blocked.current){blocked.current=false;return}cancelWarm();warmProject(p.url);setSelected(slide.project)}}>{slide.image?<img src={slide.image} alt={'Сайт '+p.name} width={640} height={400} draggable={false} decoding="async"/>:<div className="ref-portfolio-no-preview"><strong>{p.name}</strong><span>ВЕБСАЙТ ↗</span></div>}<span className="ref-card-label">{p.name} ↗</span></a>})}
  </div>
  <aside className="ref-left-note"><span>PTS / SELECTED CLIENTS</span><div>{sites.length} <b>ПРОЄКТІВ</b></div></aside>
  <aside className="ref-featured"><p><i/> ПРОЄКТИ / {sites.length}</p>{sites.map((p,i)=><button type="button" key={p.slug} onMouseEnter={()=>scheduleWarm(p.url)} onMouseLeave={cancelWarm} onFocus={()=>scheduleWarm(p.url)} onBlur={cancelWarm} onClick={()=>{cancelWarm();warmProject(p.url);setSelected(i)}} className={focused===i?'is-current':''}>{p.name}</button>)}</aside>
  <div className="ref-bottom-left">СКРОЛ / ПЕРЕТЯГУВАННЯ <span>↕ ↔</span></div>
  <button type="button" className="ref-gravity" aria-pressed={floating} onClick={()=>actions.current.gravity(!floating)}>ZERO GRAVITY <span className={floating?'is-on':''}><i/></span></button>
  <dialog ref={dialog} className="ref-project-dialog" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null)}} data-lenis-prevent aria-label={project?.name||'Проєкт'}>
   {project&&<article className="ref-project-panel">
    <div className="ref-project-info">
     <button type="button" className="ref-close" aria-label="Закрити проєкт" onClick={()=>setSelected(null)} autoFocus>×</button>
     <h2>{project.name}</h2><p>{project.description}</p>
     <div className="ref-project-meta"><span>ПРОЄКТ</span><b>{project.name}</b><span>НАПРЯМ</span><b>ВЕБРОЗРОБКА</b><span>САЙТ</span><a href={project.url} target="_blank" rel="noreferrer">{new URL(project.url).hostname} ↗</a></div>
     <a className="ref-project-logo" href={project.url} target="_blank" rel="noreferrer" aria-label="Відкрити сайт"><img src="/intro/logo-mark.svg" alt="PTS"/></a>
    </div>
    <ProjectGallery key={project.slug} project={project} scrollRef={gallery}/>
   </article>}
  </dialog>
 </section>
}
