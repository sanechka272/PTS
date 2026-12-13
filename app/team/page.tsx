import {staticMetadata,staticSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import ReferenceMotion from '@/components/reference/ReferenceMotion'
import {ReferenceHero,ReferenceButton} from '@/components/reference/ReferenceParts'
import '../pts-reference.css'
export const metadata=staticMetadata('/team')
const team=[
 {name:'Олександр Герман',role:'Клієнтський менеджер',text:'Комунікація з клієнтами та координація завдань проєкту.',symbol:'♚'},
 {name:'Performance-маркетинг',role:'Напрям роботи',text:'Рекламна стратегія, тестування та оптимізація кампаній.',symbol:'♞'},
 {name:'Веброзробка',role:'Напрям роботи',text:'Сайти, квізи, інтеграції та технічна реалізація.',symbol:'♜'},
 {name:'Креатив та дизайн',role:'Напрям роботи',text:'Рекламні матеріали, концепції та інтерфейси.',symbol:'♛'},
 {name:'Аналітика',role:'Напрям роботи',text:'Вимірювання конверсій та перевірка гіпотез.',symbol:'♟'}
]
export default function Team(){return <ReferenceMotion><JsonLd data={staticSchema('/team')}/><ReferenceHero art="/art/pts-hero-cgi.webp" label="КОМАНДА" title="Команда PTS" description="Спеціалісти з маркетингу, розробки та аналітики, які працюють над задачами бізнесу."/><div className="pr-team-grid">{team.map(m=><article className="pr-team-member" key={m.name} data-pr-reveal><div className="pr-member-visual" aria-hidden="true"><span>{m.symbol}</span></div><div className="pr-member-copy"><h2>{m.name}</h2><p className="pr-role">{m.role}</p><p>{m.text}</p></div></article>)}<section className="pr-team-cta"><h2>Працюй з нашою командою<em>.</em></h2><ReferenceButton href="/about#contact">Обговорити проєкт</ReferenceButton></section></div></ReferenceMotion>}
