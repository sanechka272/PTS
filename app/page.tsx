import HomeHero from '@/components/motion/HomeHero'
import SplitHeading from '@/components/motion/SplitHeading'
import {TransitionLink} from '@/components/motion/PageTransition'
import Storytelling from '@/components/Storytelling'
import PortfolioDiptych from '@/components/PortfolioDiptych'
export default function Home(){return <>
<HomeHero>
 <p className="pts-hero-kicker"><span aria-hidden="true"/>PERFORMANCE MARKETING</p>
 <h1 className="pts-hero-heading"><span>СТРАТЕГІЯ,</span><span>ЩО ПРИНОСИТЬ</span><span className="pts-hero-red">РЕЗУЛЬТАТ<span className="pts-hero-period">.</span></span></h1>
 <p className="pts-hero-description">Запускаємо, масштабуємо та оптимізуємо digital-кампанії, що конвертують у реальний бізнес.</p>
 <div className="pts-hero-actions"><TransitionLink href="/about#contact" className="pts-hero-primary">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink><TransitionLink href="/cases" className="pts-hero-secondary"><i aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17"><path fill="currentColor" d="M6 3.5 16 10 6 16.5z"/></svg></i>ДИВИТИСЬ КЕЙСИ</TransitionLink></div>
 <div className="pts-hero-metrics" aria-label="Результати рекламних кампаній"><div><strong>3 789</strong><span>лідів · нерухомість<br/>Кіпр</span></div><div><strong>$12.8</strong><span>CPL<br/>нерухомість · Кіпр</span></div><div><strong>470+</strong><span>лідів / міс.<br/>котеджне містечко</span></div></div>
</HomeHero>
<section id="intro" className="intro torn"><SplitHeading>ВЕСЬ DIGITAL.<br/>ОДНА КОМАНДА<span className="dot">.</span></SplitHeading><p>Стратегія, креатив, реклама та аналітика, що приносять реальний результат.</p></section>
<PortfolioDiptych/>
<Storytelling/>
<section className="manifesto"><p className="eyebrow">03 / НАШ ПІДХІД</p><SplitHeading>НЕ ГРАЄМО<br/>НАВМАННЯ<span className="dot">.</span></SplitHeading><div><p>Починаємо з бізнес-цілей. Будуємо стратегію, тестуємо гіпотези та аналізуємо результат. Масштабуємо те, що працює.</p><TransitionLink href="/about" className="text-link">Більше про PTS ↗</TransitionLink></div></section>
</>}
