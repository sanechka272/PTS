import Link from 'next/link'
import {TransitionLink} from '@/components/motion/PageTransition'
export const studioServices=[
 {title:'Performance-маркетинг',tag:'Meta · Google · TikTok',text:'Запуск і оптимізація рекламних кампаній. Тестування аудиторій, креативів та оферів для залучення заявок.',art:'/story/performance.svg',href:'/services#performance'},
 {title:'Сайти та воронки',tag:'Web · Landing · Quiz',text:'Розробка сайтів, лендингів і квізів. Побудова зрозумілого шляху від оголошення до заявки.',art:'/story/web.svg',href:'/services#web'},
 {title:'Креатив та дизайн',tag:'Creative · UX/UI',text:'Рекламні концепції, візуальні матеріали та інтерфейси, що підтримують стратегію.',art:'/story/creative.svg',href:'/services#creative'},
 {title:'Аналітика й масштабування',tag:'Tracking · CRO · CRM',text:'Відстеження конверсій, перевірка гіпотез та оптимізація вартості залучення клієнтів.',art:'/story/analytics.svg',href:'/services#analytics'}
]
export function StudioButton({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}){return <TransitionLink href={href} className={'studio-button'+(light?' studio-button-light':'')}>{children}<span aria-hidden="true">↗</span></TransitionLink>}
export function StudioIndex(){return <nav className="studio-index" aria-label="Розділи агенції">{[['/services','Послуги'],['/cases','Кейси'],['/sites','Наші сайти'],['/team','Команда'],['/blog','Блог'],['/contacts','Контакти']].map(([href,label])=><Link href={href} key={href}>{label}<span aria-hidden="true">↗</span></Link>)}</nav>}
export function StudioTitle({title,kicker,description}:{title:string;kicker:string;description:string}){return <header className="studio-page-title" data-studio-reveal><p className="studio-kicker">{kicker}</p><h1>{title}<span>.</span></h1><p>{description}</p></header>}
export function StudioCta(){return <section className="studio-cta" data-studio-reveal><div><p className="studio-kicker">PTS COOPERATION</p><h2>Зробимо наступний хід<span>?</span></h2><p>Розкажіть про ваш бізнес, щоб визначити потрібне digital-рішення.</p></div><StudioButton href="/contacts">Обговорити проєкт</StudioButton></section>}
