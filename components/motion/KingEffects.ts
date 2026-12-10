'use client'
import {useEffect,useRef,type RefObject} from 'react'
import {useFrame,useThree} from '@react-three/fiber'
import * as T from 'three'
import type {KingMotion} from './KingModel'

export const TRAIL={size:1.4,brush:.05,decay:.83,intensity:5.5} as const
type Card={mesh:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>;src:string|null;token:number;texture:T.Texture|null}
type Runtime={scene:T.Scene;cube:T.WebGLCubeRenderTarget;cams:T.PerspectiveCamera[];cards:Card[];face:number;canvas:HTMLCanvasElement;ctx:CanvasRenderingContext2D;trail:T.CanvasTexture;pointer:T.Vector2;inside:boolean;dirty:boolean;last:T.Vector2;ray:T.Raycaster;resolution:T.Vector2;alive:boolean;frame:number}
const faceDirections=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
const faceUps=[[0,-1,0],[0,-1,0],[0,0,1],[0,0,-1],[0,-1,0],[0,-1,0]]
export function useKingEffects(group:RefObject<T.Group|null>,model:T.Object3D,motion:RefObject<KingMotion>){
 const {gl,camera,invalidate}=useThree()
 const runtime=useRef<Runtime|null>(null)
 useEffect(()=>{
  const canvas=document.createElement('canvas');canvas.width=96;canvas.height=128
  const ctx=canvas.getContext('2d');if(!ctx)return
  const trail=new T.CanvasTexture(canvas);trail.minFilter=T.NearestFilter;trail.magFilter=T.NearestFilter;trail.generateMipmaps=false
  const cube=new T.WebGLCubeRenderTarget(64,{type:T.UnsignedByteType,format:T.RGBAFormat,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true})
  const scene=new T.Scene();scene.background=new T.Color('#151211')
  const cams=faceDirections.map((d,i)=>{const c=new T.PerspectiveCamera(90,1,.1,18);c.up.fromArray(faceUps[i]);c.lookAt(new T.Vector3().fromArray(d));c.updateMatrixWorld(true);return c})
  const cards=Array.from({length:20},()=>{const mesh=new T.Mesh(new T.PlaneGeometry(2.4,1.5),new T.MeshBasicMaterial({color:0x888888,side:T.DoubleSide,toneMapped:false}));mesh.visible=false;scene.add(mesh);return {mesh,src:null,token:0,texture:null} as Card})
  const rt:Runtime={scene,cube,cams,cards,face:0,canvas,ctx,trail,pointer:new T.Vector2(),inside:false,dirty:false,last:new T.Vector2(-1,-1),ray:new T.Raycaster(),resolution:new T.Vector2(1,1),alive:true,frame:0}
  runtime.current=rt
  const owned:{mesh:T.Mesh;original:T.Material|T.Material[];material:T.MeshPhysicalMaterial;originalGeometry:T.BufferGeometry;geometry:T.BufferGeometry}[]=[]
  model.traverse(o=>{
   if(!(o instanceof T.Mesh)||Array.isArray(o.material)||!(o.material instanceof T.MeshPhysicalMaterial||o.material instanceof T.MeshStandardMaterial))return
   const original=o.material
   const material=new T.MeshPhysicalMaterial({color:original.color,metalness:original.metalness,roughness:Math.max(.19,original.roughness),clearcoat:.85,clearcoatRoughness:.15})
   const accent=/cross|crown/i.test(o.name)
   if(accent){material.emissive.set('#bc0b06');material.emissiveIntensity=.045}
   material.onBeforeCompile=shader=>{
    shader.uniforms.ptsCube={value:cube.texture};shader.uniforms.ptsTrail={value:trail};shader.uniforms.ptsResolution={value:rt.resolution};shader.uniforms.ptsStrength={value:.04}
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform samplerCube ptsCube;\nuniform sampler2D ptsTrail;\nuniform vec2 ptsResolution;\nuniform float ptsStrength;')
      .replace('#include <opaque_fragment>',`
       vec3 ptsN=inverseTransformDirection(normal,viewMatrix);
       vec3 ptsV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
       vec3 ptsR=reflect(-ptsV,ptsN);
       vec3 ptsReflection=textureCube(ptsCube,ptsR).rgb;
       float ptsMask=pow(max(0.0,dot(normal,normalize(vViewPosition))),0.65);
       outgoingLight+=ptsReflection*ptsStrength*ptsMask;
       vec2 ptsUv=gl_FragCoord.xy/max(ptsResolution,vec2(1.0));
       float ptsPixel=texture2D(ptsTrail,ptsUv).a;
       outgoingLight+=vec3(1.0,.045,.02)*ptsPixel*5.5;
       #include <opaque_fragment>`)
   }
   material.customProgramCacheKey=()=> 'pts-king-reflection-trail-v1'
   const originalGeometry=o.geometry,geometry=originalGeometry.clone();o.geometry=geometry
   owned.push({mesh:o,original,material,originalGeometry,geometry});o.material=material
  })
  const stage=gl.domElement.closest('.ref-orbit-stage')
  const move=(event:Event)=>{
   const e=event as PointerEvent
   if(e.pointerType!=='mouse')return
   const bounds=gl.domElement.getBoundingClientRect()
   const x=(e.clientX-bounds.left)/Math.max(bounds.width,1),y=(e.clientY-bounds.top)/Math.max(bounds.height,1)
   rt.inside=x>=0&&x<=1&&y>=0&&y<=1
   rt.pointer.set(x*2-1,1-y*2);rt.dirty=true;invalidate()
  }
  const leave=()=>{rt.inside=false;rt.dirty=true;invalidate()}
  stage?.addEventListener('pointermove',move);stage?.addEventListener('pointerleave',leave)
  const loader=new T.TextureLoader()
  const prepare=(card:Card,src:string|null)=>{
   if(card.src===src)return
   card.src=src;const token=++card.token
   card.texture?.dispose();card.texture=null;card.mesh.material.map=null;card.mesh.material.needsUpdate=true
   if(!src)return
   loader.load(src,texture=>{
    if(!rt.alive||card.token!==token){texture.dispose();return}
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy());texture.minFilter=T.LinearMipmapLinearFilter;texture.generateMipmaps=true
    card.texture=texture;card.mesh.material.map=texture;card.mesh.material.color.set(0xffffff);card.mesh.material.needsUpdate=true;invalidate()
   },undefined,()=>{})
  }
  // Only load previews that enter the visible portion of the helix.
  const syncCards=()=>{
   const input=motion.current.cards??[]
   cards.forEach((c,i)=>{const p=input[i];c.mesh.visible=Boolean(p?.visible);if(!p?.visible)return
    prepare(c,p.src);c.mesh.position.set(p.x,p.y,p.z);c.mesh.lookAt(0,p.y,0)
   })
  }
  rt.frame=0
  const drawCube=()=>{
   syncCards()
   const previous=gl.getRenderTarget(),face=gl.getActiveCubeFace(),level=gl.getActiveMipmapLevel()
   try{gl.setRenderTarget(cube,rt.face);gl.clear();gl.render(scene,cams[rt.face]);rt.face=(rt.face+1)%6}
   finally{gl.setRenderTarget(previous,face,level)}
  }
  // Attach per-frame work to the runtime without another React render.
  renderWork.current=drawCube
  invalidate()
  return()=>{
   rt.alive=false;runtime.current=null;renderWork.current=null
   stage?.removeEventListener('pointermove',move);stage?.removeEventListener('pointerleave',leave)
   cards.forEach(c=>{c.token++;c.texture?.dispose();c.mesh.geometry.dispose();c.mesh.material.dispose();scene.remove(c.mesh)})
   owned.forEach(({mesh,original,material,originalGeometry,geometry})=>{mesh.material=original;mesh.geometry=originalGeometry;material.dispose();geometry.dispose()})
   trail.dispose();cube.dispose()
  }
 },[gl,model,motion,invalidate])
 const renderWork=useRef<(()=>void)|null>(null)
 useFrame(()=>{
  const rt=runtime.current;if(!rt)return
  gl.getDrawingBufferSize(rt.resolution)
  rt.frame++;if(rt.frame%2===0)renderWork.current?.()
  const {ctx,canvas,trail}=rt
  ctx.globalCompositeOperation='destination-in';ctx.fillStyle='rgba(0,0,0,'+TRAIL.decay+')';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.globalCompositeOperation='source-over'
  if(rt.inside&&group.current){
   rt.ray.setFromCamera(rt.pointer,camera)
   if(rt.ray.intersectObject(group.current,true).length){
    const x=(rt.pointer.x+1)*.5*canvas.width,y=(1-rt.pointer.y)*.5*canvas.height
    const r=Math.max(1,Math.round(canvas.width*TRAIL.brush*TRAIL.size))
    ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(Math.floor(x/r)*r,Math.floor(y/r)*r,r,r)
   }
  }
  trail.needsUpdate=true
 })
}
