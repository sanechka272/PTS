import type {Metadata} from 'next'
import Arcade from '@/components/games/Arcade'
import './arcade.css'
export const metadata:Metadata={title:'Secret arcade',robots:{index:false,follow:false}}
export default function SecretArcade(){return <Arcade/>}
