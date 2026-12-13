import type {Metadata} from 'next'
import './globals.css'
import './next-move.css'
import './editorial-nav.css'
import './motion-upgrade.css'
import './checkmate-intro.css'
import './brand-identity.css'
import './responsive.css'
import './inversion.css'
import SiteFooter from '@/components/SiteFooter'
import Header from '@/components/Header'
import SmoothScroll from '@/components/motion/SmoothScroll'
import PageTransition from '@/components/motion/PageTransition'
import OpeningIntro from '@/components/motion/OpeningIntro'
export const metadata:Metadata={title:{default:'PTS Cooperation — Performance Marketing',template:'%s | PTS Cooperation'},icons:{icon:'/brand/mark-black.svg'},description:'PTS Cooperation — performance-маркетингова команда. Стратегія, креатив, реклама та аналітика.'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="uk" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"(()=>{try{if(localStorage.getItem('pts-inversion-v1')==='on')document.documentElement.setAttribute('data-pts-inverted','true')}catch{}})()"}}/><script dangerouslySetInnerHTML={{__html: "(()=>{try{if(window.location.hash==='#contact'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;let seen=false;try{seen=sessionStorage.getItem('pts-intro-spiral-v4')==='1'}catch{}if(seen)return;document.documentElement.setAttribute('data-pts-intro','pending');setTimeout(()=>document.documentElement.removeAttribute('data-pts-intro'),2600)}catch{}})()"}}/></head><body><OpeningIntro/><noscript><style>{'.js-hide{opacity:1!important;transform:none!important}'}</style></noscript><SmoothScroll/><PageTransition><Header/><main>{children}</main><SiteFooter/></PageTransition></body></html>
}
