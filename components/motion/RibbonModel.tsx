'use client'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Component,Suspense,useEffect,useLayoutEffect,useMemo,useRef,useState,type ReactNode,type RefObject} from 'react'
import * as THREE from 'three'
import {createSpiralKing} from './SpiralKingGeometry'

export type RibbonMotion={yaw:number;roll:number;pitch:number;zoom?:number;requestRender?:()=>void}
type Props={motion:RefObject<RibbonMotion>;onReady:()=>void;onFailure:()=>void}

class ModelBoundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFailure()}
 render(){return this.state.failed?null:this.props.children}
}

// Linear HDR radiance: a dark studio with broad softboxes and a warm rim.
// Values exceed 1.0, retaining bright specular highlights after tone mapping.
function createStudioHDR(){
 const width=256,height=128,data=new Uint16Array(width*height*4)
 const panels=[{v:new THREE.Vector3(-.8,.35,.7).normalize(),power:6,sharp:20,color:[1,1,1]},{v:new THREE.Vector3(.9,.15,.4).normalize(),power:4.3,sharp:32,color:[1,1,1]},{v:new THREE.Vector3(.1,.95,-.3).normalize(),power:7,sharp:16,color:[1,1,1]},{v:new THREE.Vector3(.35,.15,-.95).normalize(),power:3.5,sharp:22,color:[1,1,1]}]
 const d=new THREE.Vector3()
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const theta=Math.PI*(y+.5)/height,phi=2*Math.PI*(x+.5)/width
  d.set(-Math.sin(theta)*Math.cos(phi),Math.cos(theta),Math.sin(theta)*Math.sin(phi))
  const floor=.10+Math.max(0,d.y)*.12
  const rgb=[floor,floor,floor]
  for(const p of panels){const intensity=p.power*Math.pow(Math.max(0,d.dot(p.v)),p.sharp);for(let c=0;c<3;c++)rgb[c]+=intensity*p.color[c]}
  const i=(y*width+x)*4
  for(let c=0;c<3;c++)data[i+c]=THREE.DataUtils.toHalfFloat(rgb[c])
  data[i+3]=THREE.DataUtils.toHalfFloat(1)
 }
 const tex=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.HalfFloatType)
 tex.mapping=THREE.EquirectangularReflectionMapping;tex.colorSpace=THREE.LinearSRGBColorSpace
 tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true
 return tex
}
function Studio(){
 const {gl,scene,invalidate}=useThree()
 useLayoutEffect(()=>{
  const source=createStudioHDR()
  const pmrem=new THREE.PMREMGenerator(gl)
  const target=pmrem.fromEquirectangular(source)
  const old=scene.environment
  scene.environment=target.texture;scene.environmentIntensity=.72
  source.dispose();pmrem.dispose();invalidate()
  return()=>{scene.environment=old;target.dispose()}
 },[gl,scene,invalidate])
 return <><hemisphereLight args={["#ffffff","#757575",1.25]}/><directionalLight position={[-4,5,4]} intensity={2.6} color="#ffffff"/><directionalLight position={[4,2,5]} intensity={1.1} color="#ffffff"/><directionalLight position={[2,4,-3]} intensity={2.3} color="#ffffff"/></>
}
function Ribbon({motion,onReady,onFailure}:Props){
 const group=useRef<THREE.Group>(null)
 const model=useMemo(createSpiralKing,[])
 useEffect(()=>()=>{const materials=new Set<THREE.Material>();model.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m))}});materials.forEach(m=>m.dispose())},[model])
 const ready=useRef(false)
 const slow=useRef(0),last=useRef(0),reduced=useRef(false),samples=useRef<number[]>([])
 const {invalidate,gl,setDpr,camera,size}=useThree()
 useLayoutEffect(()=>{
  if(!(camera instanceof THREE.PerspectiveCamera))return
  // Fit to both dimensions, with a safe margin for tilted silhouettes and narrow canvases.
  // Fit a full bounding sphere at every yaw, including the maximum project zoom.
  const bounds=new THREE.Box3().setFromObject(model),dims=bounds.getSize(new THREE.Vector3())
  // The sculpture is tall, not spherical: fit its real silhouette at every yaw.
  const radius=Math.max(dims.x,dims.z)*.53,halfH=dims.y*.5
  const vfov=THREE.MathUtils.degToRad(camera.fov/2),aspect=Math.max(.15,size.width/Math.max(1,size.height))
  const tanV=Math.tan(vfov),tanH=tanV*aspect
  const distance=Math.max((halfH+radius*.18)/tanV,(radius+halfH*.11)/tanH)*1.04+radius*.65
  camera.position.set(0,.035,distance);camera.lookAt(0,0,0);camera.updateProjectionMatrix();invalidate()
 },[camera,size.width,size.height,model,invalidate])
 useEffect(()=>{
  motion.current.requestRender=invalidate
  const lost=(e:Event)=>{e.preventDefault();onFailure()}
  gl.domElement.addEventListener('webglcontextlost',lost)
  invalidate()
  return()=>{if(motion.current.requestRender===invalidate)delete motion.current.requestRender;gl.domElement.removeEventListener('webglcontextlost',lost)}
 },[gl,invalidate,motion,onFailure])
 useFrame(()=>{
  if(group.current){const m=motion.current;const r=group.current.rotation;r.order='YXZ';r.x=m.pitch;r.y=m.yaw;r.z=m.roll}
  if(camera instanceof THREE.PerspectiveCamera){const z=motion.current.zoom??1;if(Math.abs(camera.zoom-z)>.0001){camera.zoom=z;camera.updateProjectionMatrix()}}
  if(!ready.current){ready.current=true;requestAnimationFrame(onReady)}
  const now=performance.now(),dt=now-last.current;last.current=now
  if(dt>0&&dt<250){samples.current.push(dt);if(samples.current.length===120){const sorted=samples.current.slice().sort((a,b)=>a-b),host=gl.domElement.closest<HTMLElement>('.ref-orbit');if(host){host.dataset.ribbonFrameMs=(sorted.reduce((a,b)=>a+b,0)/sorted.length).toFixed(2);host.dataset.ribbonP95Ms=sorted[113].toFixed(2)}samples.current=[]}}
  if(dt>28&&dt<140)slow.current++;else slow.current=Math.max(0,slow.current-1)
  if(slow.current>22&&!reduced.current){reduced.current=true;setDpr(Math.min(1,gl.getPixelRatio()))}
 })
 return <group ref={group} rotation={[.12,.72,-.085]} dispose={null}><primitive object={model}/></group>
}
function ModelUnavailable({onFailure}:{onFailure:()=>void}){useEffect(()=>{onFailure()},[onFailure]);return null}
export default function RibbonModel(props:Props){
 const [dpr]=useState(()=>{
  if(typeof window==='undefined')return 1
  const nav=navigator as Navigator&{deviceMemory?:number}
  const mobile=window.matchMedia('(max-width:768px)').matches
  const low=(nav.hardwareConcurrency||4)<=4||(nav.deviceMemory||8)<=4
  return Math.min(window.devicePixelRatio||1,low?1:mobile?1.6:1.75)
 })
 return <ModelBoundary onFailure={props.onFailure}>
  <Canvas frameloop="demand" resize={{offsetSize:true}} dpr={dpr} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} camera={{position:[0,.05,10.5],fov:28,near:.1,far:50}} onCreated={({gl})=>{gl.setClearColor(0x000000,0);gl.toneMappingExposure=1.0}} fallback={<ModelUnavailable onFailure={props.onFailure}/>} >
   <Suspense fallback={null}><Studio/><Ribbon {...props}/></Suspense>
  </Canvas>
 </ModelBoundary>
}
