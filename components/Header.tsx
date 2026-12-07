'use client'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {ScrollTrigger,useGSAP} from '@/lib/gsap'
import {TransitionLink} from './motion/PageTransition'
const nav=[['/','Головна'],['/cases','Кейси'],['/sites','Наші сайти'],['/about','Про нас']]
export default function Header(){
 const path=usePathname(),ref=useRef<HTMLElement>(null),[open,setOpen]=useState(false)
 const light=path==='/sites'
 useEffect(()=>{setOpen(false)},[path])
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open])
 useGSAP(()=>{
  const el=ref.current;if(!el)return
  const update=()=>el.classList.toggle('scrolled',window.scrollY>40)
  update()
  const t=ScrollTrigger.create({start:0,end:'max',onUpdate:update,onRefresh:update})
  return()=>{t.kill();el.classList.remove('scrolled')}
 },{scope:ref,dependencies:[path],revertOnUpdate:true})
 return <header ref={ref} className={'header pts-nav'+(light?' pts-nav-light':'')} data-open={open}>
  <TransitionLink className="pts-nav-brand" href="/" aria-label="PTS — головна" onClick={()=>setOpen(false)}><img src="/art/pts-official-logo.png" width={338} height={135} alt="PTS"/></TransitionLink>
  <button type="button" className="pts-nav-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(v=>!v)}><span>{open?'Закрити':'Меню'}</span><i aria-hidden="true"><b/><b/></i></button>
  <nav id="navigation" data-open={open} aria-label="Основна навігація">
   {nav.map(([href,label])=><TransitionLink key={href} href={href} aria-current={(href==='/'?path==='/':path===href||path.startsWith(href+'/'))?'page':undefined} onClick={()=>setOpen(false)}>{label}</TransitionLink>)}
   <TransitionLink className="pts-nav-mobile-contact" href="/about#contact" onClick={()=>setOpen(false)}>Обговорити проєкт <span aria-hidden="true">↗</span></TransitionLink>
  </nav>
  <TransitionLink className="pts-nav-contact" href="/about#contact" onClick={()=>setOpen(false)}>ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink>
 </header>
}
