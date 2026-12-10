import StudioMotion from '@/components/studio/StudioMotion'
import {StudioTitle,StudioIndex,StudioButton} from '@/components/studio/StudioContent'
import ContactBrief from '@/components/studio/ContactBrief'
import '../studio-redesign.css'
export const metadata={title:'Про нас'}
export default function About(){return <StudioMotion><StudioTitle kicker="PTS COOPERATION" title="Про нас" description="Команда performance-маркетингу, веброзробки та аналітики."/><section className="studio-about" data-studio-reveal><img src="/story/approach-backdrop.webp" alt="" loading="lazy"/><div><h2>Весь digital. Один напрямок<span>.</span></h2><p>Поєднуємо стратегію, креатив, веброзробку, рекламу й аналітику в єдину систему.</p><StudioButton href="/services">Наші послуги</StudioButton><StudioButton href="/team" light>Наша команда</StudioButton></div></section><ContactBrief/><StudioIndex/></StudioMotion>}
