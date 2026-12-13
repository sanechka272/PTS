import {staticMetadata,staticSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import CaseOrbit from '@/components/reference/CaseOrbit'
import './orbit.css'
export const metadata=staticMetadata('/cases')
export default function Cases(){return <><JsonLd data={staticSchema('/cases')}/><CaseOrbit/></>}
