'use client'
import {useCallback,useEffect,useRef,useState} from 'react'
import dynamic from 'next/dynamic'
const AboutKingModel=dynamic(()=>import('./AboutKingModel'),{ssr:false})
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'

const directions=[
 {title:'СТРАТЕГІЯ',description:'Аналіз, позиціонування та план зростання',href:'/services',icon:'strategy'},
 {title:'ДИЗАЙН І РОЗРОБКА',description:'Сайти, лендинги, квізи та digital-продукти',href:'/sites',icon:'layers'},
 {title:'РЕКЛАМА',description:'Залучення лідів і масштабування продажів',href:'/cases',icon:'bars'},
 {title:'АНАЛІТИКА',description:'Контроль, оптимізація та стабільний результат',href:'/services',icon:'chart'},
] as const
function DirectionIcon({kind}:{kind:typeof directions[number]['icon']}){
 return <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  {kind==='strategy'?<><circle cx="10" cy="34" r="5"/><path d="M14 31C29 31 34 21 34 7M27 14l7-7 7 7M6 10l10 10m0-10L6 20m20 12 10 10m0-10L26 42"/></>:kind==='layers'?<><path d="m22 4 19 10-19 10L3 14 22 4Zm-19 18 19 10 19-10M3 30l19 10 19-10"/></>:kind==='bars'?<><path d="M5 26h7v13H5zM19 14h7v25h-7zM33 4h7v35h-7z"/></>:<><path d="M21 5a17 17 0 1 0 17 17H21V5Z"/><path d="M27 3v13h13A15 15 0 0 0 27 3Z"/></>}
 </svg>
}
export default function AboutExperience(){
 const root=useRef<HTMLElement>(null)
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 const onReady=useCallback(()=>setReady(true),[])
 const onFailure=useCallback(()=>{setReady(false);setFailed(true)},[])
 useEffect(()=>{
  const el=root.current;if(!el)return
  const media=window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let frame=0,x=0,y=0,tx=0,ty=0
  const tick=()=>{
   frame=0;x+=(tx-x)*.12;y+=(ty-y)*.12
   if(Math.abs(tx-x)<.04)x=tx;if(Math.abs(ty-y)<.04)y=ty
   el.style.setProperty('--about-x',x.toFixed(2)+'px');el.style.setProperty('--about-y',y.toFixed(2)+'px')
   if(x!==tx||y!==ty)frame=requestAnimationFrame(tick)
  }
  const start=()=>{if(!frame)frame=requestAnimationFrame(tick)}
  const move=(e:PointerEvent)=>{
   if(!media.matches)return
   const r=el.getBoundingClientRect()
   tx=((e.clientX-r.left)/Math.max(1,r.width)-.5)*20
   ty=((e.clientY-r.top)/Math.max(1,r.height)-.5)*12;start()
  }
  const leave=()=>{tx=ty=0;start()}
  const observer=new IntersectionObserver(([entry])=>{el.dataset.inView=entry?.isIntersecting?'true':'false'},{threshold:.05})
  observer.observe(el)
  el.addEventListener('pointermove',move,{passive:true});el.addEventListener('pointerleave',leave)
  media.addEventListener('change',leave)
  return()=>{observer.disconnect();cancelAnimationFrame(frame);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);media.removeEventListener('change',leave)}
 },[])
 return <section ref={root} className="pts-about-experience" aria-labelledby="pts-about-heading">
  <div className="pa-atmosphere" aria-hidden="true"><div className="pa-slab pa-slab-left"/><div className="pa-slab pa-slab-center"/><div className="pa-slab pa-slab-right"/><div className="pa-floor"/></div>
  <div className="pa-art" data-model-ready={ready} aria-hidden="true">
   <svg className="pa-king-art" viewBox="0 0 780 760" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
     <linearGradient id="pa-back-metal" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#080606"/><stop offset=".42" stopColor="#39100e"/><stop offset=".73" stopColor="#070707"/><stop offset="1" stopColor="#58504e"/></linearGradient>
     <linearGradient id="pa-front-metal" x1="0" y1=".15" x2="1" y2=".83"><stop stopColor="#141414"/><stop offset=".14" stopColor="#6e6b69"/><stop offset=".23" stopColor="#d0ccc6"/><stop offset=".30" stopColor="#464443"/><stop offset=".43" stopColor="#151515"/><stop offset=".62" stopColor="#242323"/><stop offset=".84" stopColor="#0d0d0d"/><stop offset="1" stopColor="#514541"/></linearGradient>
     <linearGradient id="pa-edge" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#8d1110"/><stop offset=".24" stopColor="#f7e5de"/><stop offset=".56" stopColor="#9b9791"/><stop offset=".79" stopColor="#f11c13"/><stop offset="1" stopColor="#661c1b"/></linearGradient>
     <radialGradient id="pa-red-glow"><stop stopColor="#e60000" stopOpacity=".62"/><stop offset="1" stopColor="#b40000" stopOpacity="0"/></radialGradient>
     <filter id="pa-glow"><feGaussianBlur stdDeviation="4"/></filter>
     <filter id="pa-soft-shadow"><feGaussianBlur stdDeviation="18"/></filter>
    </defs>
    <ellipse cx="423" cy="698" rx="244" ry="30" fill="#000" opacity=".82" filter="url(#pa-soft-shadow)"/>
    <ellipse cx="579" cy="333" rx="180" ry="90" fill="url(#pa-red-glow)" className="pa-rim-glow"/>
    <path d="M56 525C80 415 249 293 472 248C643 214 727 241 735 286L744 363C728 321 654 320 501 351C270 398 111 520 101 593Z" fill="url(#pa-back-metal)" stroke="#7e3d38" strokeWidth="1.3"/>
    <path d="M59 526C97 408 264 295 472 250C648 213 726 243 735 286" stroke="#ff332c" strokeWidth="3" filter="url(#pa-glow)"/>
    <g transform="rotate(12 382 684)">
     <image href="/brand/king-isolated.webp" x="128" y="-12" width="510" height="765" preserveAspectRatio="xMidYMid meet"/>
    </g>
    <path d="M63 525C39 586 41 629 87 640C194 653 426 505 614 410C698 367 737 338 735 286L744 363C746 412 695 446 617 484C433 575 209 704 104 704C47 704 24 661 36 610Z" fill="url(#pa-front-metal)" stroke="url(#pa-edge)" strokeWidth="1.6"/>
    <path className="pa-ribbon-trace" d="M64 525C40 586 41 629 87 640C194 653 426 505 614 410C698 367 737 338 735 286" stroke="#fff2e8" strokeWidth="1.4" opacity=".85"/>
    <path d="M37 610C25 662 48 705 104 704C209 704 433 575 617 484C695 446 746 412 744 363" stroke="#f5231b" strokeWidth="2" opacity=".72"/>
    <g transform="translate(312 568) rotate(-26)" fill="#efe9df">
     <g transform="scale(.16)"><path d="M0 221 173 0H309L239 92H211Q195 92 184 105L94 221Z"/><path d="M125 221 207 116Q214 108 225 108H338L248 221Z"/></g>
     <text x="68" y="25" fontFamily="Arial,Helvetica,sans-serif" fontSize="23" fontWeight="700" letterSpacing=".5">PTS COOPERATION</text>
    </g>
   </svg>
   {!failed&&<div className="pa-webgl"><AboutKingModel onReady={onReady} onFailure={onFailure}/></div>}
   <div className="pa-crosshair"/><div className="pa-corner"/>
  </div>
  <div className="pa-signature" aria-hidden="true">PTS<br/>FULL CYCLE</div>
  <div className="pa-copy">
   <p className="pa-kicker"><i/>ПРО PTS COOPERATION</p>
   <h1 id="pts-about-heading"><span><b>МИСЛИМО</b></span><span className="pa-red"><b>СТРАТЕГІЧНО<span className="pa-period">.</span></b></span></h1>
   <p className="pa-description">PTS Cooperation — performance-маркетингова команда.<br className="pa-desktop-break"/> Поєднуємо стратегію, дизайн, розробку, рекламу та аналітику в єдину екосистему зростання бізнесу.</p>
   <div className="pa-actions" id="contact">
    <a className="pa-primary" href="https://t.me/pts_leadmanager" target="_blank" rel="noopener noreferrer">ОБГОВОРИТИ ПРОЄКТ <ArrowIcon/></a>
    <a href="#about-directions" className="pa-secondary"><span className="pa-play"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 3l12 7-12 7Z" fill="currentColor"/></svg></span>ПРО НАШ ПІДХІД</a>
   </div>
  </div>
  <div className="pa-directions" id="about-directions" aria-label="Напрями роботи PTS Cooperation">
   {directions.map((item,index)=><TransitionLink className="pa-glass-card" href={item.href} key={item.title} style={{'--pa-index':index} as React.CSSProperties}>
    <DirectionIcon kind={item.icon}/>
    <h2>{item.title}</h2><p>{item.description}</p>
    <span className="pa-card-arrow"><ArrowIcon/></span>
   </TransitionLink>)}
  </div>
 </section>
}
