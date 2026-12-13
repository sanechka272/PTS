import type {Metadata} from 'next'
import {siteUrl,organizationSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import './globals.css'
import './next-move.css'
import './editorial-nav.css'
import './motion-upgrade.css'
import './checkmate-intro.css'
import './brand-identity.css'
import './responsive.css'
import SiteFooter from '@/components/SiteFooter'
import Header from '@/components/Header'
import SmoothScroll from '@/components/motion/SmoothScroll'
import PageTransition from '@/components/motion/PageTransition'
import OpeningIntro from '@/components/motion/OpeningIntro'
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'PTS Cooperation — Performance Marketing',template:'%s | PTS Cooperation'},icons:{icon:'/brand/mark-black.svg'},description:'PTS Cooperation — performance-маркетингова команда. Стратегія, креатив, реклама та аналітика.'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="uk" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&amp;family=Inter:wght@400;500;600;700;900&amp;display=swap"/><script dangerouslySetInnerHTML={{__html: "(()=>{try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;let seen=false;try{seen=sessionStorage.getItem('pts-intro-spiral-v4')==='1'}catch{}if(seen)return;document.documentElement.setAttribute('data-pts-intro','pending');setTimeout(()=>document.documentElement.removeAttribute('data-pts-intro'),2600)}catch{}})()"}}/></head><body><JsonLd data={organizationSchema}/><OpeningIntro/><noscript><style>{'.js-hide{opacity:1!important;transform:none!important}'}</style></noscript><SmoothScroll/><PageTransition><Header/><main>{children}</main><SiteFooter/></PageTransition></body></html>
}
