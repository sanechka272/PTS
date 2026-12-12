'use client'
import {useState} from 'react'

export default function Doom64Game(){
 const [session,setSession]=useState(0)
 return <section className="doom64-game" aria-label="DOOM 64">
  <div className="doom64-hud"><span>03 / DOOM 64 · NINTENDO 64</span><button type="button" onClick={()=>setSession(s=>s+1)}>ПЕРЕЗАПУСТИТИ ↻</button></div>
  <div className="doom64-stage" data-lenis-prevent>
   <iframe key={session} title="DOOM 64 — Nintendo 64 emulator" src="/game/doom64.html" allow="autoplay; fullscreen; gamepad" allowFullScreen referrerPolicy="no-referrer" />
  </div>
  <p className="doom64-help">Клавіатура / геймпад / екранний контролер. Керування налаштовується в меню емулятора. При переході на іншу вкладку емулятор закривається.</p>
 </section>
}
