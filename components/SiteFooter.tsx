import {TransitionLink} from '@/components/motion/PageTransition'
export default function SiteFooter(){return <footer className="footer next-footer">
 <div className="nf-title"><p className="eyebrow">PTS COOPERATION</p><h2>ЗРОБИМО<br/><span>НАСТУПНИЙ ХІД</span><b>.</b></h2></div>
 <div className="nf-middle"><p>Перетворюємо ідеї на стабільний<br className="nm-desktop-break"/> результат у цифрах.</p><div className="nf-metrics"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M2 20v-3a7 7 0 0 1 14 0v3H2m15-15a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 4v3"/></svg>Ліди</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 20h18M4 17V9h4v8m3 0V5h4v12m3 0V2h3v15"/></svg>Продажі</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 21 18-18M8 3h13v13"/></svg>Масштаб</span></div></div>
 <TransitionLink href="/about#contact" className="nf-cta">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink>
 <small>© PTS Cooperation · <a href="/credits" className="credits-link">Джерела ілюстрацій</a></small>
 </footer>}
