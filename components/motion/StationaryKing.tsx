'use client'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Component,useEffect,useMemo,useRef,type ReactNode,type RefObject} from 'react'
import * as T from 'three'
export type CameraMotion={azimuth:number;elevation:number;zoom:number;offset:number;requestRender?:()=>void}
type Props={motion:RefObject<CameraMotion>;onReady:()=>void;onFailure:()=>void}
class Boundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return{failed:true}}componentDidCatch(){this.props.onFailure()}render(){return this.state.failed?null:this.props.children}}
function marble(){
 const c=document.createElement('canvas');c.width=1024;c.height=1024;const x=c.getContext('2d')!
 let seed=327;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 const pixels=x.createImageData(1024,1024)
 for(let y=0;y<1024;y++)for(let i=0;i<1024;i++){const n=Math.sin(i*.013+y*.019+2.3*Math.sin(y*.009))+Math.sin(i*.042-y*.023+Math.sin(i*.019)*1.8)*.31;const vein=Math.pow(Math.max(0,1-Math.abs(n)*10),3);const v=9+rand()*9+vein*42;const p=(y*1024+i)*4;pixels.data[p]=v;pixels.data[p+1]=v;pixels.data[p+2]=v;pixels.data[p+3]=255}
 x.putImageData(pixels,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;return t
}
function studio(){
 const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d')!;x.fillStyle='#292929';x.fillRect(0,0,c.width,c.height)
 for(const [cx,cy,w,h] of [[130,190,75,250],[470,70,260,54],[790,205,110,240],[950,370,45,110]]){const g=x.createRadialGradient(cx,cy,1,cx,cy,Math.max(w,h));g.addColorStop(0,'#fff');g.addColorStop(.4,'#ddd');g.addColorStop(1,'#29292900');x.fillStyle=g;x.fillRect(cx-w*2,cy-h*2,w*4,h*4)}
 const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return t
}
function shadowTexture(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d')!;const r=g.createRadialGradient(128,128,16,128,128,126);r.addColorStop(0,'rgba(0,0,0,.24)');r.addColorStop(.55,'rgba(0,0,0,.13)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,256,256);return new T.CanvasTexture(c)}
function Scene({motion,onReady,onFailure}:Props){
 const {gl,scene,camera,size,invalidate}=useThree(),ready=useRef(false)
 const material=useMemo(()=>new T.MeshPhysicalMaterial({map:marble(),color:'#bbbbbb',roughness:.19,metalness:.12,clearcoat:1,clearcoatRoughness:.09,envMapIntensity:1.35}),[])
 const contact=useMemo(()=>shadowTexture(),[])
 const geometry=useMemo(()=>{
 const pts=[[0,0],[.74,0],[.79,.045],[.79,.16],[.75,.20],[.65,.24],[.74,.30],[.78,.40],[.73,.54],[.62,.66],[.52,.74],[.49,.82],[.57,.87],[.57,.96],[.48,1.02],[.43,1.10],[.37,1.30],[.33,1.58],[.34,1.82],[.40,2.03],[.50,2.12],[.55,2.18],[.55,2.25],[.48,2.30],[.43,2.34],[.48,2.39],[.49,2.46],[.39,2.51],[.41,2.60],[.47,2.78],[.57,2.97],[.62,3.04],[.56,3.11],[.34,3.18],[.24,3.21],[.22,3.27],[.26,3.31],[.24,3.36],[.16,3.39],[0,3.39]];
 const curve=new T.CatmullRomCurve3(pts.map(([r,y])=>new T.Vector3(r,y,0)),false,'centripetal');const profile=curve.getPoints(320).map(p=>new T.Vector2(Math.max(0,p.x),Math.max(0,p.y)));return new T.LatheGeometry(profile,160)
 },[])
 const cross=useMemo(()=>{const s=new T.Shape();const p=[[-.115,0], [.115,0],[.095,.18],[.30,.155],[.30,.38],[.095,.355],[.115,.58],[-.115,.58],[-.095,.355],[-.30,.38],[-.30,.155],[-.095,.18]];p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelThickness:.023,bevelSize:.024,bevelSegments:4,steps:1});g.translate(0,0,-.06);return g},[])
 useEffect(()=>{const src=studio(),pm=new T.PMREMGenerator(gl),env=pm.fromEquirectangular(src);const old=scene.environment;scene.environment=env.texture;src.dispose();pm.dispose();const lost=(e:Event)=>{e.preventDefault();onFailure()};gl.domElement.addEventListener('webglcontextlost',lost);motion.current.requestRender=invalidate;invalidate();return()=>{scene.environment=old;env.dispose();gl.domElement.removeEventListener('webglcontextlost',lost);delete motion.current.requestRender}},[gl,scene,invalidate,motion,onFailure])
 useEffect(()=>()=>{geometry.dispose();cross.dispose();material.map?.dispose();material.dispose();contact.dispose()},[geometry,cross,material,contact])
 useFrame(()=>{if(!(camera instanceof T.PerspectiveCamera))return;const m=motion.current,aspect=Math.max(.25,size.width/Math.max(size.height,1)),fit=Math.max(4.35,1.85/aspect)/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)));const distance=fit/Math.max(.8,m.zoom);camera.position.set(Math.sin(m.azimuth)*distance+m.offset,1.98+Math.sin(m.elevation)*distance,Math.cos(m.azimuth)*distance);camera.lookAt(m.offset,1.98,0);camera.updateMatrixWorld();if(!ready.current){ready.current=true;onReady()}})
 return <><ambientLight intensity={.42}/><directionalLight position={[-4,6,5]} intensity={3.1}/><directionalLight position={[4,5,-4]} intensity={2.1}/><group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.012,0]}><planeGeometry args={[2.5,2.5]}/><meshBasicMaterial map={contact} transparent depthWrite={false}/></mesh><mesh geometry={geometry} material={material}/><mesh geometry={cross} material={material} position={[0,3.39,0]}/></group></>
}
export default function StationaryKing(p:Props){return <Boundary onFailure={p.onFailure}><Canvas frameloop="demand" dpr={[1,1.75]} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} camera={{position:[0,2,10],fov:30,near:.1,far:60}} onCreated={({gl})=>{gl.setClearColor(0xffffff,0);gl.toneMappingExposure=1.12}}><Scene {...p}/></Canvas></Boundary>}
