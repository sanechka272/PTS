import type {Metadata} from 'next'
import ReferenceMotion from '@/components/reference/ReferenceMotion'
import {ReferenceHero,ReferenceButton} from '@/components/reference/ReferenceParts'
import '../pts-reference.css'
import ServiceGlassPanel from '@/components/reference/ServiceGlassPanel'
import './glass.css'
export const metadata:Metadata={title:'Послуги',description:'Performance-маркетинг, розробка сайтів, аналітика та digital-стратегія.'}
const services=[
  {
    "id": "performance",
    "name": "Performance-маркетинг",
    "text": "Системне залучення клієнтів через платні та органічні канали з фокусом на рентабельність інвестицій.",
    "items": [
      "Meta Ads, Google Ads, TikTok Ads",
      "SEO та GEO-просування",
      "Розробка рекламних креативів",
      "Оптимізація CPA, CAC та ROAS",
      "Масштабування рекламних кампаній"
    ],
    "symbol": "♞",
    "href": "/cases",
    "cta": "Переглянути кейси"
  },
  {
    "id": "web",
    "name": "Веброзробка та digital-продукти",
    "text": "Розробляємо технологічні рішення, орієнтовані на швидкодію, конверсію та комерційні цілі бізнесу.",
    "items": [
      "Корпоративні сайти та лендинги",
      "E-commerce та інтернет-магазини",
      "Квізи та воронки продажів",
      "CRM-інтеграції та автоматизація",
      "Технічний супровід та оптимізація"
    ],
    "symbol": "♜",
    "href": "/sites",
    "cta": "Переглянути наші розробки"
  },
  {
    "id": "analytics",
    "name": "Аналітика та CRO",
    "text": "Перетворюємо дані на бізнес-рішення. Визначаємо точки втрат, контролюємо окупність та підвищуємо ефективність залучення клієнтів.",
    "items": [
      "Наскрізна аналітика, GA4 та GTM",
      "Атрибуція конверсій",
      "Аналіз рентабельності каналів",
      "Оптимізація конверсій та воронок",
      "A/B-тестування та перевірка гіпотез"
    ],
    "symbol": "♟",
    "href": "/about#contact",
    "cta": "Обговорити аналітику"
  },
  {
    "id": "strategy",
    "name": "Стратегія та консалтинг",
    "text": "Формуємо стратегічне бачення розвитку бізнесу, визначаємо конкурентні переваги та будуємо системну модель масштабування.",
    "items": [
      "Аудит бізнесу та digital-інфраструктури",
      "Аналіз ринку та конкурентів",
      "Розробка комплексної digital-стратегії",
      "Медіапланування та прогнозування",
      "Стратегічний супровід бізнесу"
    ],
    "symbol": "♛",
    "href": "/about#contact",
    "cta": "Обговорити стратегію"
  }
]
export default function Services(){return <ReferenceMotion>
 <ReferenceHero variant="pr-services-hero" art="/brand/services-knight.webp" label="ПОСЛУГИ" title={<>Комплексні<br/>digital-рішення</>} description="Закриваємо повний цикл digital-потреб бізнесу: від розробки сайтів та стратегії залучення клієнтів до аналітики, автоматизації та масштабування."/>
 <div className="pr-service-panels pr-glass-panels pr-expanded-services">{services.map((s,i)=><ServiceGlassPanel id={s.id} index={i} key={s.id}><span className="pr-panel-number">[0{i+1}]</span><h2>{s.id==='performance'?<>Performance-<wbr/>маркетинг</>:s.name}</h2><p>{s.text}</p><ul>{s.items.map(t=><li key={t}>{t}</li>)}</ul><div className="pr-service-symbol" aria-hidden="true">{s.symbol}</div><ReferenceButton href={s.href}>{s.cta}</ReferenceButton></ServiceGlassPanel>)}</div>
 <section className="pr-service-cta pr-strategy-cta" data-pr-reveal><div className="pr-strategy-copy"><h2>ДІЗНАЙТЕСЯ, НАСКІЛЬКИ БІЛЬШЕ МОЖЕ ВАШ БІЗНЕС<em>.</em></h2><p>Проаналізуємо вашу digital-інфраструктуру, визначимо точки зростання та запропонуємо конкретні рішення для масштабування.</p><ReferenceButton href="/about#contact">ОТРИМАТИ СТРАТЕГІЧНУ КОНСУЛЬТАЦІЮ</ReferenceButton></div><div className="pr-strategy-art" aria-hidden="true"/></section>
 </ReferenceMotion>}
