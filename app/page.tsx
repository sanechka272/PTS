import FrameSequence from '@/components/motion/FrameSequence'
import SplitHeading from '@/components/motion/SplitHeading'
import Reveal from '@/components/motion/Reveal'
import ParallaxLayer from '@/components/motion/ParallaxLayer'
import {TransitionLink} from '@/components/motion/PageTransition'
export default function Home(){return <>
<FrameSequence frames={120} mobileFrames={60} path="/frames/hero-king/" poster="/frames/hero-king/0001.webp" end="+=250%" className="home-hero"><p className="eyebrow">PERFORMANCE<br/>MARKETING<br/>АГЕНЦІЯ</p><h1>МИСЛИМО <span className="dot">/</span><br/>НА ХІД<br/>ВПЕРЕД<span className="dot">.</span></h1><span className="hero-caption">01 / СТРАТЕГІЯ ПЕРЕМОГИ</span><a className="scroll-hint" href="#intro">СКРОЛЬ, ЩОБ ЗРОБИТИ ХІД <span>↓</span></a></FrameSequence>
<section id="intro" className="intro torn"><SplitHeading>ВЕСЬ DIGITAL.<br/>ОДНА КОМАНДА<span className="dot">.</span></SplitHeading><p>Стратегія, креатив, реклама та аналітика, що приносять реальний результат.</p></section>
<Reveal torn><TransitionLink href="/cases" className="feature feature-red"><ParallaxLayer><img src="/art/clinic.webp" alt=""/></ParallaxLayer><div><h2>КЕЙСИ ↗</h2><p>Рекламні кампанії, які розвивають бізнес.</p></div></TransitionLink></Reveal>
<Reveal torn><TransitionLink href="/sites" className="feature feature-black"><ParallaxLayer><img src="/art/water.webp" alt=""/></ParallaxLayer><div><h2>НАШІ САЙТИ ↗</h2><p>Продуктові сайти, що конвертують.</p></div></TransitionLink></Reveal>
<section className="services"><SplitHeading>НЕ ПРОСТО<br/>РЕКЛАМА<span className="dot">.</span></SplitHeading><div>{['Performance marketing','Веброзробка','Креатив та дизайн','Аналітика й оптимізація'].map((s,i)=><Reveal key={s}><div className="service"><span>0{i+1}</span><h3>{s}</h3><span>↗</span></div></Reveal>)}</div></section>
<section className="manifesto"><p className="eyebrow">03 / НАШ ПІДХІД</p><SplitHeading>НЕ ГРАЄМО<br/>НАВМАННЯ<span className="dot">.</span></SplitHeading><div><p>Починаємо з бізнес-цілей. Будуємо стратегію, тестуємо гіпотези та аналізуємо результат. Масштабуємо те, що працює.</p><TransitionLink href="/about" className="text-link">Більше про PTS ↗</TransitionLink></div></section>
</>}
