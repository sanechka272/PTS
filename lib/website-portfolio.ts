import {projects} from './projects'

export type WebsitePortfolioProject={slug:string;name:string;description:string;url:string;preview:string|null;galleryHero:string|null;galleryDetail:string|null}
const additional=[
  {
    "slug": "domera",
    "name": "DOMERA",
    "url": "https://domera.shop",
    "hasCapture": false
  },
  {
    "slug": "constant-school",
    "name": "CONSTANT SCHOOL",
    "url": "https://constant.school/",
    "hasCapture": true
  },
  {
    "slug": "auto-krislych",
    "name": "AUTO KRISLYCH",
    "url": "https://auto-krislych.base44.app",
    "hasCapture": true
  },
  {
    "slug": "zlata-agro",
    "name": "ZLATA AGRO",
    "url": "https://zlataagro.com.ua",
    "hasCapture": true
  },
  {
    "slug": "holdyou",
    "name": "HOLDYOU",
    "url": "https://holdyou.net/",
    "hasCapture": true
  },
  {
    "slug": "f-47",
    "name": "F-47",
    "url": "https://ukr.f-47.io/",
    "hasCapture": true
  },
  {
    "slug": "chudozir",
    "name": "ЧУДОЗІР",
    "url": "https://chudozir.com.ua",
    "hasCapture": true
  },
  {
    "slug": "dental-spot",
    "name": "DENTAL SPOT",
    "url": "https://dental-spot.com.co",
    "hasCapture": true
  },
  {
    "slug": "feel-free-water",
    "name": "FEEL FREE WATER",
    "url": "https://feel-free-water.com",
    "hasCapture": true
  },
  {
    "slug": "gont-company",
    "name": "GONT COMPANY",
    "url": "https://gont-company.com",
    "hasCapture": true
  },
  {
    "slug": "happy-time",
    "name": "HAPPY TIME",
    "url": "https://happy-time.lviv.ua",
    "hasCapture": true
  },
  {
    "slug": "mineralna-vata",
    "name": "МІНЕРАЛЬНА ВАТА",
    "url": "https://mineralnavata.com.ua",
    "hasCapture": true
  },
  {
    "slug": "senina",
    "name": "SENINA",
    "url": "https://seksolog-senina.com",
    "hasCapture": true
  },
  {
    "slug": "volonterium",
    "name": "VOLONTERIUM",
    "url": "https://volonterium.com.ua",
    "hasCapture": true
  },
  {
    "slug": "zahidalexbur",
    "name": "ЗАХІДАЛЕКСБУР",
    "url": "https://zahidalexbur.com",
    "hasCapture": true
  },
  {
    "slug": "reset-academy",
    "name": "RESET ACADEMY",
    "url": "https://academy-reset.org",
    "hasCapture": true
  }
]

export const websitePortfolio:WebsitePortfolioProject[]=[
 ...projects.map(p=>({slug:p.slug,name:p.name,description:p.description,url:p.url,preview:'/portfolio/sites/'+p.slug+'.jpg',galleryHero:'/portfolio/gallery/'+p.slug+'-hero.jpg',galleryDetail:'/portfolio/gallery/'+p.slug+'-detail.jpg'})),
 ...additional.map(p=>({slug:p.slug,name:p.name,url:p.url,description:'Реалізований вебсайт.',preview:p.hasCapture?'/portfolio/sites/'+p.slug+'.webp':null,galleryHero:p.hasCapture?'/portfolio/gallery/'+p.slug+'-hero.jpg':null,galleryDetail:p.hasCapture?'/portfolio/gallery/'+p.slug+'-detail.jpg':null}))
]
