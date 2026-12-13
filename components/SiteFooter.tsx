'use client'
import CoinDot from '@/components/CoinDot'
import ArrowIcon from '@/components/ArrowIcon'
import {useRef} from 'react'
import {usePathname} from 'next/navigation'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'
export default function SiteFooter(){
 const path=usePathname()
 const compact=path==='/cases'||path.startsWith('/cases/')||path==='/services'||path==='/team'||path==='/products'
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el||compact)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const tl=gsap.timeline({defaults:{ease:'power3.out'},scrollTrigger:{trigger:el,start:'top 94%',once:true}})
   tl.from('.nf-arrow-art i',{xPercent:-32,opacity:0,duration:1.05,stagger:.12},0)
    .from('.nf-title .eyebrow',{opacity:0,y:9,duration:.45},.03)
    .from('.nf-line-inner',{yPercent:108,duration:.78,stagger:.12},.1)
    .from('.nf-middle > p',{y:16,opacity:0,duration:.58},.25)
    .from('.nf-metrics > span',{y:12,scale:.92,opacity:0,duration:.45,stagger:.12},.4)
    .from('.nf-cta',{x:-18,opacity:0,duration:.65},.44)
    .from('.nf-cta span',{x:-8,y:8,duration:.55},.58)
    .from('small',{y:6,opacity:0,duration:.4},.6)
  })
  return()=>mm.revert()
 },{scope:root,dependencies:[compact],revertOnUpdate:true})
 if(path==='/cases')return null
 if(compact)return <footer className="pts-reference-footer"><TransitionLink href="/" aria-label="PTS Cooperation — головна"><img className="pts-footer-brand" src="/brand/lockup-white.svg" alt="PTS Cooperation"/></TransitionLink><nav aria-label="Навігація в підвалі"><TransitionLink href="/services">Послуги</TransitionLink><TransitionLink href="/cases">Кейси</TransitionLink><TransitionLink href="/sites">Наші сайти</TransitionLink><TransitionLink href="/products">Наші продукти</TransitionLink><TransitionLink href="/team">Команда</TransitionLink><TransitionLink href="/about#contact">Контакти</TransitionLink></nav><small>© 2026 PTS Cooperation. All rights reserved.</small></footer>
 return <footer ref={root} className="footer next-footer">
 <div className="nf-arrow-art" aria-hidden="true"><i/><i/></div>
 <div className="nf-title"><p className="eyebrow"><img className="pts-footer-brand" src="/brand/lockup-black.svg" alt="PTS Cooperation"/></p><h2><span className="nf-line"><span className="nf-line-inner">ПАРТНЕРСТВО,</span></span><span className="nf-line"><span className="nf-line-inner">ЩО СТВОРЮЄ ПЕРЕВАГУ<CoinDot/></span></span></h2></div>
 <div className="nf-middle"><p>Об'єднуємо стратегічне бачення, маркетингову експертизу та технології для довгострокового зростання вашого бізнесу.</p><div className="nf-metrics"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M2 20v-3a7 7 0 0 1 14 0v3H2m15-15a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 4v3"/></svg>Стратегія</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 20h18M4 17V9h4v8m3 0V5h4v12m3 0V2h3v15"/></svg>Технології</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 21 18-18M8 3h13v13"/></svg>Масштабування</span></div></div>
 <TransitionLink href="/about#contact" className="nf-cta">ПОЧАТИ СПІВПРАЦЮ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
 <small>© 2026 PTS Cooperation. All rights reserved.</small>
 </footer>}
