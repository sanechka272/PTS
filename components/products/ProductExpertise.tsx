import {TransitionLink} from '@/components/motion/PageTransition'
const expertise=[
 {name:<>Архітектура<br/>продуктів</>,href:'/services#web',path:'m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10'},
 {name:<>Розробка<br/>та інтеграції</>,href:'/services#web',path:'m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18'},
 {name:<>Продуктовий<br/>дизайн</>,href:'/services#web',path:'m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5'},
 {name:<>Оптимізація<br/>та розвиток</>,href:'/services#analytics',path:'m13 2-9 12h7l-1 8 10-13h-8l1-7Z'},
]
export default function ProductExpertise(){
 return <section className="pp-expertise" aria-labelledby="pp-expertise-title">
  <h2 id="pp-expertise-title">Інженерна<br/>експертиза PTS<span>.</span></h2>
  <div className="pp-expertise-list">{expertise.map((x,i)=><TransitionLink className="pp-expertise-item" href={x.href} key={i}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={x.path}/></svg><span>{x.name}</span></TransitionLink>)}</div>
 </section>
}
