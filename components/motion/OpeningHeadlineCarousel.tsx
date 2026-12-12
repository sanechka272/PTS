'use client'
import {useState} from 'react'
import './opening-headline-carousel.css'

const headlines=[
 ['ВЕСЬ DIGITAL.','ЄДИНА СТРАТЕГІЯ'],
 ['ОДНА КОМАНДА.','ВЕСЬ ПОТЕНЦІАЛ DIGITAL'],
 ['ВІД ІДЕЇ.','ДО МАСШТАБУ'],
 ['БІЛЬШЕ НІЖ','МАРКЕТИНГ'],
 ['БУДУЄМО СИСТЕМИ.','МАСШТАБУЄМО БІЗНЕС'],
] as const

export default function OpeningHeadlineCarousel(){
 const [paused,setPaused]=useState(false)
 return <div className="pts-opening-carousel" data-paused={paused}>
  <h2 className="pts-opening-carousel-heading">
   <span className="pts-opening-carousel-sr">{headlines[0][0]} {headlines[0][1]}.</span>
   {headlines.map(([line1,line2],index)=><span className="pts-opening-slide" data-slide={index} key={line1} aria-hidden="true" style={{animationDelay:(index===0?0:(index-5)*4)+'s'}}>
    <span>{line1}</span><span>{line2}<span className="dot">.</span></span>
   </span>)}
  </h2>
  {<button type="button" className="pts-opening-carousel-toggle" aria-label={paused?'Відновити анімацію заголовків':'Призупинити анімацію заголовків'} title={paused?'Відновити анімацію':'Призупинити анімацію'} onClick={()=>setPaused(v=>!v)}>
   <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">{paused?<path d="M7 4.5 15 10 7 15.5Z" fill="currentColor"/>:<path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>}</svg>
  </button>}
 </div>
}
