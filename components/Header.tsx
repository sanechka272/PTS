'use client'
import {useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {TransitionLink} from './motion/PageTransition'
const nav=[['/','Головна'],['/cases','Кейси'],['/sites','Наші сайти'],['/about','Про нас']]
export default function Header(){
 const path=usePathname(),ref=useRef<HTMLElement>(null),[open,setOpen]=useState(false)
 useGSAP(()=>{if(path==='/sites'){ref.current?.classList.remove('scrolled');return}const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{const el=ref.current!;const move=gsap.quickTo(el,'yPercent',{duration:.32,ease:'power3.out'});ScrollTrigger.create({start:50,end:'max',onUpdate:s=>{el.classList.toggle('scrolled',s.scroll()>50);move(s.scroll()>100&&s.direction===1&&!el.contains(document.activeElement)&&el.dataset.open!=='true'?-100:0)},onLeaveBack:()=>{el.classList.remove('scrolled');move(0)}})});return()=>mm.revert()},{scope:ref,dependencies:[path],revertOnUpdate:true})
 return <header ref={ref} className={path==='/sites'?'header header-orbit':'header'} data-open={open}><TransitionLink className="logo" href="/" aria-label="PTS — головна" onClick={()=>setOpen(false)}>PTS</TransitionLink><button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Закрити':'Меню'}</button><nav id="navigation" data-open={open}>{nav.map(([href,label])=><TransitionLink key={href} href={href} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{label}</TransitionLink>)}</nav><TransitionLink className="contact-arrow" href="/about#contact" aria-label="Контакти">↗</TransitionLink></header>
}
