'use client'
import {usePathname} from 'next/navigation'
import type {ReactNode} from 'react'
import SiteFooter from '@/components/SiteFooter'
import Header from '@/components/Header'
import SmoothScroll from '@/components/motion/SmoothScroll'
import PageTransition from '@/components/motion/PageTransition'
import OpeningIntro from '@/components/motion/OpeningIntro'
export default function PublicShell({children}:{children:ReactNode}){
 const path=usePathname()
 if(path==='/admin'||path.startsWith('/admin/'))return <>{children}</>
 return <><OpeningIntro/><SmoothScroll/><PageTransition><Header/><main>{children}</main><SiteFooter/></PageTransition></>
}
