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
king.name='PTS Monument King V2'
const obsidian=new THREE.MeshPhysicalMaterial({name:'Polished black obsidian',color:0x18191b,metalness:.79,roughness:.28,clearcoat:.8,clearcoatRoughness:.19})
const red=new THREE.MeshPhysicalMaterial({name:'PTS red anodized metal',color:0xb90808,metalness:.82,roughness:.29,clearcoat:.8,clearcoatRoughness:.2})
// A turned Staunton silhouette: rounded foot, double collar, narrow flared
// stem, broad crown, and a solid beveled cross. No textures or external assets.
function turned(name,profile,material){
 const pts=profile.map(([r,y])=>new THREE.Vector2(r,y))
 const curve=new THREE.SplineCurve(pts)
 const sampled=curve.getPoints(72).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y))
 // Preserve the exact cap endpoints and keep the profile ordered vertically.
 for(let i=1;i<sampled.length;i++)sampled[i].y=Math.max(sampled[i-1].y,sampled[i].y)
 const geometry=new THREE.LatheGeometry(sampled,64)
 geometry.computeBoundingSphere()
 const mesh=new THREE.Mesh(geometry,material);mesh.name=name;king.add(mesh)
}
// Wide, machined plinth; slender sculpted body; a discrete red collar.
turned('Black architectural plinth',[[0,0],[.72,0],[.82,.035],[.84,.10],[.84,.18],[.79,.24],[.73,.27],[.73,.34],[.69,.37],[.65,.37],[0,.37]],obsidian)
turned('Red inlaid base ring',[[0,.34],[.69,.34],[.715,.37],[.715,.415],[.68,.44],[0,.44]],red)
turned('Monument body',[[0,.44],[.67,.44],[.74,.48],[.75,.54],[.70,.60],[.57,.64],[.53,.71],[.51,.79],[.43,.88],[.36,1.04],[.31,1.25],[.28,1.50],[.28,1.73],[.32,1.98],[.38,2.15],[.45,2.26],[.51,2.29],[.54,2.34],[.54,2.39],[.47,2.42],[.41,2.45],[.42,2.52],[.52,2.61],[.60,2.74],[.62,2.84],[.59,2.90],[.49,2.93],[.33,2.96],[.21,2.96],[0,2.96]],obsidian)
turned('Red crown inlay',[[0,2.34],[.50,2.34],[.55,2.36],[.55,2.39],[.50,2.42],[0,2.42]],red)
const shape=new THREE.Shape()
const cross=[[-.105,0],[.105,0],[.105,.275],[.34,.275],[.34,.465],[.105,.465],[.105,.73],[-.105,.73],[-.105,.465],[-.34,.465],[-.34,.275],[-.105,.275]]
cross.forEach(([x,y],i)=>i===0?shape.moveTo(x,y):shape.lineTo(x,y));shape.closePath()
const crossGeometry=new THREE.ExtrudeGeometry(shape,{depth:.21,bevelEnabled:true,bevelSize:.045,bevelThickness:.04,bevelSegments:3,steps:1,curveSegments:1})
crossGeometry.translate(0,2.92,-.105)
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
