'use client'
import { useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
export default function SmoothScroll() {
  const scope = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: .1, autoRaf: false })
      const update = () => ScrollTrigger.update()
      const tick = (t: number) => lenis.raf(t * 1000)
      const reset = () => lenis.scrollTo(0, { immediate: true, force: true })
      lenis.on('scroll', update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      window.addEventListener('pts:scroll-reset', reset)
      return () => { window.removeEventListener('pts:scroll-reset', reset); gsap.ticker.remove(tick); lenis.off('scroll', update); lenis.destroy(); gsap.ticker.lagSmoothing(500, 33) }
    })
    let alive = true
    document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh() })
    return () => { alive = false; mm.revert() }
  }, { scope })
  return <div ref={scope} hidden />
}
