import type {Metadata} from 'next'
import './globals.css'
import 'lenis/dist/lenis.css'
import Header from '@/components/Header'
import SmoothScroll from '@/components/motion/SmoothScroll'
import PageTransition,{TransitionLink} from '@/components/motion/PageTransition'
import Cursor from '@/components/motion/Cursor'
export const metadata:Metadata={title:{default:'PTS Cooperation — Performance Marketing',template:'%s | PTS Cooperation'},description:'Стратегія, креатив, реклама та аналітика. Весь digital — одна команда.'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="uk"><body><noscript><style>{'.js-hide{opacity:1!important;transform:none!important}'}</style></noscript><SmoothScroll/><PageTransition><Header/><main>{children}</main><footer className="footer"><div><p className="eyebrow">PTS COOPERATION</p><h2>ЗРОБИМО<br/>НАСТУПНИЙ ХІД<span className="dot">.</span></h2></div><TransitionLink href="/about#contact" className="footer-cta">Обговорити проєкт ↗</TransitionLink><small>© PTS Cooperation · <a href="/credits" className="credits-link">Джерела ілюстрацій</a></small></footer></PageTransition><Cursor/></body></html>
}
