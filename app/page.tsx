import HomeHero from '@/components/motion/HomeHero'
import SplitHeading from '@/components/motion/SplitHeading'
import {TransitionLink} from '@/components/motion/PageTransition'
import Storytelling from '@/components/Storytelling'
import PortfolioDiptych from '@/components/PortfolioDiptych'
import NextMove from '@/components/motion/NextMove'

export default function Home(){return <>
<HomeHero>
 <p className="pts-hero-kicker"><span aria-hidden="true"/>PERFORMANCE-МАРКЕТИНГОВА КОМАНДА / PTS COOPERATION</p>
 <h1 className="pts-hero-heading"><span>СТРАТЕГІЯ,</span><span>ЩО ПРИНОСИТЬ</span><span className="pts-hero-red">РЕЗУЛЬТАТ<span className="pts-hero-period">.</span></span></h1>
 <p className="pts-hero-description">Запускаємо, масштабуємо та оптимізуємо digital-кампанії, що конвертують у реальний бізнес.</p>
 <div className="pts-hero-actions"><TransitionLink href="/about#contact" className="pts-hero-primary">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink><TransitionLink href="/cases" className="pts-hero-secondary"><i aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17"><path fill="currentColor" d="M6 3.5 16 10 6 16.5z"/></svg></i>ДИВИТИСЬ КЕЙСИ</TransitionLink></div>
 <div className="pts-hero-metrics" aria-label="Результати рекламних кампаній"><div><strong>3 789</strong><span>лідів · нерухомість<br/>Кіпр</span></div><div><strong>$12.8</strong><span>CPL<br/>нерухомість · Кіпр</span></div><div><strong>470+</strong><span>лідів / міс.<br/>котеджне містечко</span></div></div>
</HomeHero>
<section id="intro" className="pts-home-opening" aria-labelledby="pts-opening-title">
 <div className="pts-opening-top"><p><i/> PTS / DIGITAL PARTNER</p><span>01 — 04 / SELECT YOUR NEXT MOVE</span></div>
 <div className="pts-opening-statement">
  <div className="pts-opening-title" id="pts-opening-title"><SplitHeading>ВЕСЬ DIGITAL.<br/>ОДНА КОМАНДА<span className="dot">.</span></SplitHeading></div>
  <div className="pts-opening-side"><span aria-hidden="true" className="pts-opening-notation">01<span>.</span></span><p>Стратегія, креатив, реклама та аналітика. Об'єднуємо їх в одну систему з вимірним результатом.</p></div>
 </div>
 <nav className="pts-opening-index" aria-label="Розділи головної сторінки">
  <a href="#home-cases"><span>01 / РЕЗУЛЬТАТ</span><strong>Кейси</strong><b aria-hidden="true">↘</b></a>
  <a href="#home-sites"><span>02 / ПРОДУКТ</span><strong>Наші сайти</strong><b aria-hidden="true">↘</b></a>
  <a href="#home-approach"><span>03 / СТРАТЕГІЯ</span><strong>Наш підхід</strong><b aria-hidden="true">↘</b></a>
  <TransitionLink href="/about"><span>04 / КОМАНДА</span><strong>Про PTS</strong><b aria-hidden="true">↗</b></TransitionLink>
 </nav>
</section>
<PortfolioDiptych/>
<Storytelling/>
<NextMove/>
</>}
