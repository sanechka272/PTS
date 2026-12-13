'use client'
import {useEffect,useRef,type RefObject} from 'react'
import * as THREE from 'three'
import {createSpiralKing} from './SpiralKingGeometry'
export type RibbonMotion={yaw:number;roll:number;pitch:number;zoom?:number;requestRender?:()=>void}
type Props={motion:RefObject<RibbonMotion>;onReady:()=>void;onFailure:()=>void}
function studio(){
 const w=128,h=64,buf=new Uint8Array(w*h*4),v=new THREE.Vector3()
 const panels=[{d:new THREE.Vector3(-.8,.35,.7).normalize(),a:1.0,p:18},{d:new THREE.Vector3(.9,.15,.4).normalize(),a:.9,p:28},{d:new THREE.Vector3(.1,.95,-.3).normalize(),a:1,p:10},{d:new THREE.Vector3(.35,.15,-.95).normalize(),a:.8,p:18}]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const theta=Math.PI*(y+.5)/h,phi=Math.PI*2*(x+.5)/w;v.set(-Math.sin(theta)*Math.cos(phi),Math.cos(theta),Math.sin(theta)*Math.sin(phi));let l=.12;for(const q of panels)l+=q.a*Math.pow(Math.max(0,v.dot(q.d)),q.p);const i=(y*w+x)*4;buf[i]=buf[i+1]=buf[i+2]=Math.round(255*Math.min(1,l));buf[i+3]=255}
 const t=new THREE.DataTexture(buf,w,h,THREE.RGBAFormat,THREE.UnsignedByteType);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.LinearSRGBColorSpace;t.needsUpdate=true;return t
}
export default function RibbonModel({motion,onReady,onFailure}:Props){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const el=ref.current;if(!el)return
  let renderer:THREE.WebGLRenderer|null=null,scene:THREE.Scene|null=null,camera:THREE.PerspectiveCamera|null=null,model:THREE.Group|null=null,environment:THREE.WebGLRenderTarget|null=null,frame=0,attempts=0,disposed=false,ready=false,lost=false,retryTimer=0
  const nav=navigator as Navigator&{deviceMemory?:number};const cap=Math.min(window.devicePixelRatio||1,window.matchMedia('(max-width:768px)').matches?1.4:1.75,(nav.deviceMemory||8)<=4?1:2)
  const draw=()=>{frame=0;if(!renderer||!scene||!camera||!model||lost||disposed||document.hidden)return;const p=motion.current;model.rotation.set(p.pitch,p.yaw,p.roll,'YXZ');camera.zoom=p.zoom??1;camera.updateProjectionMatrix();renderer.render(scene,camera);if(!ready){ready=true;onReady()}}
  const request=()=>{if(!frame&&!disposed&&!lost&&!document.hidden)frame=requestAnimationFrame(draw)}
  const resize=()=>{if(!renderer||!camera||!model)return;const w=el.clientWidth,h=el.clientHeight;if(w<2||h<2)return;renderer.setSize(w,h,false);camera.aspect=w/h;const b=new THREE.Box3().setFromObject(model),dims=b.getSize(new THREE.Vector3()),radius=Math.max(dims.x,dims.z)*.53,half=dims.y*.5,tan=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));const d=Math.max((half+radius*.18)/tan,(radius+half*.11)/(tan*camera.aspect))*1.04+radius*.65;camera.position.set(0,.035,d);camera.lookAt(0,0,0);camera.updateProjectionMatrix();request()}
  const contextLost=(e:Event)=>{e.preventDefault();lost=true;ready=false;cancelAnimationFrame(frame);frame=0;onFailure()}
  const contextRestored=()=>{lost=false;resize();request()}
  const cleanup=()=>{cancelAnimationFrame(frame);frame=0;environment?.dispose();environment=null;model?.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});if(model){const materials=new Set<THREE.Material>();model.traverse(o=>{if(o instanceof THREE.Mesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m))});materials.forEach(m=>m.dispose())}if(renderer){renderer.domElement.removeEventListener('webglcontextlost',contextLost);renderer.domElement.removeEventListener('webglcontextrestored',contextRestored);renderer.dispose();renderer.domElement.remove()}renderer=null;scene=null;camera=null;model=null}
  const start=()=>{if(disposed||renderer||el.clientWidth<2||el.clientHeight<2)return;attempts++;try{
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:attempts===1,powerPreference:attempts===1?'high-performance':'low-power'});renderer.setPixelRatio(attempts===1?cap:1);renderer.setClearColor(0,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;renderer.domElement.style.cssText='display:block;width:100%;height:100%;';el.appendChild(renderer.domElement)
   scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(28,1,.1,60);model=createSpiralKing();scene.add(model)
   const source=studio(),pm=new THREE.PMREMGenerator(renderer);try{environment=pm.fromEquirectangular(source);scene.environment=environment.texture;scene.environmentIntensity=1.05}finally{source.dispose();pm.dispose()}
   scene.add(new THREE.HemisphereLight(0xffffff,0x777777,1.3));for(const [x,y,z,p] of [[-4,5,4,3.2],[4,2,5,1.5],[2,4,-3,3.0]]){const light=new THREE.DirectionalLight(0xffffff,p);light.position.set(x,y,z);scene.add(light)}
   renderer.domElement.addEventListener('webglcontextlost',contextLost);renderer.domElement.addEventListener('webglcontextrestored',contextRestored);motion.current.requestRender=request;resize()
  }catch{cleanup();if(attempts<2)retryTimer=window.setTimeout(start,100);else onFailure()}}
  const observer=new ResizeObserver(()=>{if(!renderer&&attempts<2)start();else resize()});observer.observe(el);const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else request()};document.addEventListener('visibilitychange',visibility);start();return()=>{disposed=true;document.removeEventListener('visibilitychange',visibility);observer.disconnect();clearTimeout(retryTimer);if(motion.current.requestRender===request)delete motion.current.requestRender;cleanup()}
 },[motion,onReady,onFailure])
 return <div ref={ref} style={{position:'absolute',inset:0,width:'100%',height:'100%'}} aria-hidden="true"/>
}
