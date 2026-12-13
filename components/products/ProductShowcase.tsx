import type {OwnedProduct} from '@/lib/owned-products'
import ArrowIcon from '@/components/ArrowIcon'

export default function ProductShowcase({product}:{product:OwnedProduct}){
 return <article id={product.slug} className={'pp-product pp-product-'+product.theme} aria-labelledby={'pp-name-'+product.slug}>
  <div className="pp-card-glint" aria-hidden="true"/>
  <div className="pp-product-copy">
   <h2 id={'pp-name-'+product.slug} className={product.invertedLogo?'pp-logo-adaptive':undefined}><img className="pp-product-logo" src={product.logo} width={product.logoWidth} height={product.logoHeight} alt={product.name} decoding="async"/>{product.invertedLogo&&<img className="pp-product-logo pp-logo-inverted" src={product.invertedLogo} width={product.logoWidth} height={product.logoHeight} alt={product.name} decoding="async"/>}</h2>
   <p>{product.description}</p>
   <ul className="pp-tags" aria-label="Технології та можливості">{product.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
   <a className="pp-product-link" href={product.url} target="_blank" rel="noopener noreferrer" aria-label={'Відкрити '+product.name+' у новій вкладці'}>{new URL(product.url).hostname} <ArrowIcon/></a>
  </div>
  <a className="pp-product-corner" href={product.url} target="_blank" rel="noopener noreferrer" aria-label={'Перейти на '+product.name}><ArrowIcon/></a>
  <figure className="pp-devices">
   <a className="pp-device-link" href={product.url} target="_blank" rel="noopener noreferrer" aria-label={'Переглянути платформу '+product.name}>
    <div className="pp-laptop">
     <div className="pp-laptop-screen"><img src={product.desktop} alt={product.previewLabel+' — desktop'} decoding="async" fetchPriority="high"/></div>
     <div className="pp-laptop-base" aria-hidden="true"/>
    </div>
    <div className="pp-phone"><div className="pp-phone-screen"><img src={product.mobile} alt={product.previewLabel+' — mobile'} decoding="async"/></div><span className="pp-phone-camera" aria-hidden="true"/></div>
   </a>
   <figcaption>{product.previewLabel}</figcaption>
  </figure>
 </article>
}
