import type {Metadata} from 'next'
import ReferenceMotion from '@/components/reference/ReferenceMotion'
import {ReferenceHero,ReferenceButton} from '@/components/reference/ReferenceParts'
import '../pts-reference.css'
import ServiceGlassPanel from '@/components/reference/ServiceGlassPanel'
import './glass.css'
export const metadata:Metadata={title:'Послуги',description:'Performance-маркетинг, розробка сайтів, аналітика та digital-стратегія.'}
const services=[
 {id:'performance',name:<>Performance-<wbr/>маркетинг</>,text:'Системне залучення клієнтів через Meta, Google та TikTok.',items:['Запуск і масштабування рекламних кампаній','Оптимізація вартості ліда','Рекламні креативи'],symbol:'♞',href:'/cases',cta:'Переглянути кейси'},
 {id:'web',name:'Розробка сайтів',text:'Сайти, які швидко працюють і перетворюють трафік на заявки.',items:['Лендинги та корпоративні сайти','Інтернет-магазини','Квізи та CRM-інтеграції'],symbol:'♜',href:'/sites',cta:'Наші сайти'},
 {id:'analytics',name:'Аналітика та CRO',text:'Дані, які показують, що працює, а що варто покращити.',items:['Аналітика GA4 і GTM','Оптимізація воронки','A/B-тестування та гіпотези'],symbol:'♟',href:'/about#contact',cta:'Обговорити аналітику'},
 {id:'strategy',name:'Стратегія та консалтинг',text:'Визначаємо точки росту та плануємо системний розвиток.',items:['Аудит і потенціал зростання','Digital-стратегія','Супровід та масштабування'],symbol:'♛',href:'/about#contact',cta:'Обговорити стратегію'}
]
export default function Services(){return <ReferenceMotion><ReferenceHero variant="pr-services-hero" art="/brand/services-knight.webp" label="ПОСЛУГИ" title={<>Комплексні<br/>digital-рішення</>} description="Об’єднуємо маркетинг, технології та аналітику, щоб ваш бізнес зростав."/><div className="pr-service-panels pr-glass-panels">{services.map((s,i)=><ServiceGlassPanel id={s.id} index={i} key={s.id}><span className="pr-panel-number">[0{i+1}]</span><h2>{s.name}</h2><p>{s.text}</p><ul>{s.items.map(t=><li key={t}>{t}</li>)}</ul><div className="pr-service-symbol" aria-hidden="true">{s.symbol}</div><ReferenceButton href={s.href}>{s.cta}</ReferenceButton></ServiceGlassPanel>)}</div><div className="pr-service-cta"><h2>Обговоримо ваші задачі<em>?</em></h2><ReferenceButton href="/about#contact">Обговорити проєкт</ReferenceButton></div></ReferenceMotion>}
