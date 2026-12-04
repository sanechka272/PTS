import type {ReactNode} from 'react'
// PageTransition lives in the persistent root layout so the curtain survives remounts.
export default function Template({children}:{children:ReactNode}){return children}
