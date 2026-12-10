'use client'
import {useRef,useState,useEffect,useCallback} from 'react'
import dynamic from 'next/dynamic'
import type {KingMotion} from './KingModel'
const KingModel=dynamic(()=>import('./KingModel'),{ssr:false})
import {gsap,useGSAP} from '@/lib/gsap'
import {websitePortfolio as sites} from '@/lib/website-portfolio'
import ProjectGallery from './ProjectGallery'
import './sites-award.css'

const angleStep=Math.PI*2*7/sites.length
const slides=sites.map((site,i)=>({id:site.slug,project:i,image:site.preview}))
const wrap=(n:number,m:number)=>((n%m)+m)%m
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n))

// Rasterized optical diffusion. Every sprite has a genuinely transparent
// perimeter; neither a CSS clip nor a rectangular background is involved.
type DiffusionPair={top:HTMLCanvasElement;bottom:HTMLCanvasElement}
function makeDiffusion(image:HTMLImageElement):DiffusionPair|null{
 if(!image.complete||!image.naturalWidth)return null
 const sample=document.createElement('canvas');sample.width=24;sample.height=16
 const sc=sample.getContext('2d',{willReadFrequently:true});if(!sc)return null
 try{sc.drawImage(image,0,0,24,16)
 const source=sc.getImageData(0,0,24,16).data
 const make=(top:boolean)=>{
  const canvas=document.createElement('canvas');canvas.width=192;canvas.height=96
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable')
  const data=ctx.createImageData(192,96)
  // Sample the leading edge in five bands. Preserve saturated highlights and
  // dark accents instead of averaging the entire screenshot into a grey blob.
  const palette=Array.from({length:5},(_,band)=>{
   let r=0,g=0,b=0,total=0
   for(let y=0;y<16;y++)for(let x=0;x<24;x++){
    const pos=(y*24+x)*4,cr=source[pos],cg=source[pos+1],cb=source[pos+2]
    const edgeWeight=Math.exp(-Math.pow((top?y:15-y)/5,2)*.8)
    const crossWeight=Math.exp(-Math.pow((x-(band+.5)*24/5)/3.5,2))
    const saturation=Math.max(cr,cg,cb)-Math.min(cr,cg,cb)
    const luminance=(cr+cg+cb)/3
    const weight=edgeWeight*crossWeight*(.2+saturation/100+(255-luminance)/255)
    r+=cr*weight;g+=cg*weight;b+=cb*weight;total+=weight
   }
   const rgb=[r/Math.max(total,.01),g/Math.max(total,.01),b/Math.max(total,.01)]
   const avg=(rgb[0]+rgb[1]+rgb[2])/3
   return rgb.map(v=>clamp(avg+(v-avg)*1.45,0,255))
  })
  for(let y=0;y<96;y++)for(let x=0;x<192;x++){
   const u=x/191,v=y/95
   const distance=(v-.5-(.035*Math.sin(u*Math.PI)))/(.12+.10*u)
   // A tapered Gaussian with smooth zero-alpha boundaries on all four sides.
   const entry=1-Math.exp(-Math.pow(u/.105,2))
   const exit=Math.pow(Math.max(0,1-u),2.15)
   const rim=Math.pow(Math.sin(Math.PI*v),2)
   const alpha=entry*exit*Math.exp(-distance*distance*1.15)*rim
   const band=clamp((v-.25)*8,0,3.999)
   const i=Math.floor(band),t=band-i,p=(y*192+x)*4
   for(let k=0;k<3;k++)data.data[p+k]=Math.round(palette[i][k]*(1-t)+palette[i+1][k]*t)
   data.data[p+3]=Math.round(255*alpha)
  }
  ctx.putImageData(data,0,0);return canvas
 }
 return {top:make(true),bottom:make(false)}
 }catch{return null}
}

// Warm only a handful of origins after actual user intent, never preload the full portfolio.
const warmedOrigins=new Set<string>()
function warmProject(url:string){
 try{const origin=new URL(url).origin;if(!origin.startsWith('https://')||warmedOrigins.has(origin)||warmedOrigins.size>=4)return
  warmedOrigins.add(origin);const link=document.createElement('link');link.rel='preconnect';link.href=origin;document.head.appendChild(link)
 }catch{}
}

function ChessFigure(){return <svg className="ref-figure-svg" viewBox="0 0 400 760" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="ref-stone" x1="0" y1="0" x2="1" y2=".18"><stop stopColor="#080808"/><stop offset=".15" stopColor="#3a3936"/><stop offset=".28" stopColor="#6d6962"/><stop offset=".42" stopColor="#1e1e1d"/><stop offset=".74" stopColor="#090909"/><stop offset=".91" stopColor="#302c29"/><stop offset="1" stopColor="#0a0a0a"/></linearGradient>
  <linearGradient id="ref-edge" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#64615b"/><stop offset=".22" stopColor="#282726"/><stop offset=".64" stopColor="#090909"/><stop offset="1" stopColor="#30302e"/></linearGradient>
  <linearGradient id="ref-red" x1="0" x2="1" y1="0" y2=".5"><stop stopColor="#470704"/><stop offset=".24" stopColor="#f02a21"/><stop offset=".42" stopColor="#a91109"/><stop offset=".75" stopColor="#590804"/><stop offset="1" stopColor="#e82a1e"/></linearGradient>
  <radialGradient id="ref-top"><stop stopColor="#6c6862"/><stop offset=".55" stopColor="#2e2c29"/><stop offset="1" stopColor="#101010"/></radialGradient>
 </defs>
 <g stroke="#161514" strokeWidth="1.3" strokeLinejoin="round">
  <path d="M165 30L197 16 230 30 230 82 286 82 302 100 286 131 230 131 230 190 165 190 165 131 110 131 94 109 110 82 165 82Z" fill="url(#ref-stone)"/>
  <path d="M165 30L197 16 230 30 210 42 181 42Z" fill="#77736e"/>
  <path d="M110 82L165 82 165 94 101 100Z M230 82L286 82 302 100 240 94Z" fill="#6e6b63"/>
  <path d="M105 184Q197 151 295 184L276 230Q257 265 224 274L176 274Q138 262 122 229Z" fill="url(#ref-stone)"/>
  <ellipse cx="200" cy="184" rx="95" ry="24" fill="url(#ref-top)"/>
  <path d="M124 241Q200 260 276 241L287 260Q288 279 267 288Q200 308 133 288Q111 278 113 260Z" fill="url(#ref-edge)"/>
  <path d="M163 294Q200 302 237 294L232 356Q225 437 262 493L291 543Q205 573 109 543L138 493Q175 437 168 356Z" fill="url(#ref-stone)"/>
  <path d="M178 310Q183 410 153 479" stroke="#8b857c" strokeOpacity=".38" strokeWidth="3" fill="none"/>
  <ellipse cx="200" cy="540" rx="94" ry="26" fill="url(#ref-top)"/>
  <path d="M101 543Q200 570 299 543L313 572Q320 587 300 600Q200 626 100 600Q80 587 87 572Z" fill="url(#ref-stone)"/>
  <ellipse cx="200" cy="601" rx="112" ry="27" fill="url(#ref-edge)"/>
  <path d="M83 597Q200 625 317 597L334 635Q340 655 317 663Q200 695 83 663Q60 655 66 635Z" fill="url(#ref-stone)"/>
  <path d="M67 654Q200 690 333 654L350 684Q355 706 332 717Q200 751 68 717Q45 706 50 684Z" fill="url(#ref-red)" stroke="#6b120d"/>
  <ellipse cx="200" cy="718" rx="131" ry="24" fill="#590905"/>
  <path d="M64 680Q200 714 336 680" fill="none" stroke="#ff5143" strokeOpacity=".52" strokeWidth="3"/>
 </g>
 </svg>}

export default function SiteOrbit(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),figure=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),gallery=useRef<HTMLDivElement>(null)
 const kingMotion=useRef<KingMotion>({yaw:.28,roll:-.10,pitch:.035})
 const kingControl=useRef<HTMLButtonElement>(null)
 const [modelEnabled,setModelEnabled]=useState(false),[modelReady,setModelReady]=useState(false),[modelFailed,setModelFailed]=useState(false)
 const onModelReady=useCallback(()=>setModelReady(true),[])
 const onModelFailure=useCallback(()=>{setModelFailed(true);setModelReady(false)},[])
 const [selected,setSelected]=useState<number|null>(null),[focused,setFocused]=useState(0),[floating,setFloating]=useState(false)
 const actions=useRef({choose:(_i:number)=>{},gravity:(_v:boolean)=>{},step:(_dir:number)=>{}})
 const clickRect=useRef<DOMRect|null>(null)
 const blocked=useRef(false),modal=useRef(false),previousFocus=useRef<HTMLElement|null>(null)
 const closeAnimation=useRef<Animation|null>(null)
 const closeProject=useCallback(()=>{
  const d=dialog.current;if(!d?.open||closeAnimation.current)return
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setSelected(null);return}
  d.dataset.closing='true'
  const anim=d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(12px) scale(.965)'}],{duration:280,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'})
  closeAnimation.current=anim
  anim.onfinish=()=>{closeAnimation.current=null;setSelected(null)}
  anim.oncancel=()=>{closeAnimation.current=null;delete d.dataset.closing}
 },[])
 useEffect(()=>()=>{closeAnimation.current?.cancel()},[])
 useEffect(()=>{
  const html=document.documentElement
  html.classList.toggle('pts-zero-gravity',floating)
  void import('@/lib/sound').then(m=>m.setSoundGravity(floating))
  return()=>{html.classList.remove('pts-zero-gravity');void import('@/lib/sound').then(m=>m.setSoundGravity(false))}
 },[floating])
 useEffect(()=>{
  const d=dialog.current;if(!d)return
  let animation:Animation|undefined
  if(selected!==null){
   modal.current=true
   previousFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null
   if(!d.open){delete d.dataset.closing;d.showModal();d.querySelector<HTMLElement>('.ref-project-heading')?.focus({preventScroll:true})
    const from=clickRect.current;clickRect.current=null
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
     const bounds=d.getBoundingClientRect()
     const x=from?clamp((from.left+from.width/2-bounds.left)/Math.max(1,bounds.width)*100,12,88):50
     const y=from?clamp((from.top+from.height/2-bounds.top)/Math.max(1,bounds.height)*100,12,88):50
     d.style.transformOrigin=x+'% '+y+'%'
     animation=d.animate([{opacity:0,transform:'translateY(22px) scale(.91)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.16,1,.3,1)'})
    }
   }
   if(gallery.current)gallery.current.scrollTop=0
  }else{
   modal.current=false
   if(d.open)d.close()
   delete d.dataset.closing;d.getAnimations().forEach(a=>a.cancel());d.style.transformOrigin=''
   previousFocus.current?.focus({preventScroll:true})
  }
  return()=>animation?.cancel()
 },[selected])
 useGSAP(()=>{
  const el=root.current,area=stage.current
  if(!el||!area)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('ref-orbit-live')
   const nav=navigator as Navigator&{deviceMemory?:number}
   const mobile=window.matchMedia('(max-width:768px)').matches
   const capable=(nav.hardwareConcurrency||8)>=(mobile?6:4)&&(nav.deviceMemory||8)>=(mobile?4:4)
   setModelEnabled(capable)
   const cards=Array.from(area.querySelectorAll<HTMLElement>('.ref-orbit-card'))
   const diffusion=area.querySelector<HTMLCanvasElement>('.ref-orbit-diffusion')
   const light=diffusion?.getContext('2d')
   const previews=cards.map(card=>card.querySelector<HTMLImageElement>('img'))
   const sprites=new Map<HTMLImageElement,DiffusionPair>()
   const spriteFor=(i:number)=>{
    const image=previews[i];if(!image)return null
    const cached=sprites.get(image);if(cached)return cached
    const result=makeDiffusion(image);if(result)sprites.set(image,result);return result
   }
   let lightScale=1
   const setters=cards.map(c=>({x:gsap.quickSetter(c,'x','px'),y:gsap.quickSetter(c,'y','px'),scale:gsap.quickSetter(c,'scale'),ry:gsap.quickSetter(c,'rotationY','deg'),r:gsap.quickSetter(c,'rotation','deg'),opacity:gsap.quickSetter(c,'opacity'),z:gsap.quickSetter(c,'zIndex')}))
   const fx=figure.current?gsap.quickSetter(figure.current,'x','px'):null,fy=figure.current?gsap.quickSetter(figure.current,'y','px'):null
   let w=0,h=0,position=.045,target=.045,twist=.95,twistTarget=.95,phase=0,free=false,visible=true,disposed=false,drag=false,active=-1
   let velocity=0,angularVelocity=0,lastWheel=0,lastInteraction=0,drift=0,pointerX=0,pointerY=0,spinX=0,spinY=0,spinZ=0,frameCount=0,frameSum=0,frameWorst=0,kingX=0,kingY=0
   let pointer:{id:number;x:number;y:number;lastX:number;lastY:number;time:number;touch:boolean}|null=null
   let inspect:{id:number;x:number;y:number;distance:number}|null=null,manualYaw=0,manualPitch=0,wantYaw=0,wantPitch=0,returnAt=0,hoverKing=false
   const control=kingControl.current
   const step=.155
   const span=slides.length*step
   const draw=()=>{
    if(light&&w&&h){light.setTransform(lightScale,0,0,lightScale,0,0);light.clearRect(0,0,w,h)}
    let best=-1,bestScore=-Infinity
    cards.forEach((card,i)=>{
     const vertical=wrap(i*step-position+span/2,span)-span/2
     const a=i*angleStep-position*angleStep/step+twist
     const depth=Math.cos(a),side=Math.sin(a)
     const front=(depth+1)/2
     const compact=w<=768
     const radius=w*(compact?.265:.355)
     const x=side*radius*(.85+front*.2)+drift*Math.sin(phase*.65+i*2.4)*w*(compact?.025:.12)
     const y=compact
      ? vertical*h*1.45+front*h*.07-h*.035+Math.sin(a*2)*h*.012+drift*Math.cos(phase*.5+i*1.7)*h*.025
      : vertical*h*1.16+Math.sin(a*2)*h*.023+drift*Math.cos(phase*.5+i*1.7)*h*.12
     // Fit the whole card, including its perspective, within the safe stage.
     const cardScale=compact?.80+front*.24:.72+front*.42
     const halfCard=compact?Math.min(210,Math.max(108,w*.38))*.625*cardScale*.55:0
     const clearance=h*.5-Math.abs(y)-halfCard-8
     const opacity=compact?clamp(clearance/Math.max(12,h*.075),0,1):clamp((.76-Math.abs(vertical))/.16,0,1)
     const s=setters[i]
     const edgeY=clamp((Math.abs(y)/Math.max(1,h)-(compact?.17:.22))/(compact?.18:.20),0,1)
     // Only illuminate a card when its outer edge meets the virtual room wall.
     // The light starts at that card, grows tangentially and dissolves before
     // its sprite boundary. No screen-wide sheets of colour.
     if(light&&w&&h&&opacity>.08){
      const cw=(compact?clamp(w*.38,108,210):clamp(w*.20,140,425))*cardScale
      const ch=cw*.625
      const signY=y<0?-1:1,signX=x<0?-1:1
      const pole=clamp((Math.abs(y)+ch*.48-h*.33)/(h*.16),0,1)
      const sideEdge=clamp((Math.abs(x)+cw*.42-w*.405)/(w*.095),0,1)
      const intensity=Math.max(pole,sideEdge*.34)*opacity*(.45+front*.55)
      if(intensity>.035){
       const pair=spriteFor(i)
       if(pair){
        const onPole=pole>=sideEdge*.34
        const px=w*.5+x+signX*cw*(onPole?.13:.36)
        const py=h*.5+y+signY*ch*(onPole?.44:.10)
        const length=compact?clamp(cw*1.1,74,170):clamp(cw*(onPole?1.5:1.05),125,w*.30)
        const thickness=compact?clamp(ch*.95,30,76):clamp(ch*(onPole?.78:.58),48,135)
        const angle=Math.atan2(signY*(onPole?.19:.13),signX)
        light.save()
        light.translate(px,py);light.rotate(angle)
        light.globalAlpha=intensity*(compact?.72:.90)
        light.drawImage(signY<0?pair.top:pair.bottom,-length*.10,-thickness*.5,length,thickness)
        light.restore()
       }
      }
     }
     if(opacity===0){if(card.style.visibility!=='hidden'){card.style.visibility='hidden';card.style.pointerEvents='none';card.tabIndex=-1}return}
     if(card.style.visibility==='hidden')card.style.visibility='visible'
     s.x(x);s.y(y);s.scale(cardScale);s.ry(-side*(compact?36:73));s.r(compact?-side*2:-side*4+vertical*8);s.opacity(opacity*(compact?.76+front*.24:.48+front*.52));card.style.setProperty('--orbit-depth',String(compact?.87+front*.13:.67+front*.33));card.style.setProperty('--orbit-bend',(-Math.sign(y)*edgeY*(compact?0:19))+'deg');s.z(Math.round(100+depth*75))
     const hit=opacity>.4&&(compact||depth>-.25)
     const pe=hit?'auto':'none',tab=hit?0:-1
     if(card.style.pointerEvents!==pe)card.style.pointerEvents=pe
     if(card.tabIndex!==tab)card.tabIndex=tab
     const score=depth-Math.abs(vertical)*2.2
     if(hit&&score>bestScore){bestScore=score;best=slides[i].project}
    })
    if(best>=0&&best!==active){active=best;setFocused(best)}
    // The king is an anchor, not a second carousel. Keep all movement bounded.
    const momentum=clamp((target-position)*.55,-.045,.045)
    const motionEase=.065
    kingX+=(pointerX*3.5-kingX)*motionEase
    kingY+=(pointerY*3+Math.sin(phase*.55)*3-momentum*14-kingY)*motionEase
    fx?.(kingX);fy?.(kingY)
    const roll=-.10+Math.sin(phase*.38)*.009+momentum*.25+drift*Math.sin(phase*.24)*.06
    const yaw=.28+Math.sin(phase*.25)*.035+pointerX*(hoverKing?.20:.065)+drift*Math.sin(phase*.19)*.16+manualYaw
    const pitch=.035+pointerY*(hoverKing?.13:.035)+drift*Math.cos(phase*.22)*.06+manualPitch
    const motion=kingMotion.current
    const changed=Math.abs(motion.yaw-yaw)+Math.abs(motion.roll-roll)+Math.abs(motion.pitch-pitch)>.0001
    motion.yaw=yaw;motion.roll=roll;motion.pitch=pitch
    motion.cards=cards.map((card,i)=>{const v=wrap(i*step-position+span/2,span)-span/2;const a=i*angleStep-position*angleStep/step+twist;return {src:slides[i].image,x:Math.sin(a)*2.8+drift*Math.sin(phase*.65+i*2.4)*1.1,y:-v*8-Math.sin(a*2)*.16-drift*Math.cos(phase*.5+i*1.7)*.9,z:Math.cos(a)*2.8,visible:card.style.visibility!=='hidden'}})
    figure.current?.style.setProperty('--king-roll',roll+'rad')
    if(changed)motion.requestRender?.()
   }
   cards.forEach(c=>gsap.set(c,{xPercent:-50,yPercent:-50,force3D:true,transformOrigin:'center'}))
   const header=document.querySelector<HTMLElement>('header.header')??document.querySelector<HTMLElement>('header')
   const syncSafeArea=()=>{
    if(!window.matchMedia('(max-width:768px)').matches){el.style.removeProperty('--orbit-header-space');return}
    const top=el.getBoundingClientRect().top
    const bottom=header?.getBoundingClientRect().bottom??64
    el.style.setProperty('--orbit-header-space',Math.max(0,Math.ceil(bottom-top))+'px')
   }
   const resize=()=>{syncSafeArea();w=area.clientWidth;h=area.clientHeight
    if(diffusion){lightScale=w<=768?.75:Math.min(1.25,window.devicePixelRatio||1);diffusion.width=Math.max(1,Math.round(w*lightScale));diffusion.height=Math.max(1,Math.round(h*lightScale))}
    draw()}
   const ro=new ResizeObserver(resize);ro.observe(area);if(header)ro.observe(header);resize()
   window.addEventListener('resize',resize,{passive:true})
   const io=new IntersectionObserver(e=>{visible=!!e[0]?.isIntersecting});io.observe(area)
   const normalize=()=>{
    if(Math.abs(position)>span*8&&Math.abs(target-position)<span){
     const shift=Math.trunc(position/span)*span;position-=shift;target-=shift
     // Preserve azimuth when rebasing the repeating helix.
     // An integer number of helix turns means the azimuth is unchanged.
    }
   }
   const wheel=(e:WheelEvent)=>{
    if(modal.current||dialog.current?.open||e.ctrlKey||e.metaKey||!e.cancelable||(e.target instanceof Element&&e.target.closest('.ref-featured,.ref-project-dialog')))return
    e.preventDefault();e.stopPropagation()
    const now=performance.now(),factor=e.deltaMode===1?16:e.deltaMode===2?h:1
    const dy=e.deltaY*factor,dx=e.deltaX*factor
    const dt=clamp((now-lastWheel)/1000,.012,.08)
    const v=dy/Math.max(h,480)*.86,a=dx/Math.max(w,480)*3.5
    target+=v;twistTarget+=a
    velocity=now-lastWheel>160?0:velocity*.65+v/dt*.35
    angularVelocity=now-lastWheel>160?0:angularVelocity*.65+a/dt*.35
    lastWheel=now;lastInteraction=now
   }
   const begin=(id:number,x:number,y:number,touch:boolean)=>{
    if(modal.current||dialog.current?.open||pointer)return
    const now=performance.now()
    blocked.current=false;velocity=0;angularVelocity=0;lastWheel=0;lastInteraction=now
    target=position;twistTarget=twist
    pointer={id,x,y,lastX:x,lastY:y,time:now,touch}
   }
   const advance=(id:number,x:number,y:number,touch:boolean)=>{
    const p=pointer;if(!p||id!==p.id||p.touch!==touch||modal.current)return false
    if(!drag&&Math.hypot(x-p.x,y-p.y)<(touch?5:7))return false
    if(!drag){drag=true;blocked.current=true;area.dataset.dragging='true';if(!touch){try{area.setPointerCapture(id)}catch{}}}
    const now=performance.now(),dt=clamp((now-p.time)/1000,.012,.08)
    // Vertical swipes browse projects; horizontal swipes rotate the orbit.
    const v=-(y-p.lastY)/Math.max(h,touch?320:480)*(touch?1.35:1.1)
    const a=-(x-p.lastX)/Math.max(w,touch?280:480)*(touch?3.1:4.5)
    target+=v;twistTarget+=a;velocity=velocity*.5+v/dt*.5;angularVelocity=angularVelocity*.5+a/dt*.5
    p.lastX=x;p.lastY=y;p.time=now;lastInteraction=now
    return true
   }
   const finish=(id:number,touch:boolean,cancelled=false)=>{
    const p=pointer;if(!p||p.id!==id||p.touch!==touch)return false
    const wasDragging=drag
    if(drag&&!cancelled&&performance.now()-p.time<120){target+=clamp(velocity*.13,-.25,.25);twistTarget+=clamp(angularVelocity*.13,-.65,.65)}
    velocity=0;angularVelocity=0;pointer=null;drag=false;lastInteraction=performance.now();delete area.dataset.dragging
    if(!touch&&area.hasPointerCapture(id))area.releasePointerCapture(id)
    if(cancelled)blocked.current=false
    return wasDragging
   }
   const down=(e:PointerEvent)=>{
    if(e.pointerType==='touch'||!e.isPrimary||e.button!==0||(e.target instanceof Element&&e.target.closest('button')))return
    begin(e.pointerId,e.clientX,e.clientY,false)
   }
   const move=(e:PointerEvent)=>{const bounds=area.getBoundingClientRect();pointerX=clamp((e.clientX-bounds.left)/Math.max(1,w)*2-1,-1,1);pointerY=clamp((e.clientY-bounds.top)/Math.max(1,h)*2-1,-1,1);if(e.pointerType!=='touch'&&advance(e.pointerId,e.clientX,e.clientY,false)&&e.cancelable)e.preventDefault()}
   const end=(e:PointerEvent)=>{if(e.pointerType!=='touch')finish(e.pointerId,false,e.type==='pointercancel')}
   // Use native Touch Events on mobile instead of relying on 3D pointer capture in WebKit.
   const touchStart=(e:TouchEvent)=>{
    if(e.target instanceof Element&&e.target.closest('.ref-king-control'))return
    if(e.touches.length!==1){if(pointer?.touch)finish(pointer.id,true,true);return}
    const t=e.changedTouches[0];if(t)begin(t.identifier,t.clientX,t.clientY,true)
   }
   const touchMove=(e:TouchEvent)=>{
    if(inspect)return
    const p=pointer;if(!p?.touch||e.touches.length!==1)return
    const t=Array.from(e.touches).find(t=>t.identifier===p.id)
    if(t&&advance(t.identifier,t.clientX,t.clientY,true)&&e.cancelable)e.preventDefault()
   }
   const touchEnd=(e:TouchEvent)=>{
    if(inspect)return
    const p=pointer;if(!p?.touch)return
    const t=Array.from(e.changedTouches).find(t=>t.identifier===p.id)
    if(t&&finish(t.identifier,true,e.type==='touchcancel')&&e.cancelable)e.preventDefault()
   }
   const key=(e:KeyboardEvent)=>{
    if(modal.current||dialog.current?.open||e.target instanceof HTMLButtonElement||(e.target instanceof Element&&e.target.closest('.ref-project-dialog')))return
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();target+=(e.key==='ArrowDown'?1:-1)*step;lastInteraction=performance.now()}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();twistTarget+=(e.key==='ArrowRight'?1:-1)*.8;lastInteraction=performance.now()}
   }
   // Separate controls: dragging the figure rotates only the model, never the helix.
   const resetKing=()=>{wantYaw=manualYaw+Math.atan2(Math.sin(-manualYaw),Math.cos(-manualYaw));wantPitch=0;returnAt=0}
   const inspectDown=(e:PointerEvent)=>{
    if(!control||!e.isPrimary||e.button!==0||modal.current)return
    e.stopPropagation();e.preventDefault();control.focus({preventScroll:true})
    inspect={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0}
    wantYaw=manualYaw;wantPitch=manualPitch;returnAt=0
    control.dataset.dragging='true'
    try{control.setPointerCapture(e.pointerId)}catch{}
   }
   const inspectMove=(e:PointerEvent)=>{
    if(!inspect||inspect.id!==e.pointerId)return
    e.stopPropagation();if(e.cancelable)e.preventDefault()
    const dx=e.clientX-inspect.x,dy=e.clientY-inspect.y
    inspect.distance+=Math.hypot(dx,dy);inspect.x=e.clientX;inspect.y=e.clientY
    wantYaw+=dx*.014;wantPitch=clamp(wantPitch+dy*.009,-.48,.48)
   }
   const inspectEnd=(e:PointerEvent)=>{
    if(!inspect||inspect.id!==e.pointerId)return
    e.stopPropagation()
    const tap=inspect.distance<5&&e.type==='pointerup'
    inspect=null
    if(control){delete control.dataset.dragging;if(control.hasPointerCapture(e.pointerId))control.releasePointerCapture(e.pointerId)}
    if(tap)wantYaw+=Math.PI/2
    returnAt=performance.now()+1100
   }
   const inspectEnter=()=>{hoverKing=true}
   const inspectLeave=()=>{hoverKing=false}
   const inspectKey=(e:KeyboardEvent)=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' ','Escape'].includes(e.key))return
    e.preventDefault();e.stopPropagation()
    if(e.key==='Escape'){resetKing();return}
    if(e.key==='ArrowLeft')wantYaw-=Math.PI/6
    else if(e.key==='ArrowRight')wantYaw+=Math.PI/6
    else if(e.key==='ArrowUp')wantPitch=clamp(wantPitch-.14,-.48,.48)
    else if(e.key==='ArrowDown')wantPitch=clamp(wantPitch+.14,-.48,.48)
    else wantYaw+=Math.PI/2
    returnAt=performance.now()+1500
   }
   control?.addEventListener('pointerdown',inspectDown);control?.addEventListener('pointermove',inspectMove,{passive:false});control?.addEventListener('pointerup',inspectEnd);control?.addEventListener('pointercancel',inspectEnd);control?.addEventListener('lostpointercapture',inspectEnd);control?.addEventListener('pointerenter',inspectEnter);control?.addEventListener('pointerleave',inspectLeave);control?.addEventListener('keydown',inspectKey)
   actions.current={choose:i=>setSelected(i),gravity:v=>{free=v;setFloating(v)},step:dir=>{const next=wrap((active<0?0:active)+dir,slides.length);target=position+wrap(next*step-position+span/2,span)-span/2;const azimuth=next*angleStep-target*angleStep/step+twist;twistTarget=twist+Math.atan2(Math.sin(-azimuth),Math.cos(-azimuth));lastInteraction=performance.now()}}
   let lastDraw=0
   const tick=(_t:number,delta:number)=>{
    if(disposed||!visible||document.hidden||modal.current||dialog.current?.open)return
    const dt=Math.min(delta,50)/1000,now=performance.now()
    if(returnAt&&now>=returnAt&&!inspect)resetKing()
    const inspectEase=1-Math.exp(-dt*(inspect?22:7));manualYaw+=(wantYaw-manualYaw)*inspectEase;manualPitch+=(wantPitch-manualPitch)*inspectEase
    if(!inspect&&!returnAt&&Math.abs(manualYaw-wantYaw)<.001&&Math.abs(manualYaw)>Math.PI){manualYaw=wantYaw=0}
    phase+=dt;drift+=(Number(free)-drift)*(1-Math.exp(-dt*2.5));if(free){spinX+=dt*.22;spinY+=dt*.31;spinZ+=dt*.16}else{spinX=.17;spinY=.42+phase*.28;spinZ=-.44}
    frameCount++;frameSum+=delta;frameWorst=Math.max(frameWorst,delta);if(frameCount>=120){el.dataset.frameMs=(frameSum/frameCount).toFixed(2);el.dataset.frameMaxMs=frameWorst.toFixed(2);frameCount=0;frameSum=0;frameWorst=0}
    if(!pointer&&now-lastWheel>90&&now-lastWheel<260){target+=clamp(velocity,-1.5,1.5)*dt*.12;twistTarget+=clamp(angularVelocity,-3,3)*dt*.12;velocity*=.88;angularVelocity*=.88}
    // Resume gentle autonomous rotation only after manual interaction has ended.
    if(!pointer&&!inspect&&!hoverKing&&now-lastInteraction>1600&&!area.matches(':focus-within')){
     target+=dt*(w<=768?(free?.020:.007):(free?.027:.012));twistTarget+=dt*(w<=768?(free?.14:.055):(free?.19:.085))
    }
    const a=1-Math.exp(-dt*(drag?20:8))
    position+=(target-position)*a;twist+=(twistTarget-twist)*a
    normalize()
    const moving=drag||now-lastInteraction<320||Math.abs(target-position)>.0005||Math.abs(twistTarget-twist)>.001
    if(!capable&&!moving&&now-lastDraw<32)return
    lastDraw=now;draw()
   }
   el.addEventListener('wheel',wheel,{capture:true,passive:false})
   area.addEventListener('pointerdown',down);area.addEventListener('pointermove',move,{passive:false});area.addEventListener('pointerup',end);area.addEventListener('pointercancel',end);area.addEventListener('lostpointercapture',end);el.addEventListener('keydown',key)
   area.addEventListener('touchstart',touchStart,{passive:true});area.addEventListener('touchmove',touchMove,{passive:false});area.addEventListener('touchend',touchEnd,{passive:false});area.addEventListener('touchcancel',touchEnd,{passive:false})
   gsap.ticker.add(tick);draw()
   return()=>{disposed=true;ro.disconnect();io.disconnect();window.removeEventListener('resize',resize);el.style.removeProperty('--orbit-header-space');gsap.ticker.remove(tick);control?.removeEventListener('pointerdown',inspectDown);control?.removeEventListener('pointermove',inspectMove);control?.removeEventListener('pointerup',inspectEnd);control?.removeEventListener('pointercancel',inspectEnd);control?.removeEventListener('lostpointercapture',inspectEnd);control?.removeEventListener('pointerenter',inspectEnter);control?.removeEventListener('pointerleave',inspectLeave);control?.removeEventListener('keydown',inspectKey);el.removeEventListener('wheel',wheel,true);area.removeEventListener('pointerdown',down);area.removeEventListener('pointermove',move);area.removeEventListener('pointerup',end);area.removeEventListener('pointercancel',end);area.removeEventListener('lostpointercapture',end);area.removeEventListener('touchstart',touchStart);area.removeEventListener('touchmove',touchMove);area.removeEventListener('touchend',touchEnd);area.removeEventListener('touchcancel',touchEnd);el.removeEventListener('keydown',key);el.classList.remove('ref-orbit-live');setModelEnabled(false);setModelReady(false);delete area.dataset.dragging;cards.forEach(c=>{c.removeAttribute('tabindex');c.style.pointerEvents='';c.style.visibility='';c.style.transform='';c.style.opacity='';c.style.zIndex=''});actions.current={choose:i=>setSelected(i),gravity:v=>setFloating(v),step:()=>{}}}
  })
  return()=>mm.revert()
 },{scope:root})
 const project=selected!==null?sites[selected]:null
 const warmTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const cancelWarm=()=>{if(warmTimer.current!==null){clearTimeout(warmTimer.current);warmTimer.current=null}}
 const scheduleWarm=(url:string)=>{cancelWarm();warmTimer.current=setTimeout(()=>warmProject(url),220)}
 useEffect(()=>()=>{if(warmTimer.current!==null)clearTimeout(warmTimer.current)},[])
 return <section ref={root} className="ref-orbit" aria-label="Портфоліо сайтів" data-lenis-prevent>
  <h1 className="ref-sr-only">Наші сайти — PTS Cooperation</h1>
  <div className="ref-orbit-stage" ref={stage}>
   <canvas className="ref-orbit-diffusion" aria-hidden="true"/>
   <div className="ref-figure" ref={figure}>
    <div className={'ref-king-fallback'+(modelReady?' is-hidden':'')}><img className="ref-brand-king" src="/art/checkmate-king.svg" alt="" decoding="async"/></div>
    {modelEnabled&&!modelFailed&&<div className={"ref-king-canvas"+(modelReady?" is-ready":"")} aria-hidden="true"><KingModel motion={kingMotion} onReady={onModelReady} onFailure={onModelFailure}/></div>}
    <button ref={kingControl} type="button" className="ref-king-control" disabled={!modelReady||modelFailed} aria-label="Обертати 3D-короля. Перетягніть або використовуйте клавіші зі стрілками." title="Перетягніть, щоб обертати"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12a9 4.5 0 1 0 18 0M3 12a9 4.5 0 0 1 18 0m-3-3 3 3 2-3M5 15l-2-3-2 3"/></svg>360° / DRAG</span></button>
   </div>
   {slides.map((slide,i)=>{const p=sites[slide.project];return <a key={slide.id} className="ref-orbit-card" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={'Переглянути '+p.name} onPointerEnter={e=>{if(e.pointerType==='mouse')scheduleWarm(p.url)}} onPointerLeave={cancelWarm} onFocus={()=>scheduleWarm(p.url)} onBlur={cancelWarm} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(blocked.current){blocked.current=false;return}cancelWarm();warmProject(p.url);clickRect.current=e.currentTarget.getBoundingClientRect();setSelected(slide.project)}}>{slide.image?<img src={slide.image} alt={'Сайт '+p.name} width={640} height={400} draggable={false} decoding="async" loading="lazy"/>:<div className="ref-portfolio-no-preview"><strong>{p.name}</strong><span>ВЕБСАЙТ ↗</span></div>}<span className="ref-card-label"><span>{p.name} ↗</span></span></a>})}
  </div>
  <aside className="ref-left-note"><span>PTS / SELECTED CLIENTS</span><div>{sites.length} <b>ПРОЄКТІВ</b></div></aside>
  <aside className="ref-featured"><p><i/> ПРОЄКТИ / {sites.length} <span className="ref-current-count">{String(focused+1).padStart(2,'0')}/{sites.length}</span></p>{sites.map((p,i)=><button type="button" key={p.slug} onMouseEnter={()=>scheduleWarm(p.url)} onMouseLeave={cancelWarm} onFocus={()=>scheduleWarm(p.url)} onBlur={cancelWarm} onClick={()=>{cancelWarm();warmProject(p.url);setSelected(i)}} className={focused===i?'is-current':''}>{p.name}</button>)}</aside>
  <div className="ref-bottom-left">СКРОЛ / ПЕРЕТЯГУВАННЯ <span>↕ ↔</span><span className="ref-mobile-count">ПРОЄКТИ / {String(focused+1).padStart(2,'0')} / {sites.length}</span></div>
  <div className="ref-mobile-project-nav" aria-label="Навігація портфоліо">
   <button type="button" className="ref-mobile-arrow" aria-label="Попередній проєкт" onClick={()=>actions.current.step(-1)}>←</button>
   <button type="button" className="ref-mobile-project-open" onClick={()=>{cancelWarm();warmProject(sites[focused].url);setSelected(focused)}}><span>{String(focused+1).padStart(2,'0')} / {sites.length}</span><strong>{sites[focused].name} ↗</strong></button>
   <button type="button" className="ref-mobile-arrow" aria-label="Наступний проєкт" onClick={()=>actions.current.step(1)}>→</button>
  </div>
  <button type="button" className="ref-gravity" aria-pressed={floating} onClick={()=>actions.current.gravity(!floating)}>ZERO GRAVITY <span className={floating?'is-on':''}><i/></span></button>
  <nav className="ref-accessible-links" aria-label="Усі 20 сайтів портфоліо"><ol>{sites.map((site,i)=><li key={site.slug}><a href={site.url} target="_blank" rel="noopener noreferrer" onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();setSelected(i)}}>{site.name}</a></li>)}</ol></nav>
  <dialog ref={dialog} className="ref-project-dialog" onClose={()=>setSelected(null)} onCancel={e=>{e.preventDefault();closeProject()}} onClick={e=>{if(e.target===e.currentTarget)closeProject()}} data-lenis-prevent aria-label={project?.name||'Проєкт'}>
   {project&&<article className="ref-project-panel">
    <div className="ref-project-info">
     <button type="button" className="ref-close" aria-label="Закрити проєкт" onClick={closeProject}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></button>
     <h2 className="ref-project-heading" tabIndex={-1}>{project.name}</h2><p>{project.description}</p>
     <div className="ref-project-meta"><span>ПРОЄКТ</span><b>{project.name}</b><span>НАПРЯМ</span><b>ВЕБРОЗРОБКА</b><span>САЙТ</span><a href={project.url} target="_blank" rel="noopener noreferrer">{new URL(project.url).hostname} ↗</a></div>
     <a className="ref-project-logo" href={project.url} target="_blank" rel="noopener noreferrer" aria-label="Відкрити сайт"><img src="/intro/logo-mark.svg" alt="PTS"/></a>
    </div>
    <ProjectGallery key={project.slug} project={project} scrollRef={gallery}/>
   </article>}
  </dialog>
 </section>
}
