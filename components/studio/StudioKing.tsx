'use client'
import dynamic from 'next/dynamic'
import {useCallback,useRef,useState} from 'react'
import type {KingMotion} from '@/components/motion/KingModel'
const KingModel=dynamic(()=>import('@/components/motion/KingModel'),{ssr:false})
export default function StudioKing(){
 const motion=useRef<KingMotion>({yaw:0,pitch:.03,roll:-.06})
 const drag=useRef<{x:number;y:number;pointer:number}|null>(null)
 const [enabled,setEnabled]=useState(false),[ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 const onReady=useCallback(()=>setReady(true),[])
 const onFailure=useCallback(()=>{setFailed(true);setReady(false)},[])
 const turn=(delta:number)=>{motion.current.yaw+=delta;motion.current.requestRender?.()}
 const active=enabled&&!failed
 return <div className="studio-king" data-ready={ready&&active}>
  {active&&<div className="studio-king-stage" role="group" aria-label="Інтерактивна шахова фігура" tabIndex={0}
   onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-.35:.35)}}}
   onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY,pointer:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerMove={e=>{const d=drag.current;if(!d||d.pointer!==e.pointerId)return;turn((e.clientX-d.x)*.015);motion.current.pitch=Math.max(-.45,Math.min(.45,motion.current.pitch+(e.clientY-d.y)*.005));d.x=e.clientX;d.y=e.clientY;motion.current.requestRender?.()}}
   onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}} onLostPointerCapture={()=>{drag.current=null}}>
   <KingModel motion={motion} onReady={onReady} onFailure={onFailure}/>
  </div>}
  <div className="studio-king-controls">
   <button type="button" aria-pressed={active} onClick={()=>{setEnabled(!active);setFailed(false);setReady(false)}}>{active?'Закрити 3D':'Обертати короля · 3D'} <span aria-hidden="true">↗</span></button>
   {active&&<small>{ready?'Перетягніть або використайте ← →':'Завантаження моделі…'}</small>}{failed&&<small>3D недоступне на цьому пристрої</small>}
  </div>
 </div>
}
