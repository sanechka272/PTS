import type {Metadata} from 'next'
import ProductShowcase from '@/components/products/ProductShowcase'
import ProductExpertise from '@/components/products/ProductExpertise'
import ArrowIcon from '@/components/ArrowIcon'
import {TransitionLink} from '@/components/motion/PageTransition'
import {ownedProducts,productsCanonical,productsDescription,productsSchema} from '@/lib/owned-products'
import '../pts-reference.css'
import './products.css'

export const metadata:Metadata={
 title:'Наші продукти — ECQUIZ та TOOLMERA',
 description:productsDescription,
 alternates:{canonical:productsCanonical},
 openGraph:{type:'website',locale:'uk_UA',siteName:'PTS Cooperation',title:'Власні digital-продукти PTS',description:productsDescription,url:productsCanonical,images:[{url:new URL('/art/pts-hero-cgi.webp',productsCanonical).href,alt:'PTS Cooperation — власні digital-продукти'}]},
 twitter:{card:'summary_large_image',title:'Власні digital-продукти PTS',description:productsDescription,images:[new URL('/art/pts-hero-cgi.webp',productsCanonical).href]},
}
export default function Products(){
 return <div className="pp-page">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(productsSchema).replace(/</g,'\\u003c')}}/>
  <section className="pp-exhibition" aria-labelledby="pp-heading">
   <div className="pp-scene" aria-hidden="true">
    <div className="pp-rock pp-rock-left"/><div className="pp-rock pp-rock-right"/><div className="pp-rock pp-rock-mid"/>
    <div className="pp-glass-orbit pp-orbit-back"/>
    <img className="pp-scene-king" src="/brand/king-isolated.webp" alt="" width={1024} height={1536} fetchPriority="high" decoding="async"/>
    <div className="pp-glass-orbit pp-orbit-front"><img src="/brand/mark-white.svg" alt="" width={338} height={221}/></div>
    <div className="pp-floor"/>
   </div>
   <header className="pp-intro">
    <p className="pp-kicker">НАШІ ПРОДУКТИ</p>
    <h1 id="pp-heading">Власні<br/>digital-продукти PTS<span>.</span></h1>
    <p className="pp-lead">Платформи, інструменти та рішення,<br className="pp-desktop-break"/> створені нашою командою.</p>
   </header>
   <div className="pp-product-grid">{ownedProducts.map(product=><ProductShowcase product={product} key={product.slug}/>)}</div>
  </section>
  <ProductExpertise/>
  <section className="pp-cta" aria-labelledby="pp-cta-title">
   <div className="pp-cta-art" aria-hidden="true"/>
   <h2 id="pp-cta-title">Розробимо ваш<br/>власний продукт<span>.</span></h2>
   <p>Від ідеї та архітектури<br/>до запуску й масштабування.</p>
   <TransitionLink className="pp-cta-link" href="/about#contact">Обговорити проєкт <ArrowIcon/></TransitionLink>
  </section>
 </div>
}
