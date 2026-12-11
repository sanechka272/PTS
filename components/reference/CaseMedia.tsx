'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useRef,useState,type ReactNode} from 'react'
import type {CaseImage} from '@/lib/case-editorial'

function ImageDialog({item,onClose}:{item:CaseImage;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 return <dialog ref={node=>{dialog.current=node;if(node&&!node.open)node.showModal()}} className="pr-image-dialog" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
  <div className="pr-dialog-inner"><button type="button" className="pr-dialog-close" aria-label="Закрити перегляд" onClick={()=>dialog.current?.close()}>×</button><img src={item.src} alt={item.alt}/><p>{item.alt}</p></div>
 </dialog>
}
export function CaseHeroMedia({images,url}:{images:CaseImage[];url?:string}){
 const [index,setIndex]=useState(0),[open,setOpen]=useState(false)
 const current=images[index]||images[0]
 return <div className="pr-detail-visual pr-hero-carousel" data-screen={!!current.screen}>
  <div key={current.src} className="pr-hero-slide"><img src={current.src} alt={current.alt} fetchPriority={index===0?'high':'auto'} decoding="async"/></div>
  {current.illustration&&<a className="pr-art-label" href="/art-attributions.txt" target="_blank" rel="noopener" aria-label="Ілюстрація — авторство та ліцензії">Ілюстрація</a>}
  {images.length>1&&<div className="pr-hero-tabs" role="group" aria-label="Зображення проєкту">{images.map((item,i)=><button type="button" aria-label={item.alt} aria-pressed={index===i} key={item.src} onClick={()=>setIndex(i)}>{String(i+1).padStart(2,'0')}</button>)}</div>}
  <div className="pr-hero-media-actions">{url&&<a className="pr-hero-project-link" href={url} target="_blank" rel="noopener noreferrer"><span aria-hidden="true"><ArrowIcon/></span><span>Відкрити<br/>сайт проєкту</span></a>}<button type="button" onClick={()=>setOpen(true)} aria-label="Збільшити зображення">⤢</button></div>
  {open&&<ImageDialog item={current} onClose={()=>setOpen(false)}/>}
 </div>
}
export function CaseGallery({images,children}:{images:CaseImage[];children?:ReactNode}){
 const track=useRef<HTMLDivElement>(null)
 const [active,setActive]=useState<CaseImage|null>(null)
 const move=(direction:number)=>{const el=track.current;if(!el)return;const child=el.firstElementChild as HTMLElement|null;if(!child)return;const distance=child.getBoundingClientRect().width+12;const max=el.scrollWidth-el.clientWidth;const next=el.scrollLeft+direction*distance;el.scrollTo({left:next>max+5?0:next< -5?max:Math.min(max,Math.max(0,next)),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <section className="pr-editorial-gallery" data-case-reveal>
  <div className="pr-gallery-copy"><h2>Реалізовані<br/>рішення</h2><p>Екрани та візуальні матеріали проєкту.</p>{children}</div>
  <div className="pr-gallery-slider"><button className="pr-gallery-arrow pr-gallery-prev" type="button" aria-label="Попередні матеріали" onClick={()=>move(-1)}>‹</button><div ref={track} className="pr-gallery-track" aria-label="Галерея проєкту" tabIndex={0}>{images.map(item=><button type="button" key={item.src} onClick={()=>setActive(item)} aria-label={'Збільшити: '+item.alt}><img loading="lazy" src={item.src} alt={item.alt}/><span aria-hidden="true"><ArrowIcon/></span></button>)}</div><button className="pr-gallery-arrow pr-gallery-next" type="button" aria-label="Наступні матеріали" onClick={()=>move(1)}>›</button></div>
  {active&&<ImageDialog item={active} onClose={()=>setActive(null)}/>}
 </section>
}
