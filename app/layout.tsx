import type {Metadata} from 'next'
import './globals.css'
import 'lenis/dist/lenis.css'
import Header from '@/components/Header'
import SmoothScroll from '@/components/motion/SmoothScroll'
import PageTransition,{TransitionLink} from '@/components/motion/PageTransition'
import Cursor from '@/components/motion/Cursor'
import OpeningIntro from '@/components/motion/OpeningIntro'
export const metadata:Metadata={title:{default:'PTS Cooperation — Performance Marketing',template:'%s | PTS Cooperation'},description:'Стратегія, креатив, реклама та аналітика. Весь digital — одна команда.'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="uk" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: "(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('pts-intro-v1')){document.documentElement.setAttribute('data-pts-intro','pending');setTimeout(function(){document.documentElement.removeAttribute('data-pts-intro')},6500)}}catch(e){}})()"}}/></head><body><OpeningIntro/><noscript><style>{'.js-hide{opacity:1!important;transform:none!important}'}</style></noscript><SmoothScroll/><PageTransition><Header/><main>{children}</main><footer className="footer"><div><p className="eyebrow">PTS COOPERATION</p><h2>ЗРОБИМО<br/>НАСТУПНИЙ ХІД<span className="dot">.</span></h2></div><TransitionLink href="/about#contact" className="footer-cta">Обговорити проєкт ↗</TransitionLink><small>© PTS Cooperation · <a href="/credits" className="credits-link">Джерела ілюстрацій</a></small></footer></PageTransition><Cursor/></body></html>
}
