'use client'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Component,useEffect,useMemo,useRef,type ReactNode} from 'react'
import * as THREE from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'

type Props={onReady:()=>void;onFailure:()=>void}
class Boundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFailure()}
 render(){return this.state.failed?null:this.props.children}
}
function sculpture(){
 const group=new THREE.Group()
 const ceramic=new THREE.MeshPhysicalMaterial({color:0x080808,metalness:.38,roughness:.25,clearcoat:.65,clearcoatRoughness:.19,envMapIntensity:1.15})
 const band=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:.52,roughness:.28,clearcoat:.38,side:THREE.DoubleSide,envMapIntensity:.92})
 const inside=new THREE.MeshPhysicalMaterial({color:0x200b0b,metalness:.5,roughness:.28,side:THREE.DoubleSide})
 const edge=new THREE.MeshStandardMaterial({color:0xb82b25,emissive:0xb00000,emissiveIntensity:.35,metalness:.4,roughness:.28})
 const add=(geometry:THREE.BufferGeometry,material:THREE.Material)=>{const mesh=new THREE.Mesh(geometry,material);group.add(mesh);return mesh}
 const profile=[[0,0],[.86,0],[.98,.055],[1.02,.12],[1.01,.21],[.96,.26],[.85,.3],[.9,.35],[.95,.43],[.91,.54],[.74,.65],[.59,.78],[.46,.95],[.37,1.19],[.31,1.51],[.30,1.78],[.34,2.03],[.41,2.26],[.49,2.42],[.57,2.52],[.62,2.59],[.60,2.67],[.49,2.73],[.52,2.78],[.66,2.82],[.69,2.88],[.65,2.96],[.56,3.01],[.57,3.12],[.70,3.32],[.83,3.54],[.88,3.67],[.86,3.71],[.79,3.72],[.59,3.68],[.35,3.65],[.17,3.65],[0,3.65]]
 const curve=new THREE.CatmullRomCurve3(profile.map(([r,y])=>new THREE.Vector3(r,y,0)),false,'centripetal')
 const points=curve.getPoints(230).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y))
 add(new THREE.LatheGeometry(points,128),ceramic)
 const cross=new THREE.Shape()
 ;[[-.11,0],[.11,0],[.11,.26],[.35,.26],[.35,.47],[.11,.47],[.11,.74],[-.11,.74],[-.11,.47],[-.35,.47],[-.35,.26],[-.11,.26]].forEach(([x,y],i)=>i?cross.lineTo(x,y):cross.moveTo(x,y))
 cross.closePath()
 const crossMesh=add(new THREE.ExtrudeGeometry(cross,{depth:.16,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:4,steps:1}),ceramic);crossMesh.position.set(0,3.66,-.08)
 // One continuous solid band with distinct outer and inner surfaces.
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=256
 const ctx=canvas.getContext('2d')
 if(ctx){
  ctx.fillStyle='#272727';ctx.fillRect(0,0,2048,256)
  const g=ctx.createLinearGradient(0,0,0,256);g.addColorStop(0,'#74706e');g.addColorStop(.045,'#363333');g.addColorStop(.6,'#202020');g.addColorStop(1,'#3b3230');ctx.fillStyle=g;ctx.fillRect(0,0,2048,256)
  ctx.fillStyle='#f4eee5';ctx.save();ctx.translate(715,77);ctx.scale(.48,.48)
  ctx.fill(new Path2D('M0 221 173 0H309L239 92H211Q195 92 184 105L94 221Z M125 221 207 116Q214 108 225 108H338L248 221Z'))
  ctx.restore();ctx.font='bold 63px Arial';ctx.textBaseline='middle';ctx.fillText('PTS COOPERATION',900,128)
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;band.map=tex
 }
 const position=(a:number,v:number,inner=false)=>{const r=1.54-(inner?.035:0);return new THREE.Vector3(r*Math.sin(a),2.22+.43*Math.sin(a)+v,r*.91*Math.cos(a))}
 function surface(inner:boolean){
  const pos:number[]=[],uv:number[]=[],ix:number[]=[]
  for(let i=0;i<=192;i++){const u=i/192,a=(u-.5)*Math.PI*2;for(const v of [-.255,.255]){const p=position(a,v,inner);pos.push(p.x,p.y,p.z);uv.push(u,v<0?0:1)}}
  for(let i=0;i<192;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();return geo
 }
 add(surface(false),band);add(surface(true),inside)
 for(const v of [-.255,.255]){
  const points=Array.from({length:193},(_,i)=>position((i/192-.5)*Math.PI*2,v))
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),192,.012,6,false),edge)
 }
 group.position.y=-2.2
 const pivot=new THREE.Group();pivot.add(group);return pivot
}
function Scene({onReady,onFailure}:Props){
 const {gl,scene,camera,size,invalidate}=useThree()
 const object=useMemo(sculpture,[])
 const ready=useRef(false),started=useRef<number|null>(null)
 const visible=useRef(true),reduced=useRef(false)
 useEffect(()=>{
  const env=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(gl)
  const target=pmrem.fromScene(env,.04);scene.environment=target.texture;scene.environmentIntensity=.8;env.dispose();pmrem.dispose()
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>{reduced.current=media.matches;invalidate()};sync();media.addEventListener('change',sync)
  const obs=new IntersectionObserver(([e])=>{visible.current=e.isIntersecting;if(e.isIntersecting)invalidate()});obs.observe(gl.domElement)
  const loss=(e:Event)=>{e.preventDefault();onFailure()};gl.domElement.addEventListener('webglcontextlost',loss)
  const tab=()=>{if(!document.hidden)invalidate()};document.addEventListener('visibilitychange',tab)
  invalidate()
  return()=>{obs.disconnect();media.removeEventListener('change',sync);gl.domElement.removeEventListener('webglcontextlost',loss);document.removeEventListener('visibilitychange',tab);scene.environment=null;target.dispose()}
 },[gl,scene,invalidate,onFailure])
 useEffect(()=>{
  if(camera instanceof THREE.PerspectiveCamera){const a=Math.max(.1,size.width/Math.max(1,size.height)),v=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));camera.position.set(0,.18,Math.max(2.65/v,1.96/(v*a)));camera.lookAt(0,0,0);camera.updateProjectionMatrix();invalidate()}
 },[camera,size.width,size.height,invalidate])
 useEffect(()=>()=>{const materials=new Set<THREE.Material>();object.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m))}});materials.forEach(m=>{if(m instanceof THREE.MeshStandardMaterial)m.map?.dispose();m.dispose()})},[object])
 useFrame(({clock})=>{
  if(started.current===null)started.current=clock.elapsedTime
  const t=clock.elapsedTime-started.current,entrance=Math.max(0,1-t/1.4)
  object.rotation.set(-.045,.10+(reduced.current?0:Math.sin(t*.55)*.16+entrance*.8),-.13)
  if(!ready.current){ready.current=true;onReady()}
  if(visible.current&&!reduced.current&&!document.hidden)invalidate()
 })
 return <><hemisphereLight args={['#fff4ee','#191919',1.3]}/><directionalLight position={[-4,5,5]} intensity={4.2} color="#fff6f0"/><directionalLight position={[5,1,-3]} intensity={3.4} color="#ff1910"/><directionalLight position={[3,5,3]} intensity={1.7} color="#ffffff"/><pointLight position={[-3,-1,3]} intensity={12} color="#ff3824" distance={8}/><primitive object={object} dispose={null}/></>
}
export default function AboutKingModel(props:Props){
 return <Boundary onFailure={props.onFailure}><Canvas frameloop="demand" dpr={[1,1.5]} camera={{fov:34,near:.1,far:40,position:[0,.18,9]}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.setClearColor(0x000000,0);gl.toneMappingExposure=1.15}} fallback={null}><Scene {...props}/></Canvas></Boundary>
}
