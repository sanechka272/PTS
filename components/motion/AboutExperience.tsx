'use client'
import {useCallback,useEffect,useRef,useState} from 'react'
import dynamic from 'next/dynamic'
const AboutKingModel=dynamic(()=>import('./AboutKingModel'),{ssr:false})
import ArrowIcon from '@/components/ArrowIcon'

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
   <h1 id="pts-about-heading"><span><b>СТРАТЕГІЧНЕ<br/>МИСЛЕННЯ.</b></span><span className="pa-red"><b>СИСТЕМНІ РІШЕННЯ.</b></span></h1>
   <p className="pa-description">PTS Cooperation — незалежна digital-команда повного циклу. Ми об'єднуємо експертизу в маркетингу, веброзробці, дизайні та аналітиці, створюючи комплексні рішення для розвитку й масштабування бізнесу.</p>
   <div className="pa-actions" id="contact">
    <a className="pa-primary" href="https://t.me/pts_leadmanager" target="_blank" rel="noopener noreferrer">ОБГОВОРИТИ СПІВПРАЦЮ <ArrowIcon/></a>
   </div>
  </div>
 </section>
}
