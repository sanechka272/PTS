import {staticMetadata,staticSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import AboutExperience from '@/components/motion/AboutExperience'
import AboutNarrative from '@/components/AboutNarrative'
import './about-experience.css'
import './about-narrative.css'

export const metadata=staticMetadata('/about')
export default function About(){return <><JsonLd data={staticSchema('/about')}/><AboutExperience/><AboutNarrative/></>}
