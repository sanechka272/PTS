'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'

const SESSION_KEY='pts-intro-v2'
const vertex=`
attribute vec2 a_position;
void main(){gl_Position=vec4(a_position,0.,1.);}
`
const fragment=`
precision mediump float;
uniform vec2 u_resolution;
uniform float u_progress;
#define PI 3.14159265
void main(){
 vec2 uv=gl_FragCoord.xy/u_resolution;
 float p=u_progress;
 float aspect=u_resolution.x/u_resolution.y;
 vec2 q=vec2((uv.x-.5)*aspect,uv.y);
 float rise=smoothstep(.02,.56,p);
 float leave=smoothstep(.53,.99,p);
 float flow=q.y-.29*q.x;
 float wave=sin(q.x*2.7-p*5.4)*.13+sin(q.x*5.1+p*3.)*.047;
 float front=-.75+rise*2.55+wave;
 float tail=-1.45+leave*3.45+wave*.7;
 float band=(1.-smoothstep(front-.15,front+.08,flow))*smoothstep(tail-.16,tail+.12,flow);
 // Broad flowing ridges with smaller silk folds; all shading is resolution independent.
 float s=flow*9.8+sin(q.x*3.4-p*6.)*1.85+sin(q.x*6.7+p*5.)*.46+p*9.;
 float s2=flow*20.+sin(q.x*4.4-p*4.)*2.7-p*5.;
 float folds=.5+.5*sin(s);
 float detail=.5+.5*sin(s2);
 float key=pow(folds,3.1)*(.74+.26*detail);
 float crest=pow(.5+.5*sin(s+.63),17.);
 float soft=pow(.5+.5*sin(s*.51-.8),2.);
 float sweep=.63+.37*cos(q.x*1.3-flow*2.+p*2.);
 float sheen=(key*.85+crest*.37+soft*.12)*sweep;
 vec3 silk=vec3(.16,.002,.004)+vec3(.75,.027,.012)*sheen+vec3(.34,.085,.045)*crest*.7;
 float rim=exp(-abs(flow-front)*21.)*.52;
 silk+=vec3(.65,.045,.018)*rim;
 // Subtle woven texture, no enlarged bitmap pixels.
 float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453);
 silk*=.965+.07*grain;
 float vignette=1.-.21*pow(abs(uv.x-.5)*2.,2.);
 vec3 color=silk*band*vignette;
 gl_FragColor=vec4(color,1.);
}
`

function createFabric(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})
 if(!gl)return null
 const compile=(type:number,source:string)=>{
  const shader=gl.createShader(type)
  if(!shader)return null
  gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null}
  return shader
 }
 const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment)
 if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return null}
 const program=gl.createProgram()
 if(!program){gl.deleteShader(vs);gl.deleteShader(fs);return null}
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program)
 gl.deleteShader(vs);gl.deleteShader(fs)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null}
 const buffer=gl.createBuffer()
 if(!buffer){gl.deleteProgram(program);return null}
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW)
 const pos=gl.getAttribLocation(program,'a_position')
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 const resolution=gl.getUniformLocation(program,'u_resolution'),progress=gl.getUniformLocation(program,'u_progress')
 let last=0
 function draw(p:number){
  if(gl!.isContextLost())return
  last=p
  gl!.uniform1f(progress,p);gl!.drawArrays(gl!.TRIANGLES,0,6)
 }
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const dpr=Math.min(window.devicePixelRatio||1,2,2560/w,1440/h)
  canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr))
  gl!.viewport(0,0,canvas.width,canvas.height);gl!.uniform2f(resolution,canvas.width,canvas.height);draw(last)
 }
 resize()
 return {draw,resize,destroy(){gl.deleteBuffer(buffer);gl.deleteProgram(program)}}
}

export default function OpeningIntro(){
 const root=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),mark=useRef<HTMLDivElement>(null),fallback=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const html=document.documentElement,el=root.current,cv=canvas.current,logo=mark.current,cloth=fallback.current
  if(!el||!cv||!logo||!cloth||html.getAttribute('data-pts-intro')!=='pending')return
  let disposed=false,finished=false,refreshId=0
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  const finish=()=>{
   if(finished)return
   finished=true;html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem(SESSION_KEY,'1')}catch{}
   refreshId=requestAnimationFrame(()=>{if(!disposed)ScrollTrigger.refresh()})
  }
  if(motion.matches){finish();return}
  let fabric:ReturnType<typeof createFabric>=null
  try{fabric=createFabric(cv)}catch{}
  const resize=()=>fabric?.resize()
  const contextLost=(e:Event)=>{e.preventDefault();cv.style.visibility='hidden';cloth.style.visibility='visible'}
  if(fabric){cloth.style.visibility='hidden';cv.style.visibility='visible';window.addEventListener('resize',resize);cv.addEventListener('webglcontextlost',contextLost)}
  else{cv.style.visibility='hidden';cloth.style.visibility='visible'}
  gsap.set(logo,{opacity:0,scale:.94,backgroundPosition:'160% 0%'})
  gsap.set(cloth,{yPercent:100,xPercent:9,rotation:-10,scale:1.2})
  const state={progress:0}
  const tl=gsap.timeline({onComplete:finish})
  tl.to(state,{progress:1,duration:2.35,ease:'none',onUpdate:()=>fabric?.draw(state.progress)},0)
  tl.to(cloth,{yPercent:-8,xPercent:0,rotation:0,duration:1.15,ease:'power2.inOut'},0)
  tl.to(cloth,{yPercent:-115,xPercent:-8,rotation:10,duration:1.2,ease:'power2.inOut'},1.15)
  tl.to(logo,{opacity:1,scale:1,duration:.85,ease:'power3.out'},.05)
  tl.to(logo,{backgroundPosition:'0% 0%',duration:1.4,ease:'power2.inOut'},.12)
  tl.to(logo,{backgroundPosition:'100% 0%',duration:.55,ease:'power2.out'},1.75)
  tl.to(el,{clipPath:'inset(0% 0% 100% 0%)',duration:.65,ease:'power4.inOut'},2.35)
  const skip=()=>{tl.kill();finish()}
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')skip()}
  const onMotion=()=>{if(motion.matches)skip()}
  window.addEventListener('keydown',onKey);motion.addEventListener('change',onMotion)
  return()=>{
   disposed=true;cancelAnimationFrame(refreshId);tl.kill()
   window.removeEventListener('keydown',onKey);window.removeEventListener('resize',resize);motion.removeEventListener('change',onMotion)
   cv.removeEventListener('webglcontextlost',contextLost);fabric?.destroy()
  }
 },{scope:root})
 return <div ref={root} className="opening-intro" aria-hidden="true" data-lenis-prevent>
   <div ref={fallback} className="opening-intro-fabric"/>
   <canvas ref={canvas} className="opening-intro-canvas"/>
   <div ref={mark} className="opening-intro-mark"/>
 </div>
}
