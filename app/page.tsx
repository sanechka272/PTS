import {staticMetadata,staticSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import ArrowIcon from '@/components/ArrowIcon'
import HeroMetrics from '@/components/motion/HeroMetrics'
import HomeHero from '@/components/motion/HomeHero'
import OpeningHeadlineCarousel from '@/components/motion/OpeningHeadlineCarousel'
import {TransitionLink} from '@/components/motion/PageTransition'
import Storytelling from '@/components/Storytelling'
import PortfolioDiptych from '@/components/PortfolioDiptych'
import NextMove from '@/components/motion/NextMove'

export const metadata=staticMetadata('/')
export default function Home(){return <><JsonLd data={staticSchema('/')}/>
<HomeHero>
 <p className="pts-hero-kicker"><span aria-hidden="true"/>PERFORMANCE-МАРКЕТИНГОВА КОМАНДА / PTS COOPERATION</p>
 <h1 className="pts-hero-heading"><span>ПЕРЕТВОРЮЄМО</span><span>КОМПАНІЇ</span><span className="pts-hero-red">НА ЛІДЕРІВ РИНКУ</span></h1>
 <p className="pts-hero-description">Об'єднуємо маркетинг, дизайн, розробку та аналітику в єдину екосистему зростання бізнесу. Від створення digital-продуктів до системного залучення клієнтів і масштабування продажів.</p>
 <div className="pts-hero-actions"><TransitionLink href="/about#contact" className="pts-hero-primary">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink></div>
 <HeroMetrics/>
</HomeHero>
<section id="intro" className="pts-home-opening" aria-labelledby="pts-opening-title">
 <div className="pts-opening-top"><p><i/> PTS / DIGITAL PARTNER</p><span>01 — 04 / SELECT YOUR NEXT MOVE</span></div>
 <div className="pts-opening-statement">
  <div className="pts-opening-title" id="pts-opening-title"><OpeningHeadlineCarousel/></div>
  <div className="pts-opening-side"><span aria-hidden="true" className="pts-opening-notation">01<span>.</span></span><p>Стратегія, дизайн, розробка, performance-маркетинг та аналітика. Повний цикл digital-рішень під управлінням однієї команди.</p></div>
 </div>
 <nav className="pts-opening-index" aria-label="Розділи головної сторінки">
  <a href="#home-cases"><span>01 / РЕЗУЛЬТАТ</span><strong>Кейси</strong><b aria-hidden="true"><ArrowIcon down/></b></a>
  <a href="#home-sites"><span>02 / ПРОДУКТ</span><strong>Наші сайти</strong><b aria-hidden="true"><ArrowIcon down/></b></a>
  <a href="#home-approach"><span>03 / СТРАТЕГІЯ</span><strong>Наш підхід</strong><b aria-hidden="true"><ArrowIcon down/></b></a>
  <TransitionLink href="/about"><span>04 / КОМАНДА</span><strong>Про PTS</strong><b aria-hidden="true"><ArrowIcon/></b></TransitionLink>
 </nav>
</section>
<PortfolioDiptych/>
<Storytelling/>
<NextMove/>
</>}
