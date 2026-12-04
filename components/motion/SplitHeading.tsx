'use client'
import { useRef, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
export default function SplitHeading({ children, className='', as='h2' }: { children: ReactNode; className?: string; as?: 'h1'|'h2'|'h3' }) {
  const ref = useRef<HTMLDivElement>(null)
  const Tag = as
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = ref.current?.querySelector('.split-heading')
      if (!heading) return
      const split = SplitText.create(heading, { type: 'lines', mask: 'lines', autoSplit: true, onSplit(self) {
        return gsap.fromTo(self.lines, { yPercent: 110 }, { yPercent: 0, stagger: .08, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
      } })
      return () => split.revert()
    })
    return () => mm.revert()
  }, { scope: ref })
  return <div ref={ref} className={className}><Tag className="split-heading">{children}</Tag></div>
}
