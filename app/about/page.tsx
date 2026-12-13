import type {Metadata} from 'next'
import AboutExperience from '@/components/motion/AboutExperience'
import AboutNarrative from '@/components/AboutNarrative'
import AboutContact from '@/components/AboutContact'
import './about-experience.css'
import './about-narrative.css'
import './about-contact.css'

export const metadata:Metadata={
 title:'Про нас',
 description:'PTS Cooperation — performance-маркетингова команда. Стратегія, дизайн, розробка, реклама й аналітика в єдиній екосистемі зростання бізнесу.'
}
export default function About(){return <><AboutExperience/><AboutNarrative/><AboutContact/></>}
