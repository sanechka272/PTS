'use client'
import {useRef,useState} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {projects} from '@/lib/projects'

const sites=projects.map(p=>({...p,preview:'/portfolio/sites/'+p.slug+'.jpg'}))
const N=sites.length,TAU=Math.PI*2,STEP=TAU/N
const mod=(x:number,m:number)=>((x%m)+m)%m
const stars=Array.from({length:75},(_,i)=>({x:mod(i*137.51,100),y:mod(i*61.73+11,100),r:i%11===0?1.2:.55,opacity:.12+(i%7)*.075}))

function Planet(){return <div className="orbit-planet" aria-hidden="true"><div className="orbit-planet-surface"/><div className="orbit-planet-shading"/><div className="orbit-planet-mark">PTS<span>.</span></div></div>}

export default function SiteOrbit(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),scene=useRef<HTMLDivElement>(null),planet=useRef<HTMLDivElement>(null)
 const controls=useRef<{step:(n:number)=>void;select:(n:number)=>void;float:(v:boolean)=>void}>({step:()=>{},select:()=>{},float:()=>{}})
 const [active,setActive]=useState(0),[floating,setFloating]=useState(true)
 useGSAP(()=>{
  const el=root.current,area=stage.current,space=scene.current
  if(!el||!area||!space)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('orbit-ready')
   const cards=Array.from(space.querySelectorAll<HTMLElement>('.orbit-project'))
   const setters=cards.map(card=>({x:gsap.quickSetter(card,'x','px'),y:gsap.quickSetter(card,'y','px'),scale:gsap.quickSetter(card,'scale'),ry:gsap.quickSetter(card,'rotationY','deg'),r:gsap.quickSetter(card,'rotation','deg'),opacity:gsap.quickSetter(card,'opacity'),z:gsap.quickSetter(card,'zIndex')}))
   let w=0,h=0,rx=0,ry=0,scrollAngle=0,manual=0,angle=0,phase=0,lastActive=-1,visible=true,disposed=false,free=true
   let velocity=0,lastWheel=0,dragging=false,skipClick=false,wheelEnd:ReturnType<typeof gsap.delayedCall>|null=null,tween:gsap.core.Tween|null=null
   let pointer:{id:number;x:number;y:number;lastX:number;time:number;mode:0|1|2}|null=null
   const state={value:0}
   const render=()=>{
    const total=angle
    const index=mod(Math.round(-total/STEP),N)
    if(index!==lastActive){lastActive=index;setActive(index)}
    cards.forEach((card,i)=>{
     const a=total+i*STEP,depth=Math.cos(a),sine=Math.sin(a),front=(depth+1)/2
     const x=sine*rx,y=depth*ry+sine*ry*.26+Math.sin(phase+i*1.7)*h*.009*(free?1:0)
     const s=setters[i]
     s.x(x);s.y(y);s.scale(.57+front*.45);s.ry(-sine*36);s.r(sine*-9);s.opacity(.44+front*.56);s.z(Math.round(100+depth*60))
     card.style.pointerEvents=depth<-.3?'none':'auto'
     card.tabIndex=index===i?0:-1
     card.setAttribute('aria-hidden',depth<-.3?'true':'false')
    })
    if(planet.current)planet.current.style.setProperty('--orbit-spin',String(total*32+phase*2)+'deg')
   }
   const measure=()=>{
    w=area.clientWidth;h=area.clientHeight
    rx=w*(w<600?.33:.32);ry=h*(w<600?.225:.24)
    render()
   }
   cards.forEach(card=>gsap.set(card,{xPercent:-50,yPercent:-50,transformOrigin:'center center',force3D:true}))
   const observer=new ResizeObserver(measure);observer.observe(area);measure()
   const io=new IntersectionObserver(e=>{visible=!!e[0]?.isIntersecting},{threshold:.01});io.observe(area)
   const trigger=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',onUpdate:self=>{scrollAngle=-self.progress*TAU*1.5},onRefresh:self=>{scrollAngle=-self.progress*TAU*1.5;measure()}})
   scrollAngle=-trigger.progress*TAU*1.5;angle=scrollAngle
   const stopTween=()=>{tween?.kill();tween=null;state.value=manual}
   const glide=(destination:number,duration=.85)=>{
    stopTween();state.value=manual
    tween=gsap.to(state,{value:destination,duration,ease:'power3.out',overwrite:true,onUpdate:()=>{manual=state.value},onComplete:()=>{manual=destination}})
   }
   const snap=()=>{
    wheelEnd?.kill();wheelEnd=null
    const target=scrollAngle+manual+Math.max(-.6,Math.min(.6,velocity*.085))
    glide(Math.round(target/STEP)*STEP-scrollAngle,.9);velocity=0
   }
   const select=(i:number)=>{
    stopTween();wheelEnd?.kill();wheelEnd=null
    const current=scrollAngle+manual,desired=-i*STEP
    const delta=mod(desired-current+Math.PI,TAU)-Math.PI
    glide(manual+delta,1.05)
   }
   controls.current={step:n=>{stopTween();wheelEnd?.kill();wheelEnd=null;const current=scrollAngle+manual;glide((Math.round(current/STEP)-n)*STEP-scrollAngle,1.05)},select,float:v=>{free=v;setFloating(v)}}
   const wheel=(e:WheelEvent)=>{
    if(e.ctrlKey||e.metaKey||!e.cancelable)return
    const factor=e.deltaMode===1?16:e.deltaMode===2?w:1
    let dx=e.deltaX*factor,dy=e.deltaY*factor
    if(e.shiftKey&&Math.abs(dx)<Math.abs(dy)){dx=dy;dy=0}
    if(Math.abs(dx)<.5||Math.abs(dx)<Math.abs(dy)*1.15)return
    e.preventDefault();e.stopPropagation()
    stopTween();wheelEnd?.kill()
    const now=performance.now(),dt=Math.max(.012,Math.min(.1,(now-lastWheel)/1000||.016)),d=-dx/Math.max(220,w*.32)
    velocity=now-lastWheel>170?0:velocity*.5+d/dt*.5
    manual+=d;lastWheel=now;wheelEnd=gsap.delayedCall(.18,snap)
   }
   const down=(e:PointerEvent)=>{
    if(!e.isPrimary||e.button!==0||(e.target instanceof Element&&e.target.closest('button')))return
    skipClick=false;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,time:performance.now(),mode:0}
   }
   const move=(e:PointerEvent)=>{
    const p=pointer;if(!p||p.id!==e.pointerId)return
    const dx=e.clientX-p.x,dy=e.clientY-p.y
    if(p.mode===0){
     if(Math.max(Math.abs(dx),Math.abs(dy))<7)return
     if(Math.abs(dy)>Math.abs(dx)*1.15){p.mode=2;return}
     if(Math.abs(dx)<Math.abs(dy)*1.15)return
     p.mode=1;dragging=true;skipClick=true;velocity=0;stopTween();wheelEnd?.kill();area.dataset.dragging='true'
     try{area.setPointerCapture(e.pointerId)}catch{}
    }
    if(p.mode!==1)return
    if(e.cancelable)e.preventDefault()
    const now=performance.now(),d=(e.clientX-p.lastX)/Math.max(200,w*.31)
    velocity=velocity*.5+d/Math.max(.012,Math.min(.1,(now-p.time)/1000))*.5
    manual+=d;p.lastX=e.clientX;p.time=now
   }
   const end=(e:PointerEvent)=>{
    const p=pointer;if(!p||p.id!==e.pointerId)return
    pointer=null
    if(p.mode===1){dragging=false;delete area.dataset.dragging;if(performance.now()-p.time>110)velocity=0;snap()}
    if(area.hasPointerCapture(e.pointerId))area.releasePointerCapture(e.pointerId)
   }
   const click=(e:MouseEvent)=>{if(skipClick){e.preventDefault();e.stopPropagation();skipClick=false}}
   const tick=(_time:number,delta:number)=>{
    if(disposed||!visible||document.hidden)return
    const dt=Math.min(delta,50)/1000,target=scrollAngle+manual
    const old=angle;angle+=(target-angle)*(1-Math.exp(-dt*(dragging?22:10)))
    if(Math.abs(target-angle)<.0001)angle=target
    if(free)phase+=dt*1.05
    if(free||old!==angle)render()
   }
   area.addEventListener('wheel',wheel,{passive:false,capture:true})
   area.addEventListener('pointerdown',down);area.addEventListener('pointermove',move,{passive:false});area.addEventListener('pointerup',end);area.addEventListener('pointercancel',end);area.addEventListener('lostpointercapture',end);area.addEventListener('click',click,true)
   gsap.ticker.add(tick)
   let alive=true;document.fonts.ready.then(()=>{if(alive)ScrollTrigger.refresh()})
   render()
   return()=>{disposed=true;alive=false;observer.disconnect();io.disconnect();trigger.kill();stopTween();wheelEnd?.kill();gsap.ticker.remove(tick);area.removeEventListener('wheel',wheel,true);area.removeEventListener('pointerdown',down);area.removeEventListener('pointermove',move);area.removeEventListener('pointerup',end);area.removeEventListener('pointercancel',end);area.removeEventListener('lostpointercapture',end);area.removeEventListener('click',click,true);el.classList.remove('orbit-ready');delete area.dataset.dragging;cards.forEach(card=>{card.removeAttribute('aria-hidden');card.removeAttribute('tabindex');card.style.pointerEvents='';card.style.transform='';card.style.opacity='';card.style.zIndex=''});controls.current={step:()=>{},select:()=>{},float:()=>{}}}
  })
  return()=>mm.revert()
 },{scope:root})
 const selected=sites[active]
 return <section ref={root} className="site-orbit" aria-label="Інтерактивне портфоліо PTS">
  <div className="orbit-viewport">
   <div className="orbit-stars" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">{stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y} r={s.r*.08} fill="#f4ebdc" opacity={s.opacity}/>)}</svg></div>
   <div className="orbit-top"><div><span className="orbit-kicker">PTS / DIGITAL UNIVERSE — 01</span><h1>НАШІ САЙТИ<span className="dot">.</span></h1><p>Реальні проєкти. Власні орбіти.</p></div><button className="orbit-float-toggle" type="button" onClick={()=>controls.current.float(!floating)} aria-pressed={floating}><i/> НЕВАГОМІСТЬ <span>{floating?'ON':'OFF'}</span></button></div>
   <div ref={stage} className="orbit-stage" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();controls.current.step(e.key==='ArrowLeft'?-1:1)}}}>
    <div ref={scene} className="orbit-space">
     <svg className="orbit-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="500" cy="300" rx="320" ry="144" transform="rotate(6 500 300)" fill="none" stroke="#b9ada0" strokeOpacity=".35" strokeDasharray="3 7"/><ellipse cx="500" cy="300" rx="390" ry="198" transform="rotate(-13 500 300)" fill="none" stroke="#b9ada0" strokeOpacity=".15"/><ellipse cx="500" cy="300" rx="235" ry="235" transform="rotate(-30 500 300)" fill="none" stroke="#ec281d" strokeOpacity=".22"/><circle cx="810" cy="300" r="3" fill="#ef281c"/><circle cx="188" cy="276" r="2" fill="#f4ebdc"/></svg>
     <div ref={planet} className="orbit-planet-wrap"><Planet/></div>
     {sites.map((p,i)=><a key={p.slug} className="orbit-project" href={p.url} target="_blank" rel="noreferrer" aria-label={p.name+' — відкрити сайт'}><div className="orbit-browser"><div className="orbit-browser-top"><i/> <span>{new URL(p.url).hostname}</span><span>↗</span></div><img src={p.preview} alt={'Головна сторінка '+p.name} width={640} height={400} draggable={false}/></div><div className="orbit-project-caption"><span>0{i+1} / {p.name}</span><span>↗</span></div></a>)}
    </div>
   </div>
   <div className="orbit-hud"><div className="orbit-current"><span className="orbit-kicker">0{active+1} / 0{N} — ОБРАНИЙ ПРОЄКТ</span><h2>{selected.name}</h2><a href={selected.url} target="_blank" rel="noreferrer">ВІДКРИТИ САЙТ ↗</a></div><div className="orbit-navigation"><div className="orbit-project-index">{sites.map((p,i)=><button key={p.slug} type="button" onClick={()=>controls.current.select(i)} aria-label={p.name} aria-current={active===i?'true':undefined}>0{i+1}</button>)}</div><div className="orbit-arrows"><button type="button" aria-label="Попередній проєкт" onClick={()=>controls.current.step(-1)}>←</button><button type="button" aria-label="Наступний проєкт" onClick={()=>controls.current.step(1)}>→</button></div></div><div className="orbit-instructions"><span>↓ СКРОЛ — РУХ ОРБІТИ</span><span>↔ ТАЧПАД / ПЕРЕТЯГУВАННЯ</span></div></div>
  </div>
 </section>
}
