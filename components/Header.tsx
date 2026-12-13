'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {TransitionLink} from './motion/PageTransition'
import SoundToggle from './SoundToggle'
import InversionToggle from './InversionToggle'
const nav=[['/about','Про нас'],['/services','Послуги'],['/cases','Кейси'],['/sites','Наші сайти'],['/products','Наші продукти'],['/team','Команда'],['/about#contact','Контакти']]
const menuNav=[['/','Головна'],...nav]
export default function Header(){
 const path=usePathname(),[open,setOpen]=useState(false)
 const [contactActive,setContactActive]=useState(false)
 const root=useRef<HTMLElement>(null),toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{setOpen(false)},[path])
 useEffect(()=>{
  if(path!=='/about'){setContactActive(false);return}
  let frame=0
  const update=()=>{
   frame=0
   const contact=document.getElementById('contact')
   if(!contact){setContactActive(false);return}
   const rect=contact.getBoundingClientRect()
   const headerBottom=root.current?.getBoundingClientRect().bottom||0
   // Scroll spy also works at the bottom of the document, where the
   // browser may not be able to align the section with the top.
   const visible=rect.top<Math.max(headerBottom+24,window.innerHeight*.45)&&rect.bottom>headerBottom
   setContactActive(visible)
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  schedule()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  window.addEventListener('hashchange',schedule)
  window.addEventListener('pageshow',schedule)
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null
  const target=document.getElementById('contact')
  if(target)observer?.observe(target)
  const main=document.querySelector('main')
  if(main)observer?.observe(main)
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('hashchange',schedule);window.removeEventListener('pageshow',schedule)}
 },[path])
 useEffect(()=>{
  if(!open)return
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false)}
  window.addEventListener('keydown',close);window.addEventListener('pointerdown',outside)
  return()=>{window.removeEventListener('keydown',close);window.removeEventListener('pointerdown',outside)}
 },[open])
 const active=(href:string)=>href==='/about#contact'?path==='/about'&&contactActive:href==='/about'&&contactActive&&path==='/about'?false:href==='/'?path==='/':path===href||path.startsWith(href+'/')
 const current=(href:string)=>active(href)?href.includes('#')?'location' as const:'page' as const:undefined
 return <header ref={root} className="header pts-editorial-nav" data-open={open}>
  <TransitionLink className="pen-brand" href="/" aria-label="PTS Cooperation — Performance Traffic Solutions, головна" onClick={()=>setOpen(false)}>
   <span className="pen-logo"><img src="/brand/mark-black.svg" width={338} height={221} alt=""/></span>
   <span className="pen-wordmark"><span><strong>PTS</strong> Cooperation</span><small>PERFORMANCE TRAFFIC SOLUTIONS</small></span>
  </TransitionLink>
  <nav className="pen-desktop" aria-label="Основна навігація">
   {nav.map(([href,label])=><TransitionLink key={href} href={href} aria-current={current(href)} onClick={()=>setOpen(false)}>{label}</TransitionLink>)}
  </nav>
  <div className="pts-sound-slot pts-nav-controls"><SoundToggle/><InversionToggle/></div>
  <TransitionLink className="pen-contact" href="/about#contact" onClick={()=>setOpen(false)}>ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
  <button ref={toggle} type="button" className="pen-toggle" aria-label={open?'Закрити меню':'Відкрити меню'} aria-expanded={open} aria-controls="pen-menu" onClick={()=>setOpen(v=>!v)}><span aria-hidden="true"><i/><i/><i/></span></button>
  <nav id="pen-menu" className="pen-menu" aria-label="Додаткова навігація" hidden={!open}>
   <div className="pen-menu-art" aria-hidden="true"><img src="/brand/mark-white.svg" alt=""/><div className="pen-menu-king"/><span>YOUR NEXT MOVE<span>.</span></span></div>
   <div className="pen-menu-links"><div className="pen-menu-caption"><span>PTS / NAVIGATION</span><span>01 — {String(menuNav.length).padStart(2,'0')}</span></div>
   {menuNav.map(([href,label],i)=><TransitionLink key={href} href={href} aria-current={current(href)} style={{'--pen-order':i} as React.CSSProperties} onClick={()=>setOpen(false)}><small>0{i+1}</small><strong>{label}</strong><span aria-hidden="true"><ArrowIcon/></span></TransitionLink>)}
   <TransitionLink href="/about#contact" className="pen-menu-cta" onClick={()=>setOpen(false)}>ПОЧАТИ СПІВПРАЦЮ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink></div>
  </nav>
 </header>
}
