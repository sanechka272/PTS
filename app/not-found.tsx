'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useEffect,useRef,useState} from 'react'
import {TransitionLink} from '@/components/motion/PageTransition'

const worlds=[
 {name:'01 / OBSIDIAN',bg:'#120d0c',ground:'#3b2924',accent:'#ef281c'},
 {name:'02 / RED SHIFT',bg:'#350504',ground:'#82130e',accent:'#f9bb9e'},
 {name:'03 / IVORY',bg:'#e7dccc',ground:'#9b8d7e',accent:'#c80003'},
 {name:'04 / NIGHT MOVE',bg:'#0c101c',ground:'#363b56',accent:'#ef281c'},
 {name:'05 / CHECKMATE',bg:'#170b1c',ground:'#612747',accent:'#f4ebdc'}
]
const readRecord=()=>{try{return Number(localStorage.getItem('pts-fall-record')||0)||0}catch{return 0}}
const saveRecord=(score:number)=>{const best=Math.max(score,readRecord());try{localStorage.setItem('pts-fall-record',String(best))}catch{}return best}
type Phase='idle'|'play'|'end'
type Obstacle={x:number;y:number;w:number;h:number;star:boolean;hit:boolean}
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v))
export default function NotFound(){
 const root=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null),game=useRef({start:()=>{}})
 const [phase,setPhase]=useState<Phase>('idle'),[score,setScore]=useState(0),[best,setBest]=useState(0),[world,setWorld]=useState(0),[won,setWon]=useState(false)
 useEffect(()=>{
  const el=root.current,cv=canvas.current,context=cv?.getContext('2d');if(!el||!cv||!context)return
  const ctx=context
  let alive=true,raf=0,W=360,H=240,last=0,time=0,spawn=0,bonus=0,points=0,level=0,mode:Phase='idle',x=180,target=180,hitFlash=0,win=false
  let obstacles:Obstacle[]=[],spriteReady=false,sprite=new Image(),keys=new Set<string>()
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  setBest(readRecord())
  sprite.onload=()=>{if(alive){spriteReady=true;if(mode!=='play')draw()}};sprite.src='/game/sprite.png'
  const king=(px:number,py:number,pose:number)=>{
   if(spriteReady){ctx.drawImage(sprite,pose*16,0,16,24,Math.round(px)-8,Math.round(py)-12,16,24);return}
   ctx.fillStyle='#f4ebdc';ctx.fillRect(px-2,py-12,4,9);ctx.fillRect(px-5,py-9,10,3);ctx.fillRect(px-6,py-3,12,5);ctx.fillRect(px-3,py+2,6,6);ctx.fillRect(px-7,py+8,14,4)
  }
  function draw(){
   const palette=worlds[level],bright=level===2
   ctx.imageSmoothingEnabled=false;ctx.fillStyle=palette.bg;ctx.fillRect(0,0,W,H)
   const shift=mode==='play'?Math.floor(time*22)%24:0
   ctx.fillStyle=palette.ground;ctx.globalAlpha=.22
   for(let row=-1;row<Math.ceil(H/24)+1;row++)for(let col=0;col<Math.ceil(W/24);col++)if((row+col)%2===0)ctx.fillRect(col*24,row*24-shift,24,24)
   ctx.globalAlpha=1
   for(let j=0;j<30;j++){const sx=(j*83+19)%W,sy=(j*47+Math.floor(time*12))%H;ctx.fillStyle=j%7===0?palette.accent:bright?'#aa9d90':'#715c55';ctx.fillRect(sx,sy,j%7===0?2:1,j%7===0?2:1)}
   for(const o of obstacles){
    if(o.hit)continue
    if(o.star){ctx.fillStyle='#f9cd64';const sx=o.x+o.w/2,sy=o.y+o.h/2;ctx.fillRect(sx-1,sy-5,3,11);ctx.fillRect(sx-5,sy-1,11,3);ctx.fillRect(sx-3,sy-3,7,7)}
    else{ctx.fillStyle=palette.ground;ctx.fillRect(o.x,o.y,o.w,o.h);ctx.fillStyle=palette.accent;ctx.fillRect(o.x,o.y,o.w,2);ctx.fillStyle=bright?'#544740':'#201713';ctx.fillRect(o.x,o.y+o.h-2,o.w,2)}
   }
   if(mode==='idle'){king(W*.5,H*.49,0);ctx.strokeStyle=palette.accent;ctx.setLineDash([3,4]);ctx.strokeRect(W*.5-22,H*.49-24,44,48);ctx.setLineDash([])}
   else{const pose=hitFlash>0?3:win?4:Math.floor(time*7)%3;king(x,H*.34,pose)}
   if(hitFlash>0&&!reduced){ctx.fillStyle='#ef281c22';ctx.fillRect(0,0,W,H)}
  }
  const resize=()=>{
   const bounds=el.getBoundingClientRect();W=Math.max(180,Math.min(600,Math.round(bounds.width/Math.max(1,bounds.height)*H)));cv.width=W;cv.height=H;x=clamp(x,12,W-12);target=clamp(target,12,W-12);draw()
  }
  const end=(victory:boolean)=>{mode='end';win=victory;setWon(victory);setScore(points);setBest(saveRecord(points));setPhase('end');void import('@/lib/sound').then(m=>{if(alive){if(!victory)m.hitSound();m.setGameWorld(level,false)}});draw()}
  const loop=(now:number)=>{
   if(!alive||mode!=='play')return
   if(document.hidden){last=0;raf=requestAnimationFrame(loop);return}
   const dt=last?Math.min(.05,(now-last)/1000):0;last=now;time+=dt
   const next=Math.min(4,Math.floor(time/12))
   if(next!==level){level=next;setWorld(level);void import('@/lib/sound').then(m=>{if(alive)m.setGameWorld(level,true)})}
   if(keys.has('ArrowLeft')||keys.has('a'))target-=dt*130
   if(keys.has('ArrowRight')||keys.has('d'))target+=dt*130
   target=clamp(target,10,W-10);x+=(target-x)*(1-Math.exp(-dt*15))
   spawn-=dt
   if(spawn<=0){
    const gap=Math.max(37,82-level*9),center=gap/2+Math.random()*(W-gap)
    obstacles.push({x:0,y:H+12,w:center-gap/2,h:9,star:false,hit:false},{x:center+gap/2,y:H+12,w:W-center-gap/2,h:9,star:false,hit:false})
    if(Math.random()<.65)obstacles.push({x:center-5,y:H+5,w:10,h:10,star:true,hit:false})
    spawn=Math.max(.70,1.5-level*.14)
   }
   const y=H*.34,speed=51+level*13
   for(const o of obstacles){
    o.y-=dt*speed
    if(!o.hit&&x+5>o.x&&x-5<o.x+o.w&&y+8>o.y&&y-8<o.y+o.h){
     o.hit=true
     if(o.star){bonus+=75;void import('@/lib/sound').then(m=>m.coinSound())}
     else{hitFlash=.3;end(false);return}
    }
   }
   obstacles=obstacles.filter(o=>o.y+o.h>=-4&&!o.hit);hitFlash=Math.max(0,hitFlash-dt)
   const current=Math.floor(time*10)+bonus;if(current!==points){points=current;setScore(points)}
   if(time>=60){end(true);return}
   draw();raf=requestAnimationFrame(loop)
  }
  const start=()=>{
   if(mode==='play')return
   cancelAnimationFrame(raf);time=0;spawn=.85;bonus=0;points=0;level=0;last=0;win=false;hitFlash=0;obstacles=[];keys.clear();x=W/2;target=x;mode='play'
   setWorld(0);setScore(0);setWon(false);setPhase('play')
   void import('@/lib/sound').then(m=>{if(alive){void m.activateSound(m.soundPreference());m.setGameWorld(0,true)}})
   raf=requestAnimationFrame(loop)
  }
  game.current={start}
  const move=(e:PointerEvent)=>{const b=cv.getBoundingClientRect();const px=clamp((e.clientX-b.left)/Math.max(1,b.width),0,1);el.style.setProperty('--game-x',px*100+'%');el.style.setProperty('--game-y',clamp((e.clientY-b.top)/Math.max(1,b.height),0,1)*100+'%');if(mode==='play')target=px*W}
  const keydown=(e:KeyboardEvent)=>{if(mode==='play'&&['ArrowLeft','ArrowRight','a','d'].includes(e.key)){e.preventDefault();keys.add(e.key)}}
  const keyup=(e:KeyboardEvent)=>keys.delete(e.key)
  const blur=()=>keys.clear()
  const ro=new ResizeObserver(resize);ro.observe(el);resize()
  el.addEventListener('pointermove',move);window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);window.addEventListener('blur',blur)
  return()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();sprite.onload=null;el.removeEventListener('pointermove',move);window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);window.removeEventListener('blur',blur);game.current={start:()=>{}};void import('@/lib/sound').then(m=>m.setGameWorld(0,false))}
 },[])
 return <section ref={root} className={'pts-game404 pts-game-'+phase} aria-label="Секретна гра PTS" data-lenis-prevent>
  <canvas ref={canvas} className="pts-game-canvas" aria-hidden="true" onClick={()=>game.current.start()}/>
  {phase==='idle'&&<div className="pts-game-intro"><p>PTS COOPERATION / NEXT MOVE</p><h1>404<span>.</span></h1><h2>ХІД ЗА МЕЖІ ДОШКИ.</h2><p>Проведи курсором, щоб знайти прихований світ.</p><button type="button" onClick={()=>game.current.start()}>ПОЧАТИ ПАДІННЯ <ArrowIcon/></button><small>Керування: ← → або рух курсора / пальця</small></div>}
  {phase!=='idle'&&<div className="pts-game-hud"><span>{worlds[world].name}</span><span>РАХУНОК / {score}</span><span>РЕКОРД / {best}</span></div>}
  {phase==='end'&&<div className="pts-game-end"><p>{won?'CHECKMATE / 05':'GAME OVER'}</p><h2>{won?'ХІД ЗРОБЛЕНО.':'ЩЕ ОДИН ХІД?'}</h2><p>Рахунок: {score} · Рекорд: {best}</p><button type="button" onClick={()=>game.current.start()}>ГРАТИ ЩЕ <ArrowIcon/></button></div>}
  <TransitionLink href="/" className="pts-game-home">← НА ГОЛОВНУ</TransitionLink>
 </section>
}
