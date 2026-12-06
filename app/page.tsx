import HomeHero from '@/components/motion/HomeHero'
import SplitHeading from '@/components/motion/SplitHeading'
import {TransitionLink} from '@/components/motion/PageTransition'
import Storytelling from '@/components/Storytelling'
import PortfolioDiptych from '@/components/PortfolioDiptych'
export default function Home(){return <>
<HomeHero><p className="eyebrow">PERFORMANCE<br/>MARKETING<br/>АГЕНЦІЯ</p><h1><span className="hero-line"><span>МИСЛИМО <span className="dot">/</span></span></span><span className="hero-line"><span>НА ХІД</span></span><span className="hero-line"><span>ВПЕРЕД<span className="dot">.</span></span></span></h1><span className="hero-caption">01 / СТРАТЕГІЯ ПЕРЕМОГИ</span><a className="scroll-hint" href="#intro">СКРОЛЬ, ЩОБ ЗРОБИТИ ХІД <span>↓</span></a></HomeHero>
<section id="intro" className="intro torn"><SplitHeading>ВЕСЬ DIGITAL.<br/>ОДНА КОМАНДА<span className="dot">.</span></SplitHeading><p>Стратегія, креатив, реклама та аналітика, що приносять реальний результат.</p></section>
<PortfolioDiptych/>
<Storytelling/>
<section className="manifesto"><p className="eyebrow">03 / НАШ ПІДХІД</p><SplitHeading>НЕ ГРАЄМО<br/>НАВМАННЯ<span className="dot">.</span></SplitHeading><div><p>Починаємо з бізнес-цілей. Будуємо стратегію, тестуємо гіпотези та аналізуємо результат. Масштабуємо те, що працює.</p><TransitionLink href="/about" className="text-link">Більше про PTS ↗</TransitionLink></div></section>
</>}
