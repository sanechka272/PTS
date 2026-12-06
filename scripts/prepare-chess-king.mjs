import * as THREE from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {mkdir,writeFile} from 'node:fs/promises'

// GLTFExporter uses FileReader in browsers; Node's Blob provides the same bytes.
globalThis.FileReader ??= class {
 result=null
 readAsArrayBuffer(blob){blob.arrayBuffer().then(buffer=>{this.result=buffer;this.onloadend?.()}).catch(error=>{this.error=error;this.onerror?.(error)})}
 readAsDataURL(blob){blob.arrayBuffer().then(buffer=>{this.result='data:'+blob.type+';base64,'+Buffer.from(buffer).toString('base64');this.onloadend?.()}).catch(error=>{this.error=error;this.onerror?.(error)})}
}
const king=new THREE.Group()
king.name='PTS Obsidian King'
const obsidian=new THREE.MeshPhysicalMaterial({name:'Polished black obsidian',color:0x252525,metalness:.64,roughness:.24,clearcoat:1,clearcoatRoughness:.13})
const red=new THREE.MeshPhysicalMaterial({name:'PTS red anodized metal',color:0xd41b12,metalness:.76,roughness:.23,clearcoat:.85,clearcoatRoughness:.16})
// A turned Staunton silhouette: rounded foot, double collar, narrow flared
// stem, broad crown, and a solid beveled cross. No textures or external assets.
function turned(name,profile,material){
 const pts=profile.map(([r,y])=>new THREE.Vector2(r,y))
 const curve=new THREE.SplineCurve(pts)
 const sampled=curve.getPoints(112).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y))
 // Preserve the exact cap endpoints and keep the profile ordered vertically.
 for(let i=1;i<sampled.length;i++)sampled[i].y=Math.max(sampled[i-1].y,sampled[i].y)
 const geometry=new THREE.LatheGeometry(sampled,80)
 geometry.computeBoundingSphere()
 const mesh=new THREE.Mesh(geometry,material);mesh.name=name;king.add(mesh)
}
turned('Red metal foot',[[0,0],[.63,0],[.72,.018],[.76,.065],[.77,.12],[.75,.17],[.70,.205],[.63,.22],[0,.22]],red)
turned('Sculpted black king',[[0,.22],[.62,.22],[.72,.24],[.78,.285],[.79,.35],[.76,.41],[.69,.45],[.65,.46],[.70,.49],[.73,.54],[.72,.59],[.67,.63],[.57,.65],[.52,.69],[.55,.73],[.57,.78],[.55,.83],[.47,.86],[.40,.88],[.34,.97],[.28,1.13],[.235,1.34],[.215,1.58],[.225,1.81],[.26,2.03],[.31,2.18],[.39,2.28],[.43,2.30],[.46,2.34],[.48,2.39],[.46,2.44],[.40,2.47],[.35,2.48],[.40,2.51],[.48,2.56],[.53,2.66],[.55,2.78],[.52,2.84],[.46,2.87],[.28,2.90],[.20,2.92],[0,2.92]],obsidian)
const shape=new THREE.Shape()
const cross=[[-.105,0],[.105,0],[.105,.275],[.34,.275],[.34,.465],[.105,.465],[.105,.73],[-.105,.73],[-.105,.465],[-.34,.465],[-.34,.275],[-.105,.275]]
cross.forEach(([x,y],i)=>i===0?shape.moveTo(x,y):shape.lineTo(x,y));shape.closePath()
const crossGeometry=new THREE.ExtrudeGeometry(shape,{depth:.15,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:4,steps:1,curveSegments:1})
crossGeometry.translate(0,2.88,-.075)
const crossMesh=new THREE.Mesh(crossGeometry,obsidian);crossMesh.name='Beveled cross';king.add(crossMesh)
king.updateMatrixWorld(true)
const bounds=new THREE.Box3().setFromObject(king)
const center=bounds.getCenter(new THREE.Vector3())
for(const child of king.children)child.position.sub(center)
king.updateMatrixWorld(true)
const output=await new GLTFExporter().parseAsync(king,{binary:true,onlyVisible:true})
if(!(output instanceof ArrayBuffer))throw new Error('GLB export failed')
const bytes=Buffer.from(output)
if(bytes.length>2*1024*1024||bytes.readUInt32LE(0)!==0x46546c67)throw new Error('Invalid or oversized chess GLB')
await mkdir('public/models',{recursive:true})
await writeFile('public/models/pts-king.glb',bytes)
console.log('[3d] PTS chess king: '+Math.round(bytes.length/1024)+' KiB GLB, '+king.children.length+' meshes')
