'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {TransitionLink} from './motion/PageTransition'
import SoundToggle from './SoundToggle'
const nav=[['/about','Про нас'],['/services','Послуги'],['/cases','Кейси'],['/sites','Наші сайти'],['/products','Наші продукти'],['/team','Команда'],['/about#contact','Контакти']]
const menuNav=[['/','Головна'],...nav]
export default function Header(){
 const path=usePathname(),[open,setOpen]=useState(false)
 const root=useRef<HTMLElement>(null),toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{setOpen(false)},[path])
 useEffect(()=>{
  if(!open)return
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false)}
  window.addEventListener('keydown',close);window.addEventListener('pointerdown',outside)
  return()=>{window.removeEventListener('keydown',close);window.removeEventListener('pointerdown',outside)}
 },[open])
 const active=(href:string)=>href.includes('#')?false:href==='/'?path==='/':path===href||path.startsWith(href+'/')
 return <header ref={root} className="header pts-editorial-nav" data-open={open}>
  <TransitionLink className="pen-brand" href="/" aria-label="PTS Cooperation — Performance Traffic Solutions, головна" onClick={()=>setOpen(false)}>
   <span className="pen-logo"><img src="/brand/mark-black.svg" width={338} height={221} alt=""/></span>
   <span className="pen-wordmark"><span><strong>PTS</strong> Cooperation</span><small>PERFORMANCE TRAFFIC SOLUTIONS</small></span>
  </TransitionLink>
  <nav className="pen-desktop" aria-label="Основна навігація">
   {nav.map(([href,label])=><TransitionLink key={href} href={href} aria-current={active(href)?'page':undefined} onClick={()=>setOpen(false)}>{label}</TransitionLink>)}
  </nav>
  <div className="pts-sound-slot"><SoundToggle/></div>
  <TransitionLink className="pen-contact" href="/about#contact" onClick={()=>setOpen(false)}>ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
  <button ref={toggle} type="button" className="pen-toggle" aria-label={open?'Закрити меню':'Відкрити меню'} aria-expanded={open} aria-controls="pen-menu" onClick={()=>setOpen(v=>!v)}><span aria-hidden="true"><i/><i/><i/></span></button>
  <nav id="pen-menu" className="pen-menu" aria-label="Додаткова навігація" hidden={!open}>
   <div className="pen-menu-art" aria-hidden="true"><img src="/brand/mark-white.svg" alt=""/><div className="pen-menu-king"/><span>YOUR NEXT MOVE<span>.</span></span></div>
   <div className="pen-menu-links"><div className="pen-menu-caption"><span>PTS / NAVIGATION</span><span>01 — {String(menuNav.length).padStart(2,'0')}</span></div>
   {menuNav.map(([href,label],i)=><TransitionLink key={href} href={href} aria-current={active(href)?'page':undefined} style={{'--pen-order':i} as React.CSSProperties} onClick={()=>setOpen(false)}><small>0{i+1}</small><strong>{label}</strong><span aria-hidden="true"><ArrowIcon/></span></TransitionLink>)}
   <TransitionLink href="/about#contact" className="pen-menu-cta" onClick={()=>setOpen(false)}>ПОЧАТИ СПІВПРАЦЮ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink></div>
  </nav>
 </header>
}
