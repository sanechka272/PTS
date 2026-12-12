'use client'
import CoinDot from '@/components/CoinDot'
import ArrowIcon from '@/components/ArrowIcon'
import {useEffect,useRef} from 'react'
import {TransitionLink} from '@/components/motion/PageTransition'

export default function NextMove(){
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
  const el=root.current
  if(!el)return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  const desktop=window.matchMedia('(min-width: 769px)')
  let visible=false,frame=0,initialized=false,current=0,target=0
  let previousScroll=window.scrollY
  // No from-tweens on visible copy, no ScrollTrigger refresh or replay.
  // The art alone has a bounded scroll offset, independent from the ambient effects.
  const apply=()=>el.style.setProperty('--nm-travel',current.toFixed(3)+'px')
  const tick=()=>{
   frame=0
   if(!visible||media.matches||!desktop.matches)return
   current+=(target-current)*.12
   if(Math.abs(target-current)<.025)current=target
   apply()
   if(current!==target)frame=requestAnimationFrame(tick)
  }
  const cancel=()=>{if(frame)cancelAnimationFrame(frame);frame=0}
  const update=(snap=false)=>{
   if(!visible||media.matches||!desktop.matches)return
   const rect=el.getBoundingClientRect()
   const progress=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/Math.max(1,window.innerHeight+rect.height)))
   target=5-progress*10
   if(snap||!initialized){current=target;initialized=true;apply();return}
   if(!frame&&Math.abs(target-current)>.025)frame=requestAnimationFrame(tick)
  }
  const scroll=()=>{
   if(window.scrollY===previousScroll)return
   previousScroll=window.scrollY
   update()
  }
  const setVisible=(value:boolean)=>{
   if(visible===value)return
   visible=value
   el.dataset.motionActive=value&&!media.matches?'true':'false'
   if(value){previousScroll=window.scrollY;update(true)}else cancel()
  }
  const observer=new IntersectionObserver(entries=>setVisible(entries.some(entry=>entry.isIntersecting)),{threshold:0})
  const rect=el.getBoundingClientRect()
  setVisible(rect.bottom>0&&rect.top<window.innerHeight)
  observer.observe(el)
  const preference=()=>{
   cancel()
   el.dataset.motionActive=visible&&!media.matches?'true':'false'
   if(media.matches||!desktop.matches){current=target=0;initialized=false;apply()}
   else update(true)
  }
  window.addEventListener('scroll',scroll,{passive:true})
  media.addEventListener('change',preference)
  desktop.addEventListener('change',preference)
  return()=>{
   cancel();observer.disconnect()
   window.removeEventListener('scroll',scroll)
   media.removeEventListener('change',preference)
   desktop.removeEventListener('change',preference)
   delete el.dataset.motionActive
   el.style.removeProperty('--nm-travel')
  }
 },[])
 return <section ref={root} className="next-move" aria-labelledby="next-move-title">
  <div className="nm-art" aria-hidden="true"><img className="nm-bg-layer" src="/art/next-move-bg.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/><img className="nm-king-layer" src="/art/next-move-king.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/><img className="nm-cloth-layer" src="/art/next-move-cloth.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/></div>
  <div className="nm-top"><span>PTS COOPERATION / NEXT MOVE <i/></span><span className="nm-brand">PTS<span>.</span></span><span>СТРАТЕГІЯ — ДІЯ — РЕЗУЛЬТАТ</span></div>
  <div className="nm-copy"><div className="nm-index">[ 01 ] <i/></div><h2 id="next-move-title"><span className="nm-line"><span className="nm-line-inner">ВАШ</span></span><span className="nm-line"><span className="nm-line-inner">ХІД<span className="nm-period"><CoinDot/></span></span></span></h2><p>Великі результати починаються зі стратегічних рішень. Обговорімо потенціал вашого бізнесу та визначимо наступний крок до зростання.</p><TransitionLink href="/about#contact" className="nm-cta">ЗРОБИТИ СВІЙ ХІД <span aria-hidden="true"><ArrowIcon/></span></TransitionLink></div>
  <div className="nm-visual"><svg className="nm-orbit" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="279" stroke="currentColor" strokeWidth="1" strokeDasharray="246 24 163 41 214 28 180 40 340 477"/><circle className="nm-orbit-spark" cx="300" cy="300" r="279" pathLength="1" stroke="#ff5a47" strokeWidth="2.5" strokeLinecap="round" strokeDasharray=".075 .925"/><path d="M300 10v20m-10-10h20M20 300h20m-10-10v20" stroke="currentColor"/></svg>
   <div className="nm-chip nm-strategy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true"><path d="M3 21v-8m5 8V9m5 12V3m5 18V12"/></svg>СТРАТЕГІЯ</div>
   <div className="nm-chip nm-action"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 3 14h8l-1 8L22 9h-9l2-7z"/></svg>ДІЯ</div>
   <div className="nm-chip nm-result"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 10a9 9 0 1 1-6-6m3 8a5 5 0 1 1-5-5m0 5L22 2m-5 0v5h5"/></svg>РЕЗУЛЬТАТ</div>
  </div>
 </section>
}
