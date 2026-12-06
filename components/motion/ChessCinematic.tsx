'use client'
import {Canvas,useFrame,useLoader,useThree} from '@react-three/fiber'
import {Component,Suspense,useEffect,useMemo,useRef,type ReactNode,type RefObject} from 'react'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'

export type ChessTimeline={progress:number;invalidate?:()=>void}
type Props={motion:RefObject<ChessTimeline>;onReady:()=>void;onFailure:()=>void}
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
const smooth=(a:number,b:number,p:number)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const rnd=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453123;return x-Math.floor(x)}
type Kind='pawn'|'rook'|'bishop'|'knight'
const formation:{kind:Kind;x:number;z:number;hit:number;size:number}[]=[
 {kind:'knight',x:-2.0,z:1.0,hit:.46,size:1.08},{kind:'pawn',x:-.65,z:.1,hit:.39,size:1.04},
 {kind:'pawn',x:.65,z:.25,hit:.40,size:1.0},{kind:'bishop',x:2.0,z:1.1,hit:.48,size:1.06},
 {kind:'rook',x:-1.35,z:3.0,hit:.57,size:1.0},{kind:'pawn',x:0,z:2.65,hit:.54,size:1.0},
 {kind:'knight',x:1.35,z:3.1,hit:.59,size:1.0},
]
class Boundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return{failed:true}}
 componentDidCatch(){this.props.onFailure()}
 render(){return this.state.failed?null:this.props.children}
}
function lathe(profile:number[][]){
 const curve=new T.SplineCurve(profile.map(([r,y])=>new T.Vector2(r,y)))
 const points=curve.getPoints(60)
 for(let i=0;i<points.length;i++){points[i].x=Math.max(0,points[i].x);if(i)points[i].y=Math.max(points[i].y,points[i-1].y)}
 return new T.LatheGeometry(points,48)
}
const base=[[0,0],[.42,0],[.48,.045],[.49,.12],[.44,.19],[.37,.21],[.39,.26],[.37,.31],[.29,.34]]
function makePiece(kind:Kind,mat:T.Material){
 const g=new T.Group()
 const profile=kind==='pawn'?[...base,[.22,.46],[.16,.68],[.18,.87],[.28,.92],[.29,1.02],[.18,1.06],[0,1.06]]
 :kind==='rook'?[...base,[.30,.5],[.27,.85],[.30,1.22],[.39,1.29],[.39,1.44],[.32,1.49],[0,1.49]]
 :kind==='bishop'?[...base,[.22,.49],[.16,.79],[.18,1.07],[.31,1.11],[.32,1.20],[.22,1.25],[.27,1.38],[.25,1.56],[.15,1.76],[0,1.88]]
 :[...base,[.28,.46],[.27,.58],[.34,.65],[0,.65]]
 const body=new T.Mesh(lathe(profile),mat);g.add(body)
 if(kind==='pawn'){const head=new T.Mesh(new T.SphereGeometry(.285,32,24),mat);head.position.y=1.32;g.add(head)}
 if(kind==='bishop'){const finial=new T.Mesh(new T.SphereGeometry(.09,20,16),mat);finial.position.y=1.9;g.add(finial)}
 if(kind==='rook'){
  for(let i=0;i<6;i++){const a=i*Math.PI/3;const tooth=new T.Mesh(new T.BoxGeometry(.22,.24,.20),mat);tooth.position.set(Math.cos(a)*.30,1.53,Math.sin(a)*.30);tooth.rotation.y=-a;g.add(tooth)}
 }
 if(kind==='knight'){
  const shape=new T.Shape()
  shape.moveTo(-.31,.62)
  shape.bezierCurveTo(-.37,.91,-.34,1.23,-.17,1.49)
  shape.bezierCurveTo(-.06,1.69,.10,1.73,.12,1.90)
  shape.quadraticCurveTo(.18,1.99,.24,1.76)
  shape.quadraticCurveTo(.34,1.86,.38,1.73)
  shape.bezierCurveTo(.33,1.59,.47,1.45,.53,1.32)
  shape.bezierCurveTo(.61,1.19,.48,1.07,.36,1.08)
  shape.quadraticCurveTo(.24,1.09,.13,1.21)
  shape.bezierCurveTo(.09,1.04,.11,.83,.30,.65)
  shape.quadraticCurveTo(0,.60,-.31,.62)
  shape.closePath()
  const raw=new T.ExtrudeGeometry(shape,{depth:.23,bevelEnabled:true,bevelSize:.095,bevelThickness:.095,bevelSegments:8,curveSegments:24,steps:1});raw.translate(0,0,-.115)
  raw.deleteAttribute('normal');raw.deleteAttribute('uv')
  const geom=mergeVertices(raw,.0001);geom.computeVertexNormals();raw.dispose()
  g.add(new T.Mesh(geom,mat))
  for(const side of [-1,1]){
   const eye=new T.Mesh(new T.SphereGeometry(.027,20,16),new T.MeshStandardMaterial({color:0x181615,roughness:.32}));eye.position.set(.285,1.56,side*.204);g.add(eye)
  }
 }
 g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
 return g
}
function marble(){
 const m=new T.MeshPhysicalMaterial({color:0xbeb5a7,roughness:.22,metalness:.14,clearcoat:.85,clearcoatRoughness:.14})
 // Mineral veins have low contrast and curved frequencies, not straight contour stripes.
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vStone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvStone=position;')
  shader.fragmentShader='varying vec3 vStone;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat v=abs(sin(vStone.y*4.3+vStone.x*6.0+sin(vStone.z*5.0+vStone.y*3.0)*2.7+sin(vStone.x*17.0)*.36)); diffuseColor.rgb*=mix(.82,1.0,smoothstep(.02,.19,v));')
 }
 return m
}
function floorMaterial(color:number,reflect:boolean){
 const m=new T.MeshPhysicalMaterial({color,roughness:.18,metalness:.42,clearcoat:1,clearcoatRoughness:.13,transparent:reflect,opacity:reflect?.68:1,depthWrite:!reflect})
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 vFloor;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFloor=position.xz;')
  shader.fragmentShader='varying vec2 vFloor;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat vein=abs(sin(vFloor.x*9.0+vFloor.y*12.0+sin(vFloor.x*5.0-vFloor.y*3.0)*3.0)); diffuseColor.rgb*=mix(.72,1.0,smoothstep(.005,.09,vein));')
 }
 return m
}
function MirrorFloor(){
 const {gl}=useThree()
 const mirror=useMemo(()=>{
  const m=new Reflector(new T.PlaneGeometry(120,120),{textureWidth:768,textureHeight:512,color:0x77716b,clipBias:.003,multisample:0})
  m.rotation.x=-Math.PI/2;m.position.y=-.035;m.renderOrder=-10
  return m
 },[gl])
 useEffect(()=>()=>{mirror.geometry.dispose();mirror.dispose()},[mirror])
 return <primitive object={mirror}/>
}
function makeShards(){
 const geoms:T.BufferGeometry[]=[]
 for(let i=0;i<5;i++){
  const points:T.Vector3[]=[]
  for(let j=0;j<10;j++){const a=rnd(i*30+j*3)*Math.PI*2,b=rnd(i*30+j*3+1)*Math.PI,r=.55+rnd(i*30+j*3+2)*.45;points.push(new T.Vector3(Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r))}
  geoms.push(new ConvexGeometry(points))
 }
 return geoms
}
function Studio(){
 const {gl,scene,invalidate}=useThree()
 useEffect(()=>{
  const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(gl)
  const env=pmrem.fromScene(room,.07)
  const old=scene.environment
  scene.environment=env.texture;scene.environmentIntensity=.42
  room.dispose();pmrem.dispose();invalidate()
  return()=>{scene.environment=old;env.dispose()}
 },[gl,scene,invalidate])
 return null
}
function Battle({motion,onReady,onFailure}:Props){
 const {scene:model}=useLoader(GLTFLoader,'/models/pts-king.glb')
 const {camera,gl,invalidate,size,setDpr}=useThree()
 const desktop=size.width>=769&&size.width/Math.max(1,size.height)>1.05
 const king=useRef<T.Group>(null),cloth=useRef<T.Mesh>(null),arc=useRef<T.Mesh>(null),light=useRef<T.SpotLight>(null)
 const key=useRef<T.DirectionalLight>(null),rim=useRef<T.PointLight>(null)
 const pieces=useRef<(T.Group|null)[]>([]),shards=useRef<(T.InstancedMesh|null)[]>([])
 const first=useRef(false),last=useRef(-1),frameTime=useRef(0),slow=useRef(0),lowered=useRef(false)
 const stone=useMemo(marble,[])
 const dark=useMemo(()=>floorMaterial(0x111113,desktop),[desktop])
 const pale=useMemo(()=>floorMaterial(0x6f675e,desktop),[desktop])
 const tile=useMemo(()=>new T.PlaneGeometry(.997,.997).rotateX(-Math.PI/2),[])
 const shardGeometry=useMemo(makeShards,[])
 const clothGeometry=useMemo(()=>new T.PlaneGeometry(1,1,56,18),[])
 const kingAsset=useMemo(()=>{const g=model.clone(true);g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}});return g},[model])
 const chess=useMemo(()=>formation.map(p=>makePiece(p.kind,stone)),[stone])
 const dummy=useMemo(()=>new T.Object3D(),[])
 const lightTiles=useRef<T.InstancedMesh>(null),darkTiles=useRef<T.InstancedMesh>(null)
 useEffect(()=>{
  let a=0,b=0
  for(let z=0;z<44;z++)for(let x=0;x<44;x++){
   dummy.position.set(x-21.5,0,z-27);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix()
   if((x+z)%2)lightTiles.current?.setMatrixAt(a++,dummy.matrix);else darkTiles.current?.setMatrixAt(b++,dummy.matrix)
  }
  if(lightTiles.current)lightTiles.current.instanceMatrix.needsUpdate=true
  if(darkTiles.current)darkTiles.current.instanceMatrix.needsUpdate=true
  motion.current.invalidate=invalidate
  const lost=(e:Event)=>{e.preventDefault();onFailure()}
  gl.domElement.addEventListener('webglcontextlost',lost)
  invalidate()
  return()=>{if(motion.current.invalidate===invalidate)delete motion.current.invalidate;gl.domElement.removeEventListener('webglcontextlost',lost)}
 },[gl,invalidate,motion,onFailure,dummy])
 useEffect(()=>()=>{stone.dispose();dark.dispose();pale.dispose();tile.dispose();clothGeometry.dispose();shardGeometry.forEach(g=>g.dispose());chess.forEach(g=>g.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();if(o.material!==stone&&!Array.isArray(o.material))o.material.dispose()}}))},[stone,dark,pale,tile,clothGeometry,shardGeometry,chess])
 useFrame(()=>{
  const p=motion.current.progress
  if(p===last.current&&first.current&&camera.userData.ptsAspect===size.width/size.height)return
  camera.userData.ptsAspect=size.width/size.height
  last.current=p
  const advance=smooth(.12,.73,p),impact=smooth(.36,.70,p),settle=smooth(.66,.84,p),final=smooth(.77,.98,p)
  // King always travels across the board, rather than jumping or dropping from above.
  if(king.current){
   king.current.position.set(mix(-.12,.10,advance),3.10, mix(-5.3,3.35,advance))
   king.current.rotation.set(.11*Math.sin(advance*Math.PI)-.04*impact*(1-settle),mix(-.28,.22,advance)+final*.4,-.035*Math.sin(advance*Math.PI))
  }
  if(key.current)key.current.intensity=mix(.45,2.8,smooth(.06,.36,p))
  if(light.current)light.current.intensity=mix(105,170,smooth(.05,.38,p))
  if(rim.current)rim.current.intensity=mix(80,160,smooth(.08,.59,p))
  formation.forEach((f,i)=>{
   const obj=pieces.current[i]
   if(!obj)return
   const hit=f.hit+.045
   const fall=clamp((p-hit+.018)/.14),broken=smooth(hit+.035,hit+.10,p)
   obj.visible=broken<.98
   obj.position.set(f.x+Math.sign(f.x||1)*fall*.78,.02+Math.sin(fall*Math.PI)*.25,f.z+fall*.70)
   obj.rotation.set(fall*.85,i%2?.2:-.2,-Math.sign(f.x||1)*fall*1.35)
   obj.scale.setScalar(f.size*(1-broken))
  })
  shards.current.forEach((mesh,k)=>{
   if(!mesh)return
   for(let i=0;i<formation.length;i++){
    const f=formation[i]
    for(let j=0;j<6;j++){
     const id=i*6+j,seed=i*101+j*17+k*43,elapsed=clamp((p-f.hit-.08)/.29)
     const show=p>=f.hit+.08
     const distance=(.65+rnd(seed)*3.6)*elapsed
     const side=Math.sign(f.x||((j%2)?1:-1))
     const height=(.45+rnd(seed+2)*2.4)*Math.sin(Math.PI*elapsed)+mix(.52+rnd(seed+6)*.8,.09,elapsed)
     dummy.position.set(f.x+side*distance+(rnd(seed+4)-.5)*elapsed,.04+height,f.z+(rnd(seed+5)*2+.4)*elapsed)
     dummy.rotation.set(seed+elapsed*6,seed*.3+elapsed*5,seed*.7+elapsed*4)
     const scale=show?(.055+rnd(seed+3)*.19)*smooth(0,.09,elapsed)*(1-.25*elapsed):0
     dummy.scale.set(scale,scale*(.8+rnd(seed+8)),scale)
     dummy.updateMatrix();mesh.setMatrixAt(id,dummy.matrix)
    }
   }
   mesh.instanceMatrix.needsUpdate=true
  })
  if(cloth.current){
   cloth.current.visible=p>.025
   const pos=clothGeometry.attributes.position as T.BufferAttribute
   for(let i=0;i<pos.count;i++){
    const u=(i%57)/56,v=Math.floor(i/57)/18
    const sweep=smooth(.08,.6,p),unfurl=smooth(.55,.98,p)
    const x=mix(-1.2,9.0,u)+unfurl*.7
    const y=2.65+u*1.7+(v-.5)*mix(.45,1.65,unfurl)+Math.sin(u*15-p*7+v*3)*(.19+.28*u)
    const z=-5.3+Math.sin(u*6-p*5)*.8+v*.65+sweep*.85
    pos.setXYZ(i,x,y,z)
   }
   pos.needsUpdate=true;clothGeometry.computeVertexNormals()
  }
  if(arc.current){arc.current.visible=true;arc.current.scale.setScalar(.88+.12*smooth(.04,.30,p));const m=arc.current.material as T.MeshBasicMaterial;m.opacity=.65+.30*smooth(.05,.29,p)*(1-final*.65)}
  // One continuous camera path: low establishing shot, side tracking, then wide brand reveal.
  const orbit=smooth(.30,.77,p)
  const mobile=size.width/Math.max(1,size.height)<.9
  camera.position.set(mix(.5,-2.0,orbit)+final*1.2,mix(1.5,2.65,orbit)+final*.65,mix(10.7,14.1,advance)+final*4.1+(mobile?5.4:0))
  const lookZ=mix(-.6,2.3,advance)
  camera.lookAt(mobile?0:mix(-3.1,-3.3,final),mix(2.0,3.15,advance),lookZ)
  const now=performance.now(),dt=now-frameTime.current;frameTime.current=now
  if(dt>28&&dt<120)slow.current++;else slow.current=Math.max(0,slow.current-1)
  if(slow.current>24&&!lowered.current){lowered.current=true;setDpr(Math.min(1,gl.getPixelRatio()))}
  if(!first.current){first.current=true;onReady()}
 })
 return <>
  <Studio/>
  <fog attach="fog" args={['#080708',11,29]}/>
  {desktop&&<MirrorFloor/>}
  <ambientLight intensity={.055}/>
  <directionalLight ref={key} position={[-5,5,3]} intensity={.45} color="#fff1df" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-normalBias={.035}/>
  <spotLight ref={light} position={[5,6,0]} intensity={105} angle={.62} penumbra={.8} color="#fff4e8"/>
  <pointLight ref={rim} position={[1,4,-6]} intensity={80} color="#f12516" distance={15} decay={2}/>
  <instancedMesh ref={lightTiles} args={[tile,pale,968]} renderOrder={1} receiveShadow frustumCulled={false}/>
  <instancedMesh ref={darkTiles} args={[tile,dark,968]} renderOrder={1} receiveShadow frustumCulled={false}/>
  <mesh position={[0,3.4,-9.2]} ref={arc}><circleGeometry args={[3.15,96]}/><meshBasicMaterial color="#850c08" transparent opacity={.65} depthWrite={false}/></mesh>
  <group ref={king} scale={1.68} dispose={null}><primitive object={kingAsset}/></group>
  {chess.map((object,i)=><group key={i} ref={node=>{pieces.current[i]=node}}><primitive object={object}/></group>)}
  {shardGeometry.map((geom,k)=><instancedMesh key={k} ref={node=>{shards.current[k]=node}} args={[geom,stone,formation.length*6]} frustumCulled={false} receiveShadow/>)}
  <mesh ref={cloth} geometry={clothGeometry} frustumCulled={false}><meshPhysicalMaterial color="#9d100d" side={T.DoubleSide} roughness={.31} metalness={.08} clearcoat={.4} sheen={1} sheenColor="#c52d20" sheenRoughness={.5}/></mesh>
 </>
}
export default function ChessCinematic(props:Props){
 const mobile=typeof window!=='undefined'&&window.innerWidth<769
 const dpr=typeof window==='undefined'?1:Math.min(window.devicePixelRatio||1,mobile?1.15:1.65,(navigator.hardwareConcurrency||8)<5?1:2)
 return <Boundary onFailure={props.onFailure}><Canvas frameloop="demand" dpr={dpr} shadows={!mobile} camera={{position:[3.4,2.15,15.8],fov:mobile?44:36,near:.1,far:70}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.setClearColor(0,0);gl.toneMappingExposure=.94}} fallback={null}><Suspense fallback={null}><Battle {...props}/></Suspense></Canvas></Boundary>
}
