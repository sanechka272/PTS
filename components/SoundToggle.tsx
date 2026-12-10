'use client'
import {useEffect,useState} from 'react'
export default function SoundToggle(){
 const [on,setOn]=useState(false)
 useEffect(()=>{
  let alive=true,first=true
  const read=()=>{try{return localStorage.getItem('pts-sound-v1')==='on'}catch{return false}}
  setOn(read())
  const activate=()=>{if(!first)return;first=false;if(read())void import('@/lib/sound').then(m=>{if(alive)void m.activateSound(true)})}
  const visibility=()=>{if(!first)void import('@/lib/sound').then(m=>m.soundVisibility())}
  window.addEventListener('pointerdown',activate,{once:true});window.addEventListener('keydown',activate,{once:true});document.addEventListener('visibilitychange',visibility)
  return()=>{alive=false;window.removeEventListener('pointerdown',activate);window.removeEventListener('keydown',activate);document.removeEventListener('visibilitychange',visibility);if(!first)void import('@/lib/sound').then(m=>m.disposeSound())}
 },[])
 return <button type="button" className="pts-sound-toggle" aria-pressed={on} aria-label={on?'Вимкнути звук':'Увімкнути звук'} onClick={()=>{const next=!on;setOn(next);try{localStorage.setItem('pts-sound-v1',next?'on':'off')}catch{}void import('@/lib/sound').then(m=>m.activateSound(next))}}><svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 7h3l5-4v14l-5-4H3z"/>{on?<path d="M13 7q4 3 0 6m2-8q6 5 0 10"/>:<path d="m13 8 5 5m0-5-5 5"/>}</svg><span>SOUND {on?'ON':'OFF'}</span></button>
}
