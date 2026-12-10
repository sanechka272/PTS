import StudioMotion from '@/components/studio/StudioMotion'
import StudioKing from '@/components/studio/StudioKing'
import CaseShowcase from '@/components/studio/CaseShowcase'
import {StudioButton,StudioIndex,studioServices} from '@/components/studio/StudioContent'
import {TransitionLink} from '@/components/motion/PageTransition'
import './studio-redesign.css'
export default function Home(){return <StudioMotion>
 <section className="studio-hero" aria-labelledby="studio-home-title">
  <div className="studio-hero-art" aria-hidden="true"><img src="/art/pts-new-hero-art.webp" alt="" fetchPriority="high"/></div>
  <div className="studio-hero-board" aria-hidden="true"/>
  <div className="studio-hero-copy"><p className="studio-kicker">PERFORMANCE MARKETING / PTS COOPERATION</p><h1 id="studio-home-title">Весь digital<span>.</span><br/>Один напрямок<span>.</span></h1><p>Стратегія, трафік, сайти та аналітика, що приносять вимірюваний результат.</p><div className="studio-actions"><StudioButton href="/contacts" light>Обговорити проєкт</StudioButton><TransitionLink href="/cases">Наші кейси ↗</TransitionLink></div></div>
  <StudioKing/>
  <a className="studio-scroll" href="#home-approach">Гортайте вниз ↓</a>
 </section>
 <section id="home-approach" className="studio-services" data-studio-reveal><div className="studio-section-top"><h2>Що ми робимо<span>.</span></h2><TransitionLink href="/services">Усі послуги ↗</TransitionLink></div><div className="studio-service-track">{studioServices.map((s,i)=><TransitionLink key={s.href} href={s.href} className="studio-service"><span className="studio-kicker">0{i+1} / {s.tag}</span><img src={s.art} alt="" loading="lazy"/><h3>{s.title}</h3><p>{s.text}</p><b aria-hidden="true">↗</b></TransitionLink>)}</div></section>
 <CaseShowcase/>
 <section id="home-sites" className="studio-web-preview" data-studio-reveal><div className="studio-section-top"><h2>Наші сайти<span>.</span></h2><TransitionLink href="/sites">Відкрити портфоліо ↗</TransitionLink></div><TransitionLink href="/sites" className="studio-web-art"><img src="/portfolio/sites-portal-art.webp" alt="Композиція з реалізованих вебсайтів PTS" loading="lazy"/><div><span>Інтерактивне портфоліо</span><p>Переглядайте та тестуйте реалізовані сайти.</p><b>Перейти ↗</b></div></TransitionLink></section>
 <section className="studio-team-preview" data-studio-reveal><div><p className="studio-kicker">ЛЮДИ ЗА РЕЗУЛЬТАТОМ</p><h2>Одна команда<span>.</span></h2><p>Стратегія, реклама, дизайн, розробка та аналітика працюють разом.</p><StudioButton href="/team">Познайомитися з командою</StudioButton></div><div className="studio-team-art" aria-hidden="true"><img src="/art/king.svg" alt="" loading="lazy"/><img src="/art/pawn.svg" alt="" loading="lazy"/></div></section>
 <StudioIndex/>
 </StudioMotion>}
