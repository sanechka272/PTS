import FrameSequence from '@/components/motion/FrameSequence'
import SplitHeading from '@/components/motion/SplitHeading'
import Reveal from '@/components/motion/Reveal'
import ParallaxLayer from '@/components/motion/ParallaxLayer'
import {TransitionLink} from '@/components/motion/PageTransition'
export default function Home(){return <>
<FrameSequence frames={120} mobileFrames={60} path="/frames/hero-king/" poster="/art/king.svg" end="+=250%" className="home-hero"><p className="eyebrow">PERFORMANCE<br/>MARKETING<br/>АГЕНЦІЯ</p><h1>МИСЛИМО <span className="dot">/</span><br/>НА ХІД<br/>ВПЕРЕД<span className="dot">.</span></h1><span className="hero-caption">01 / СТРАТЕГІЯ ПЕРЕМОГИ</span></FrameSequence>
<section className="intro torn"><SplitHeading>ВЕСЬ DIGITAL.<br/>ОДНА КОМАНДА<span className="dot">.</span></SplitHeading><p>Стратегія, креатив, реклама та аналітика, що приносять реальний результат.</p></section>
<Reveal torn><TransitionLink href="/cases" className="feature feature-red"><ParallaxLayer><img src="/art/clinic.svg" alt=""/></ParallaxLayer><div><h2>КЕЙСИ ↗</h2><p>Рекламні кампанії, які розвивають бізнес.</p></div></TransitionLink></Reveal>
<Reveal torn><TransitionLink href="/sites" className="feature feature-black"><ParallaxLayer><img src="/art/water.svg" alt=""/></ParallaxLayer><div><h2>НАШІ САЙТИ ↗</h2><p>Продуктові сайти, що конвертують.</p></div></TransitionLink></Reveal>
<section className="services"><SplitHeading>НЕ ПРОСТО<br/>РЕКЛАМА<span className="dot">.</span></SplitHeading><div>{['Performance marketing','Веброзробка','Креатив та дизайн','Аналітика й оптимізація'].map((s,i)=><Reveal key={s}><div className="service"><span>0{i+1}</span><h3>{s}</h3><span>↗</span></div></Reveal>)}</div></section>
</>}
