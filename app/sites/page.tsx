import {staticMetadata,staticSchema} from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import SiteOrbit from '@/components/motion/SiteOrbit'
export const metadata=staticMetadata('/sites')
export default function Sites(){return <><JsonLd data={staticSchema('/sites')}/><SiteOrbit/></>}
