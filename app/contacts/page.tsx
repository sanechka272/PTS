import StudioMotion from '@/components/studio/StudioMotion'
import {StudioIndex} from '@/components/studio/StudioContent'
import ContactBrief from '@/components/studio/ContactBrief'
import '../studio-redesign.css'
export const metadata={title:'Контакти'}
export default function Contacts(){return <StudioMotion><ContactBrief/><StudioIndex/></StudioMotion>}
