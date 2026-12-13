/**
 * Own-product registry — add a verified entry and its original media here.
 * Public captures, 2026-12-13. ECQUIZ is the official illustrative demo,
 * not an authenticated customer workspace. No fabricated statistics or stack.
 */
export type OwnedProduct={
 slug:string;name:string;url:string;description:string;tags:readonly string[];
 logo:string;invertedLogo?:string;logoWidth:number;logoHeight:number;
 desktop:string;mobile:string;previewLabel:string;
 theme:'light'|'dark';
}
export const ownedProducts:readonly OwnedProduct[]=[
 {
  slug:'ecquiz',name:'ECQUIZ',url:'https://ecquiz.com/',
  description:'Платформа для створення квізів і performance-воронок.',
  tags:['No-code','Сценарії','Аналітика'],
  logo:'/products/ecquiz-logo-dark.png',invertedLogo:'/products/ecquiz-logo-light.png',logoWidth:441,logoHeight:120,
  desktop:'/products/ecquiz-desktop.webp',mobile:'/products/ecquiz-mobile.webp',
  previewLabel:'Публічне демо конструктора ECQUIZ',theme:'light',
 },
 {
  slug:'toolmera',name:'TOOLMERA',url:'https://toolmera.com/',
  description:'Онлайн-інструменти для файлів, даних та SEO.',
  tags:['Next.js','Browser-first','SEO'],
  logo:'/products/toolmera-logo-light.png',invertedLogo:'/products/toolmera-logo-dark.png',logoWidth:498,logoHeight:84,
  desktop:'/products/toolmera-desktop.webp',mobile:'/products/toolmera-mobile.webp',
  previewLabel:'Публічний каталог інструментів TOOLMERA',theme:'dark',
 },
]
export const productsCanonical=new URL('/products',process.env.NEXT_PUBLIC_SITE_URL||'https://pts.oleksandr9german.workers.dev').href
export const productsDescription='Власні digital-продукти PTS Cooperation: квіз-платформа ECQUIZ та онлайн-інструменти TOOLMERA. Продуктовий дизайн, розробка та інженерна експертиза.'
export const productsSchema={
 '@context':'https://schema.org',
 '@graph':[
  {'@type':'Organization','@id':new URL('/#organization',productsCanonical).href,name:'PTS Cooperation',url:new URL('/',productsCanonical).href,logo:new URL('/art/pts-official-logo.png',productsCanonical).href},
  {'@type':'CollectionPage','@id':productsCanonical+'#webpage',url:productsCanonical,name:'Наші продукти PTS',description:productsDescription,inLanguage:'uk',mainEntity:{'@id':productsCanonical+'#products'}},
  {'@type':'ItemList','@id':productsCanonical+'#products',itemListElement:ownedProducts.map((p,i)=>({'@type':'ListItem',position:i+1,item:{'@id':productsCanonical+'#'+p.slug}}))},
  ...ownedProducts.map(p=>({'@type':'WebApplication','@id':productsCanonical+'#'+p.slug,name:p.name,url:p.url,description:p.description,operatingSystem:'Web',applicationCategory:'BusinessApplication',image:new URL(p.logo,productsCanonical).href,screenshot:new URL(p.desktop,productsCanonical).href,creator:{'@id':new URL('/#organization',productsCanonical).href},publisher:{'@id':new URL('/#organization',productsCanonical).href}})),
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Головна',item:new URL('/',productsCanonical).href},{'@type':'ListItem',position:2,name:'Наші продукти',item:productsCanonical}]},
 ],
}
