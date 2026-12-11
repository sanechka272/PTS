import * as THREE from 'three'

// Same profiles, materials and bevels as the original PTS GLB generator.
export function createOriginalKing(){
const king=new THREE.Group()
king.name='PTS Monument King V2'
const obsidian=new THREE.MeshPhysicalMaterial({name:'Satin black obsidian',color:0x2d3035,metalness:.22,roughness:.41,clearcoat:.22,clearcoatRoughness:.48,envMapIntensity:1.05})
const red=new THREE.MeshPhysicalMaterial({name:'PTS satin red inlay',color:0xb90808,metalness:.28,roughness:.43,clearcoat:.18,clearcoatRoughness:.45,envMapIntensity:.85})
// A turned Staunton silhouette: rounded foot, double collar, narrow flared
// stem, broad crown, and a solid beveled cross. No textures or external assets.
function turned(name:string,profile:number[][],material:THREE.Material){
 const pts=profile.map(([r,y])=>new THREE.Vector2(r,y))
 const curve=new THREE.SplineCurve(pts)
 const sampled=curve.getPoints(144).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y))
 // Preserve the exact cap endpoints and keep the profile ordered vertically.
 for(let i=1;i<sampled.length;i++)sampled[i].y=Math.max(sampled[i-1].y,sampled[i].y)
 const geometry=new THREE.LatheGeometry(sampled,112)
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
const crossGeometry=new THREE.ExtrudeGeometry(shape,{depth:.21,bevelEnabled:true,bevelSize:.045,bevelThickness:.04,bevelSegments:5,steps:1,curveSegments:1})
crossGeometry.translate(0,2.92,-.105)
const crossMesh=new THREE.Mesh(crossGeometry,obsidian);crossMesh.name='Beveled cross';king.add(crossMesh)
king.updateMatrixWorld(true)
const bounds=new THREE.Box3().setFromObject(king)
const center=bounds.getCenter(new THREE.Vector3())
for(const child of king.children)child.position.sub(center)
king.updateMatrixWorld(true)
return king
}
