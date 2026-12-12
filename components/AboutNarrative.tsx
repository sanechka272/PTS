import AnimatedMetric from '@/components/motion/AnimatedMetric'
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'
const competencies=[
 {title:'Стратегія',text:'Аналіз ринку, конкурентне позиціонування та формування стратегії зростання.',href:'/services#strategy'},
 {title:'Дизайн і технології',text:'Сайти, лендинги, воронки продажів, автоматизація та digital-продукти.',href:'/sites'},
 {title:'Performance-маркетинг',text:'Управління рекламними каналами, SEO та GEO. Системне залучення клієнтів.',href:'/services#performance'},
 {title:'Аналітика та CRO',text:'Контроль рентабельності, оптимізація конверсій та масштабування на основі даних.',href:'/services#analytics'},
]
const roles=[
 ['Media Buyer / PPC Specialist','Рекламні кампанії та масштабування'],
 ['SEO / GEO Specialist','Органічна видимість та AI-пошук'],
 ['Developer','Веброзробка, інтеграції, автоматизація'],
 ['Creative Designer','Креативи, концепції та дизайн'],
 ['Team Lead','Якість та розвиток проєкту'],
]
const metrics=[
 ['$109 000+','Рекламних бюджетів під управлінням щомісяця'],
 ['30+','Проєктів у портфоліо команди'],
 ['15+','Спеціалістів у команді'],
 ['7+','Бізнес-ніш, у яких маємо досвід'],
]
export default function AboutNarrative(){return <div className="pa-narrative">
 <section className="pan-competencies" aria-label="Компетенції команди">
  {competencies.map((c,i)=><TransitionLink className="pan-competency" href={c.href} key={c.title}><span className="pan-number">[ 0{i+1} ]</span><h2>{c.title}</h2><p>{c.text}</p><span className="pan-arrow"><ArrowIcon/></span></TransitionLink>)}
 </section>
 <section className="pan-history" aria-labelledby="pan-history-title">
  <div className="pan-history-art" aria-hidden="true"><span>5<span>+</span></span><div className="pan-history-king"/></div>
  <div className="pan-history-copy"><p className="pan-kicker">PTS COOPERATION / OUR HISTORY</p><h2 id="pan-history-title">5 РОКІВ БУДУВАЛИ РЕПУТАЦІЮ.<br/><em>ТЕПЕР БУДУЄМО БРЕНД.</em></h2><p>Протягом багатьох років нашим найефективнішим каналом залучення клієнтів були рекомендації. Поки ми розвивали бізнес наших партнерів, наша власна репутація зростала разом із їхніми результатами.</p><p>Ми інвестували у кваліфікацію команди, технології та якість реалізації. Сьогодні виходимо в публічний digital-простір під власним брендом — зі сформованою експертизою та понад п’ятьма роками практичного досвіду.</p><strong>Новий етап. Та сама експертиза. Значно більші амбіції.</strong></div>
 </section>
 <section className="pan-team-system" aria-labelledby="pan-system-title">
  <div className="pan-system-intro"><p className="pan-kicker">01 / МОДЕЛЬ СПІВПРАЦІ</p><h2 id="pan-system-title">НЕ ПРОСТО УПРАВЛІННЯ ПРОЄКТОМ.<br/><em>УПРАВЛІННЯ ЕФЕКТИВНІСТЮ.</em></h2><p>Замість класичної моделі комунікації через Project Manager центральну роль у PTS виконує Performance Marketer. Він занурюється в економіку бізнесу, визначає пріоритети, аналізує канали та координує реалізацію єдиної стратегії.</p><p>Партнер спілкується безпосередньо з експертами, а не лише отримує інформацію через посередників.</p></div>
  <div className="pan-role-map"><div className="pan-role-center"><span>ЄДИНА СТРАТЕГІЯ</span><h3>Performance<br/>Marketer</h3><p>Стратегія, контроль ефективності та координація напрямів</p></div><div className="pan-role-list">{roles.map(([name,description],i)=><div key={name}><span>0{i+1}</span><div><h3>{name}</h3><p>{description}</p></div></div>)}</div></div>
 </section>
 <section className="pan-principles" aria-labelledby="pan-principles-title">
  <div className="pan-principles-lead"><p className="pan-kicker">02 / НАШІ ПРИНЦИПИ</p><h2 id="pan-principles-title">ЄДИНА КОМАНДА.<br/><em>СПІЛЬНА ВІДПОВІДАЛЬНІСТЬ.</em></h2><p>Ми не продаємо окремі digital-послуги. Ми будуємо системи зростання бізнесу, де маркетинг, технології та аналітика працюють на спільний результат.</p></div>
  <div className="pan-principle-list">
   <article><span>01</span><h3>Маркетинг, підсилений власними технологіями.</h3><p>Розробляємо власні digital-продукти, інструменти лідогенерації, інтеграцій та автоматизації. Це дозволяє реалізовувати гіпотези без зайвих обмежень сторонніх платформ.</p><TransitionLink href="/sites">Наші розробки <ArrowIcon/></TransitionLink></article>
   <article><span>02</span><h3>Висока кваліфікація без необґрунтованої вартості.</h3><p>Інвестиції партнера спрямовуємо на експертизу, технології та реалізацію, а не надлишкові управлінські процеси. Оцінюємо ефективність через продажі, виручку та рентабельність.</p></article>
   <article><span>03</span><h3>Партнерство замість формального підряду.</h3><p>Відкрита комунікація, прозорість, взаємна відповідальність і довгостроковий розвиток. Тестуємо та масштабуємо рішення, які мають підтверджену ефективність.</p></article>
  </div>
 </section>
 <section className="pan-proof" aria-labelledby="pan-proof-title"><p className="pan-kicker">PTS COOPERATION / EXPERTISE</p><h2 id="pan-proof-title">ЕКСПЕРТИЗА,<br/><em>ПІДТВЕРДЖЕНА ЦИФРАМИ.</em></h2><div className="pan-metrics">{metrics.map(([value,label])=><div key={label}><AnimatedMetric value={value}/><p>{label}</p></div>)}</div><div className="pan-proof-end"><p>Міжнародна експертиза. Мультиканальний підхід. Єдина команда.</p><TransitionLink href="/about#contact" className="pan-proof-cta">ОБГОВОРИТИ СПІВПРАЦЮ <ArrowIcon/></TransitionLink></div></section>
 </div>}
