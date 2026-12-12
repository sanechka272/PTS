'use client'
import {useState} from 'react'
import FallGame from './FallGame'
import PlatformGame from './PlatformGame'
import {TransitionLink} from '@/components/motion/PageTransition'
export default function Arcade(){
 const [game,setGame]=useState<'platform'|'fall'>('platform')
 return <section className="pts-arcade" aria-label="Секретні ігри PTS">
  <div className="arcade-top"><div><p>PTS / SECRET LEVEL</p><h1>ПАСХАЛКИ<span>.</span></h1></div><TransitionLink href="/">НА ГОЛОВНУ ↗</TransitionLink></div>
  <div className="arcade-tabs" aria-label="Вибір гри"><button aria-pressed={game==='platform'} onClick={()=>setGame('platform')}>01 / PIXEL KING</button><button aria-pressed={game==='fall'} onClick={()=>setGame('fall')}>02 / FALLING KING</button></div>
  {game==='platform'?<PlatformGame/>:<FallGame/>}
 </section>
}
