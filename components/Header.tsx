'use client'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {TransitionLink} from './motion/PageTransition'
import SoundToggle from './SoundToggle'
const legacyNav=[['/','Головна'],['/cases','Кейси'],['/sites','Наші сайти'],['/about','Про нас']]
const legacyExtra=[['/#home-approach','Послуги'],['/about#contact','Контакти']]
export default function Header(){
 const path=usePathname(),[open,setOpen]=useState(false)
 const protectedRoute=path==='/sites'||path.startsWith('/sites/')
 const redesigned=path==='/cases'||path.startsWith('/cases/')||path==='/services'||path==='/team'
 const nav=protectedRoute?legacyNav:[['/about','Про нас'],['/services','Послуги'],['/cases','Кейси'],['/sites','Наші сайти'],['/team','Команда']]
 const extra=protectedRoute?legacyExtra:[['/','Головна'],['/about#contact','Контакти']]
 const root=useRef<HTMLElement>(null),toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{setOpen(false)},[path])
 useEffect(()=>{
  if(!open)return
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false)}
  window.addEventListener('keydown',close);window.addEventListener('pointerdown',outside)
  return()=>{window.removeEventListener('keydown',close);window.removeEventListener('pointerdown',outside)}
 },[open])
 const active=(href:string)=>href==='/'?path==='/':path===href||path.startsWith(href+'/')
 return <header ref={root} className={`header pts-editorial-nav${redesigned?" pts-reference-nav":""}`} data-open={open}>
  <TransitionLink className="pen-brand" href="/" aria-label="PTS Cooperation — performance-маркетингова команда, головна" onClick={()=>setOpen(false)}>
   <span className="pen-logo"><img src="/brand/mark-black.svg" width={338} height={221} alt=""/></span>
   <span className="pen-wordmark"><span><strong>PTS</strong> Cooperation</span><small>PERFORMANCE TRAFFIC SOLUTIONS</small></span>
  </TransitionLink>
  <nav className="pen-desktop" aria-label="Основна навігація">
   {nav.map(([href,label])=><TransitionLink key={href} href={href} aria-current={active(href)?'page':undefined} onClick={()=>setOpen(false)}>{label}</TransitionLink>)}
  </nav>
  <div className="pts-sound-slot"><SoundToggle/></div>
  <TransitionLink className="pen-contact" href="/about#contact" onClick={()=>setOpen(false)}>ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink>
  <button ref={toggle} type="button" className="pen-toggle" aria-label={open?'Закрити меню':'Відкрити меню'} aria-expanded={open} aria-controls="pen-menu" onClick={()=>setOpen(v=>!v)}><span aria-hidden="true"><i/><i/><i/></span></button>
  <nav id="pen-menu" className="pen-menu" aria-label="Додаткова навігація" hidden={!open}>
   <div className="pen-menu-caption"><span>PTS COOPERATION</span><span>NEXT MOVE / 01—06</span></div>
   {nav.concat(extra).map(([href,label],i)=><TransitionLink key={href} href={href} aria-current={active(href)?'page':undefined} onClick={()=>setOpen(false)}><small>0{i+1}</small><strong>{label}</strong><span aria-hidden="true">↗</span></TransitionLink>)}
   <TransitionLink href="/about#contact" className="pen-menu-cta" onClick={()=>setOpen(false)}>ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink>
  </nav>
 </header>
}
