import {staticMetadata,staticSchema,serviceSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import ReferenceMotion from '@/components/reference/ReferenceMotion'
import {ReferenceHero,ReferenceButton} from '@/components/reference/ReferenceParts'
import '../pts-reference.css'
import ServiceGlassPanel from '@/components/reference/ServiceGlassPanel'
import './glass.css'
export const metadata=staticMetadata('/services')
const services=[
  {
    "id": "performance",
    "name": "Performance-маркетинг",
    "text": "Залучаємо клієнтів та масштабуємо ефективні рекламні канали.",
    "items": [
      "Meta Ads, Google Ads, TikTok Ads",
      "Telegram Ads, X Ads, Snapchat Ads",
      "LinkedIn Ads, Reddit Ads",
      "ChatGPT Ads — за доступності формату та GEO",
      "SEO / GEO",
      "Telegram-розсилки та Email-маркетинг",
      "Рекламні креативи, оптимізація CPA, CAC, ROAS та масштабування"
    ],
    "symbol": "♞",
    "href": "/cases",
    "cta": "Переглянути кейси"
  },
  {
    "id": "web",
    "name": "Веброзробка та digital-продукти",
    "text": "Створюємо технологічні рішення для зростання бізнесу.",
    "items": [
      "Сайти та лендинги",
      "Інтернет-магазини",
      "Квізи та воронки",
      "CRM та автоматизація",
      "Технічний супровід"
    ],
    "symbol": "♜",
    "href": "/sites",
    "cta": "Переглянути наші розробки"
  },
  {
    "id": "analytics",
    "name": "Аналітика та CRO",
    "text": "Виявляємо точки втрат та підвищуємо конверсію.",
    "items": [
      "Наскрізна аналітика",
      "GA4 та GTM",
      "Атрибуція конверсій",
      "Аналіз окупності",
      "A/B-тестування"
    ],
    "symbol": "♟",
    "href": "/about#contact",
    "cta": "Обговорити аналітику"
  },
  {
    "id": "strategy",
    "name": "Стратегія та консалтинг",
    "text": "Формуємо конкурентні переваги та стратегію розвитку.",
    "items": [
      "Digital-аудит",
      "Аналіз ринку та конкурентів",
      "Digital-стратегія",
      "Медіапланування",
      "Стратегічний супровід"
    ],
    "symbol": "♛",
    "href": "/about#contact",
    "cta": "Обговорити стратегію"
  }
]
export default function Services(){return <ReferenceMotion><JsonLd data={staticSchema('/services')}/><JsonLd data={serviceSchema(services)}/>
 <ReferenceHero variant="pr-services-hero" art="/brand/services-knight.webp" label="ПОСЛУГИ" title={<>Комплексні<br/>digital-рішення</>} description="Закриваємо повний цикл digital-потреб бізнесу: від розробки сайтів та стратегії залучення клієнтів до аналітики, автоматизації та масштабування."/>
 <div className="pr-service-panels pr-glass-panels pr-expanded-services">{services.map((s,i)=><ServiceGlassPanel id={s.id} index={i} key={s.id}><span className="pr-panel-number">[0{i+1}]</span><h2>{s.id==='performance'?<>Performance-<wbr/>маркетинг</>:s.name}</h2><p>{s.text}</p><ul>{s.items.map(t=><li key={t}>{t}</li>)}</ul><div className="pr-service-symbol" aria-hidden="true">{s.symbol}</div><ReferenceButton href={s.href}>{s.cta}</ReferenceButton></ServiceGlassPanel>)}</div>
 <section className="pr-service-cta pr-strategy-cta" data-pr-reveal><div className="pr-strategy-copy"><h2>ДІЗНАЙТЕСЯ, НАСКІЛЬКИ БІЛЬШЕ МОЖЕ ВАШ БІЗНЕС<em>.</em></h2><p>Проаналізуємо вашу digital-інфраструктуру, визначимо точки зростання та запропонуємо конкретні рішення для масштабування.</p><ReferenceButton href="/about#contact">ОТРИМАТИ СТРАТЕГІЧНУ КОНСУЛЬТАЦІЮ</ReferenceButton></div><div className="pr-strategy-art" aria-hidden="true"/></section>
 </ReferenceMotion>}
