import * as THREE from 'three'

// Reference: a sculptural king with a broad continuous helical blade,
// a slim twisted core, a flared crown and a heavy two-tier plinth.
export function createSpiralKing(){
 const model=new THREE.Group()
 model.name='PTS Spiral King'
 const material=new THREE.MeshPhysicalMaterial({
  name:'Black satin ceramic',color:0x070707,metalness:.36,roughness:.24,
  clearcoat:.65,clearcoatRoughness:.2,envMapIntensity:1.15
 })
 const add=(g:THREE.BufferGeometry,name:string)=>{
  const mesh=new THREE.Mesh(g,material);mesh.name=name;model.add(mesh);return mesh
 }
 const lathe=(profile:number[][],name:string)=>add(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),96),name)
 lathe([[0,0],[.93,0],[1.025,.025],[1.055,.065],[1.055,.19],[1.025,.225],[.94,.25],[.89,.255],[.89,.32],[.85,.365],[.73,.39],[0,.39]],'Two-tier circular plinth')
 // Slim sculpted central support: elliptical sections twist with height.
 const n=80,m=48,vertices:number[]=[],indices:number[]=[]
 const coreProfile=[[.36,.57,.41],[.65,.43,.28],[1.05,.28,.15],[1.55,.23,.105],[2.05,.24,.11],[2.50,.31,.15],[2.85,.43,.22],[3.12,.52,.35],[3.27,.57,.42]]
 for(let i=0;i<=n;i++){
  const q=i/n*(coreProfile.length-1),k=Math.min(coreProfile.length-2,Math.floor(q)),f=q-k,a=coreProfile[k],b=coreProfile[k+1]
  const y=THREE.MathUtils.lerp(a[0],b[0],f),rx=THREE.MathUtils.lerp(a[1],b[1],f),rz=THREE.MathUtils.lerp(a[2],b[2],f),angle=y*1.7
  for(let j=0;j<m;j++){
   const t=j/m*Math.PI*2,x=rx*Math.cos(t),z=rz*Math.sin(t)
   vertices.push(x*Math.cos(angle)-z*Math.sin(angle),y,x*Math.sin(angle)+z*Math.cos(angle))
  }
 }
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m,c=(i+1)*m+j,d=(i+1)*m+(j+1)%m;indices.push(a,c,b,b,c,d)}
 const core=new THREE.BufferGeometry();core.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));core.setIndex(indices);core.computeVertexNormals();add(core,'Twisted narrow core')
 // The top is a flared cup with a fine rounded lip and a dark concave upper surface.
 lathe([[0,3.12],[.39,3.12],[.46,3.17],[.52,3.25],[.64,3.43],[.74,3.62],[.76,3.69],[.755,3.72],[.72,3.735],[.62,3.71],[.45,3.66],[.24,3.62],[0,3.62]],'Flared crown')
 // Rounded rectangular cross, beveled in real geometry.
 const cross=new THREE.Shape()
 ;[[-.115,0],[.115,0],[.115,.28],[.38,.28],[.38,.51],[.115,.51],[.115,.80],[-.115,.80],[-.115,.51],[-.38,.51],[-.38,.28],[-.115,.28]].forEach(([x,y],i)=>i?cross.lineTo(x,y):cross.moveTo(x,y))
 cross.closePath()
 const crossMesh=add(new THREE.ExtrudeGeometry(cross,{depth:.18,bevelEnabled:true,bevelThickness:.024,bevelSize:.024,bevelSegments:3,steps:1,curveSegments:8}),'Beveled king cross')
 crossMesh.position.set(0,3.65,-.09)
 // One continuous 1.55-turn ribbon, with real thickness and beveled edges.
 const N=256,M=16,verts:number[]=[],ix:number[]=[]
 for(let i=0;i<=N;i++){
  const u=i/N,theta=-.76+u*Math.PI*3.12,y=.56+u*2.52
  const r=.86-.06*Math.sin(Math.PI*u)+.04*Math.cos(2*Math.PI*u)
  const width=.28+.025*Math.sin(Math.PI*u)
  const tilt=.28+.17*Math.sin(theta+.5)
  const edgeScale=.82+.18*Math.sin(Math.PI*u)
  for(let j=0;j<M;j++){
   const a=j/M*Math.PI*2,c=Math.cos(a),s=Math.sin(a)
   const v=Math.sign(c)*Math.pow(Math.abs(c),.24)*width*edgeScale
   const d=Math.sign(s)*Math.pow(Math.abs(s),.35)*.043
   const radius=r+Math.sin(tilt)*v+Math.cos(tilt)*d
   verts.push(radius*Math.cos(theta),y+Math.cos(tilt)*v-Math.sin(tilt)*d,radius*Math.sin(theta))
  }
 }
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const a=i*M+j,b=i*M+(j+1)%M,c=(i+1)*M+j,d=(i+1)*M+(j+1)%M
  ix.push(a,b,c,b,d,c)
 }
 for(let j=1;j<M-1;j++){ix.push(0,j+1,j);ix.push(N*M,N*M+j,N*M+j+1)}
 const ribbon=new THREE.BufferGeometry();ribbon.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));ribbon.setIndex(ix);ribbon.computeVertexNormals()
 // Correct winding if the front outer face points inward.
 const normal=ribbon.getAttribute('normal'),pos=ribbon.getAttribute('position')
 const mid=Math.floor(N/2)*M+M/4
 if(normal.getX(mid)*pos.getX(mid)+normal.getZ(mid)*pos.getZ(mid)<0){for(let i=0;i<ix.length;i+=3){const a=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=a}ribbon.setIndex(ix);ribbon.computeVertexNormals()}
 add(ribbon,'Continuous sculptural helix')
 model.updateMatrixWorld(true)
 const center=new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3())
 for(const child of model.children)child.position.sub(center)
 model.updateMatrixWorld(true)
 return model
}
