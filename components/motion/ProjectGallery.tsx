'use client'
import type {RefObject} from 'react'
import {galleryExtras} from '@/lib/gallery-extras'
import type {WebsitePortfolioProject} from '@/lib/website-portfolio'

export default function ProjectGallery({project,scrollRef}:{project:WebsitePortfolioProject;scrollRef:RefObject<HTMLDivElement|null>}){
 const images=[project.galleryHero,project.galleryDetail,...(galleryExtras[project.slug]??[])].filter((src):src is string=>Boolean(src))
 return <div ref={scrollRef} className="ref-project-gallery" data-lenis-prevent data-lenis-prevent-wheel data-lenis-prevent-touch tabIndex={0} aria-label={'Галерея сайту '+project.name}>
  <div className="ref-gallery-content">
   {images.length?images.map((src,i)=><figure key={src} className="ref-gallery-frame"><img src={src} alt={project.name+' — '+(i===0?'головна сторінка':'секція '+(i+1))} width={1600} height={1000} decoding="async" loading={i<2?'eager':'lazy'} fetchPriority={i===0?'high':'auto'}/></figure>):<div className="ref-portfolio-gallery-note">Прев’ю проєкту тимчасово недоступне. Перейдіть на сайт за посиланням нижче.</div>}
   <a className="ref-gallery-visit" href={project.url} target="_blank" rel="noreferrer">ВІДКРИТИ ВЕБСАЙТ ↗</a>
  </div>
 </div>
}
