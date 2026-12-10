'use client'
import {TransitionLink} from '@/components/motion/PageTransition'
export default function CoinDot(){
 const enter=()=>{void import('@/lib/sound').then(m=>{m.coinSound();m.setGamePeek(true)})}
 const leave=()=>{void import('@/lib/sound').then(m=>m.setGamePeek(false))}
 return <TransitionLink href="/next-move-404" className="pts-coin-dot" aria-label="Відкрити секретну гру" onPointerEnter={enter} onPointerLeave={leave} onFocus={enter} onBlur={leave} onClick={leave}><span>.</span><i aria-hidden="true"/></TransitionLink>
}
