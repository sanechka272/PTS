'use client'
import {useEffect,useState} from 'react'
import {activateSound,disposeSound,playEffect,soundPreference,soundVisibility} from '@/lib/sound'
export default function SoundToggle(){
 const [on,setOn]=useState(false)
 useEffect(()=>{
  setOn(soundPreference())
  let activated=false
  const activate=()=>{if(activated)return;activated=true;if(soundPreference())void activateSound(true)}
  const hover=(e:PointerEvent)=>{
   if(e.pointerType!=='mouse')return
   const el=e.target instanceof Element?e.target.closest('a[href],button:not(:disabled)'):null
   if(!el||el.closest('.pts-sound-toggle,.pts-coin-dot')||(e.relatedTarget instanceof Node&&el.contains(e.relatedTarget)))return
   playEffect('hover')
  }
  const click=(e:MouseEvent)=>{
   const el=e.target instanceof Element?e.target.closest('a[href],button:not(:disabled)'):null
   if(!el||el.closest('.pts-sound-toggle,.pts-coin-dot'))return
   if(el.closest('.ref-close'))playEffect('close')
   else if(el.closest('.ref-gravity'))playEffect('gravity')
   else if(el.closest('.ref-orbit-card,.ref-featured button,.ref-accessible-links a'))playEffect('open')
   else if(el instanceof HTMLAnchorElement&&el.origin===location.origin&&el.pathname!==location.pathname)playEffect('navigate')
   else playEffect('click')
  }
  const ready=()=>playEffect('ready')
  window.addEventListener('pointerdown',activate,{passive:true});window.addEventListener('keydown',activate)
  document.addEventListener('pointerover',hover,{passive:true});document.addEventListener('click',click,true)
  document.addEventListener('visibilitychange',soundVisibility);window.addEventListener('pts:preview-ready',ready)
  return()=>{window.removeEventListener('pointerdown',activate);window.removeEventListener('keydown',activate);document.removeEventListener('pointerover',hover);document.removeEventListener('click',click,true);document.removeEventListener('visibilitychange',soundVisibility);window.removeEventListener('pts:preview-ready',ready);disposeSound()}
 },[])
 return <button type="button" className="pts-sound-toggle" aria-pressed={on} aria-label={on?'Вимкнути звук':'Увімкнути звук'} onClick={()=>{const next=!on;setOn(next);void activateSound(next).then(()=>{if(next)playEffect('ready')})}}><svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 7h3l5-4v14l-5-4H3z"/>{on?<path d="M13 7q4 3 0 6m2-8q6 5 0 10"/>:<path d="m13 8 5 5m0-5-5 5"/>}</svg><span>SOUND {on?'ON':'OFF'}</span></button>
}
