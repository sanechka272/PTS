'use client'
import {useEffect,useRef,useState} from 'react'
type Phase='idle'|'play'|'pause'|'lost'|'won'
type Rect={x:number;y:number;w:number;h:number}
type Coin={x:number;y:number;taken:boolean}
type Enemy=Rect&{min:number;max:number;dir:number;dead:boolean}
type World={name:string;sky:string;ground:Rect[];blocks:Rect[];coins:Coin[];enemies:Enemy[];length:number}
const W=384,H=216,GRAVITY=670,SPEED=105,JUMP=252
const stages=[
 {name:'IVORY CITY',sky:'#a6d8f2',gaps:[650,1120,1610],blocks:[180,385,770,990,1310,1500,1800],length:2080},
 {name:'RED CANYON',sky:'#e5a38a',gaps:[440,910,1450,1910],blocks:[150,570,800,1050,1290,1630,2060],length:2320},
 {name:'NIGHT CASTLE',sky:'#23304b',gaps:[380,800,1250,1710,2140],blocks:[145,520,990,1400,1880,2290],length:2520}
]
const overlap=(a:Rect,b:Rect)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y
function createWorld(n:number):World{
 const s=stages[n];let start=0;const ground:Rect[]=[]
 for(const gap of s.gaps){ground.push({x:start,y:184,w:gap-start,h:32});start=gap+57+n*5}
 ground.push({x:start,y:184,w:s.length-start,h:32})
 const blocks=s.blocks.map((x,i)=>({x,y:i%3===2?115:141,w:52,h:12}))
 const coins:Coin[]=[]
 for(const b of blocks)for(let i=0;i<3;i++)coins.push({x:b.x+10+i*16,y:b.y-16,taken:false})
 for(const g of ground)for(let x=g.x+80;x<g.x+g.w-35;x+=95)coins.push({x,y:161,taken:false})
 const enemies=ground.filter(g=>g.w>170).map((g,i)=>({x:g.x+g.w*.58,y:171,w:16,h:13,min:g.x+22,max:g.x+g.w-35,dir:i%2?1:-1,dead:false}))
 return {...s,ground,blocks,coins,enemies}
}
const record=()=>{try{return Number(localStorage.getItem('pts-pixel-record'))||0}catch{return 0}}
const save=(v:number)=>{const best=Math.max(v,record());try{localStorage.setItem('pts-pixel-record',String(best))}catch{}return best}
export default function PlatformGame(){
 const canvas=useRef<HTMLCanvasElement>(null),keys=useRef(new Set<string>())
 const command=useRef({start:()=>{},pause:()=>{}})
 const [phase,setPhase]=useState<Phase>('idle'),[hud,setHud]=useState({level:1,coins:0,score:0,lives:3}),[best,setBest]=useState(0)
 useEffect(()=>{
  const cv=canvas.current,ctx=cv?.getContext('2d');if(!cv||!ctx)return
  let world=createWorld(0),level=0,coins=0,score=0,lives=3,mode:Phase='idle',raf=0,last=0,clock=0,camera=0,grounded=false,jumpHeld=false,invincible=0,alive=true
  let p={x:32,y:160,w:13,h:21,vx:0,vy:0,dir:1}
  const sync=()=>setHud({level:level+1,coins,score,lives})
  const sound=(hit=false)=>{void import('@/lib/sound').then(m=>{if(alive)(hit?m.hitSound:m.coinSound)()})}
  const resetPlayer=()=>{p={x:32,y:160,w:13,h:21,vx:0,vy:0,dir:1};camera=0;grounded=false;invincible=1.5}
  const finish=(won:boolean)=>{mode=won?'won':'lost';setPhase(mode);setBest(save(score));keys.current.clear();sync()}
  const damage=(fall=false)=>{if(!fall&&invincible>0)return;lives--;sound(true);sync();if(lives<=0){finish(false);return}if(fall)resetPlayer();else{invincible=1.6;p.vy=-140;p.x=Math.max(0,p.x-p.dir*15)}}
  function draw(){
   if(!ctx)return;ctx.imageSmoothingEnabled=false;ctx.fillStyle=world.sky;ctx.fillRect(0,0,W,H)
   ctx.fillStyle=level===2?'#ede3cf':'#fff6d4';ctx.fillRect(302,23,28,28)
   for(let i=0;i<8;i++){const x=((i*109-camera*.25)%500+500)%500-50,y=26+i%3*22;ctx.fillStyle=level===2?'#53617b':'#edf5f1';ctx.fillRect(x,y+5,42,8);ctx.fillRect(x+8,y,23,12)}
   for(let i=0;i<9;i++){const x=((i*93-camera*.48)%600+600)%600-100;ctx.fillStyle=level===2?'#3b485d':'#819d83';ctx.beginPath();ctx.moveTo(x,184);ctx.lineTo(x+65,87+i%3*15);ctx.lineTo(x+135,184);ctx.fill()}
   ctx.save();ctx.translate(-Math.floor(camera),0)
   for(const g of world.ground){ctx.fillStyle='#262224';ctx.fillRect(g.x,g.y,g.w,g.h);ctx.fillStyle='#c92120';ctx.fillRect(g.x,g.y,g.w,4);for(let x=g.x;x<g.x+g.w;x+=16)for(let y=190;y<216;y+=13){ctx.fillStyle=((Math.floor(x/16)+Math.floor(y/13))%2?'#554a45':'#3a3332');ctx.fillRect(x,y,Math.min(15,g.x+g.w-x),12)}}
   for(const b of world.blocks){ctx.fillStyle='#71382f';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#d27f54';ctx.fillRect(b.x,b.y,b.w,2);for(let x=b.x+12;x<b.x+b.w;x+=13){ctx.fillStyle='#382923';ctx.fillRect(x,b.y+2,1,9)}}
   for(const c of world.coins){if(c.taken)continue;const cw=3+Math.abs(Math.sin(clock*5+c.x))*3;ctx.fillStyle='#765020';ctx.fillRect(c.x-cw-1,c.y-6,cw*2+2,12);ctx.fillStyle='#ffdc57';ctx.fillRect(c.x-cw,c.y-5,cw*2,10);ctx.fillStyle='#fff3b3';ctx.fillRect(c.x-1,c.y-3,2,6)}
   for(const e of world.enemies){if(e.dead)continue;ctx.fillStyle='#482a2b';ctx.fillRect(e.x+2,e.y,e.w-4,3);ctx.fillStyle='#8b4140';ctx.fillRect(e.x,e.y+3,e.w,8);ctx.fillStyle='#f4e2c6';ctx.fillRect(e.x+3,e.y+4,3,3);ctx.fillRect(e.x+10,e.y+4,3,3);ctx.fillStyle='#171717';ctx.fillRect(e.x,e.y+10,6,3);ctx.fillRect(e.x+10,e.y+10,6,3)}
   const goal=world.length-52;ctx.fillStyle='#262224';ctx.fillRect(goal,72,3,112);ctx.fillStyle='#e32020';ctx.fillRect(goal+3,74,28,19);ctx.fillStyle='#fff';ctx.font='bold 8px monospace';ctx.fillText('PTS',goal+6,86)
   if(invincible<=0||Math.floor(clock*10)%2===0){
    const x=Math.round(p.x),y=Math.round(p.y),stride=grounded&&Math.abs(p.vx)>5?Math.floor(clock*12)%2:0
    ctx.fillStyle='#1b1a1a';ctx.fillRect(x+2,y,9,4);ctx.fillStyle='#db211c';ctx.fillRect(x,y+3,13,4);ctx.fillStyle='#f0c6a4';ctx.fillRect(x+3,y+7,8,5);ctx.fillStyle='#202020';ctx.fillRect(x+(p.dir>0?9:3),y+8,2,2)
    ctx.fillStyle='#c71919';ctx.fillRect(x+1,y+12,11,5);ctx.fillStyle='#24252a';ctx.fillRect(x+2,y+16,9,4);ctx.fillRect(x+1,y+19,5,2+stride);ctx.fillRect(x+8,y+19,5,3-stride)
   }
   ctx.restore()
  }
  function step(dt:number){
   const k=keys.current,move=(k.has('right')?1:0)-(k.has('left')?1:0)
   p.vx=move*SPEED;if(move)p.dir=move
   const jump=k.has('jump');if(jump&&!jumpHeld&&grounded){p.vy=-JUMP;grounded=false}jumpHeld=jump
   const solid=[...world.ground,...world.blocks];p.x=Math.max(0,Math.min(world.length-p.w,p.x+p.vx*dt))
   for(const b of solid)if(overlap(p,b)){if(p.vx>0)p.x=b.x-p.w;else if(p.vx<0)p.x=b.x+b.w}
   const previousBottom=p.y+p.h;p.vy+=GRAVITY*dt;p.y+=p.vy*dt;grounded=false
   for(const b of solid)if(overlap(p,b)){if(p.vy>0&&previousBottom<=b.y+3){p.y=b.y-p.h;p.vy=0;grounded=true}else if(p.vy<0){p.y=b.y+b.h;p.vy=0}}
   invincible=Math.max(0,invincible-dt)
   if(p.y>H+35){damage(true);return}
   for(const c of world.coins)if(!c.taken&&overlap(p,{x:c.x-6,y:c.y-6,w:12,h:12})){c.taken=true;coins++;score+=100;sync();sound()}
   for(const e of world.enemies){if(e.dead)continue;e.x+=e.dir*(25+level*10)*dt;if(e.x<e.min||e.x>e.max){e.x=Math.max(e.min,Math.min(e.max,e.x));e.dir*=-1}if(overlap(p,e)){if(p.vy>0&&previousBottom<=e.y+5){e.dead=true;p.vy=-155;score+=200;sync();sound()}else damage()}}
   if(mode!=='play')return
   if(p.x>=world.length-58){score+=1000;if(level===stages.length-1){finish(true);return}level++;world=createWorld(level);resetPlayer();sync()}
   camera=Math.max(0,Math.min(world.length-W,p.x-W*.36))
  }
  function loop(t:number){if(!alive||mode!=='play')return;const dt=last?Math.min(.04,(t-last)/1000):0;last=t;clock+=dt;const count=Math.max(1,Math.ceil(dt/(1/120)));for(let i=0;i<count&&mode==='play';i++)step(dt/count);draw();if(mode==='play')raf=requestAnimationFrame(loop)}
  function start(){cancelAnimationFrame(raf);level=0;coins=0;score=0;lives=3;clock=0;world=createWorld(0);resetPlayer();keys.current.clear();jumpHeld=false;last=0;mode='play';setPhase(mode);sync();cv?.focus();raf=requestAnimationFrame(loop)}
  function pause(){if(mode==='play'){mode='pause';cancelAnimationFrame(raf);keys.current.clear();setPhase(mode)}else if(mode==='pause'){mode='play';last=0;setPhase(mode);cv?.focus();raf=requestAnimationFrame(loop)}}
  command.current={start,pause};setBest(record());draw()
  const map:Record<string,string>={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump'}
  const down=(e:KeyboardEvent)=>{if(mode!=='play')return;if(e.code==='Escape'){pause();return}if(map[e.code]&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();keys.current.add(map[e.code])}}
  const up=(e:KeyboardEvent)=>{if(map[e.code])keys.current.delete(map[e.code])}
  const blur=()=>{keys.current.clear();if(mode==='play')pause()}
  const visibility=()=>{if(document.hidden)blur()}
  window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);document.addEventListener('visibilitychange',visibility)
  return()=>{alive=false;cancelAnimationFrame(raf);keys.current.clear();window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);document.removeEventListener('visibilitychange',visibility)}
 },[])
 const control=(key:string,label:string,aria:string)=><button aria-label={aria} disabled={phase!=='play'} onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);keys.current.add(key)}} onPointerUp={()=>keys.current.delete(key)} onPointerCancel={()=>keys.current.delete(key)} onLostPointerCapture={()=>keys.current.delete(key)}>{label}</button>
 return <div className="pixel-game" data-lenis-prevent>
  <div className="pixel-hud"><span>РІВЕНЬ <b>{hud.level}/3</b></span><span>МОНЕТИ <b>{hud.coins}</b></span><span>ЖИТТЯ <b>{hud.lives}</b></span><span>РАХУНОК <b>{hud.score}</b></span><span>РЕКОРД <b>{best}</b></span></div>
  <div className="pixel-stage"><canvas ref={canvas} width={384} height={216} tabIndex={0} aria-label="Ігрове поле Pixel King"/>
   {phase!=='play'&&<div className="pixel-overlay"><small>PTS / PIXEL KING</small><h2>{phase==='won'?'CHECKMATE!':phase==='lost'?'GAME OVER':phase==='pause'?'ПАУЗА':'SUPER PIXEL KING'}</h2><p>{phase==='idle'?'Три світи. Збирай монети, перестрибуй прірви та ворогів.':phase==='pause'?'Гра призупинена.':'Рахунок: '+hud.score}</p><button onClick={()=>phase==='pause'?command.current.pause():command.current.start()}>{phase==='idle'?'ПОЧАТИ ГРУ':phase==='pause'?'ПРОДОВЖИТИ':'ГРАТИ ЩЕ'}</button></div>}
   {phase==='play'&&<button className="pixel-pause" aria-label="Пауза" onClick={()=>command.current.pause()}>Ⅱ</button>}
  </div>
  <div className="pixel-controls"><div>{control('left','←','Рух ліворуч')}{control('right','→','Рух праворуч')}</div>{control('jump','↑ СТРИБОК','Стрибок')}</div>
  <p className="pixel-help">Клавіатура: A / D або ← → · Space / ↑ — стрибок · Esc — пауза. На телефоні — кнопки під грою.</p>
 </div>
}
