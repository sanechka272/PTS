import type {Metadata} from 'next'
import './globals.css'
import './next-move.css'
import './editorial-nav.css'
import './motion-upgrade.css'
import './checkmate-intro.css'
import SiteFooter from '@/components/SiteFooter'
import Header from '@/components/Header'
import SmoothScroll from '@/components/motion/SmoothScroll'
import PageTransition from '@/components/motion/PageTransition'
import OpeningIntro from '@/components/motion/OpeningIntro'
export const metadata:Metadata={title:{default:'PTS Cooperation — Performance Marketing',template:'%s | PTS Cooperation'},description:'Стратегія, креатив, реклама та аналітика. Весь digital — одна команда.'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="uk" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: "(()=>{try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;let seen=false;try{seen=sessionStorage.getItem('pts-intro-checkmate-v1')==='1'}catch{}if(seen)return;document.documentElement.setAttribute('data-pts-intro','pending');setTimeout(()=>document.documentElement.removeAttribute('data-pts-intro'),6500)}catch{}})()"}}/></head><body><OpeningIntro/><noscript><style>{'.js-hide{opacity:1!important;transform:none!important}'}</style></noscript><SmoothScroll/><PageTransition><Header/><main>{children}</main><SiteFooter/></PageTransition></body></html>
}
