import * as THREE from 'three'

// A single closed, two-turn sculptural ribbon. The two passes have different
// radial/vertical positions, so the crossings have actual spatial separation.
export function createGlassRibbon(){
 const sculpture=new THREE.Group()
 sculpture.name='PTS Glass Continuum'
 const N=320, M=32
 const center=(t:number)=>new THREE.Vector3((1.02+.38*Math.cos(t))*Math.cos(2*t),1.02*Math.sin(t),(1.02+.38*Math.cos(t))*Math.sin(2*t))
 const frame=(t:number)=>{
  const p=center(t),tangent=center(t+.0001).sub(center(t-.0001)).normalize()
  const vertical=new THREE.Vector3(0,1,0)
  const width=vertical.addScaledVector(tangent,-vertical.dot(tangent)).normalize()
  width.applyAxisAngle(tangent,.52*Math.sin(t+.4)+.26*Math.sin(2*t))
  const normal=new THREE.Vector3().crossVectors(tangent,width).normalize()
  return {p,width,normal}
 }
 const verts:number[]=[],indices:number[]=[]
 // Rounded rectangular section rather than a zero-thickness sheet.
 const corners=Array.from({length:M},(_,j)=>{
  const a=2*Math.PI*j/M,ca=Math.cos(a),sa=Math.sin(a)
  return [Math.sign(ca)*Math.pow(Math.abs(ca),.29)*.32,Math.sign(sa)*Math.pow(Math.abs(sa),.37)*.045]
 })
 for(let i=0;i<=N;i++){
  const {p,width,normal}=frame(2*Math.PI*i/N)
  for(const [u,v] of corners){const point=p.clone().addScaledVector(width,u).addScaledVector(normal,v);verts.push(point.x,point.y,point.z)}
 }
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const a=i*M+j,b=i*M+(j+1)%M,c=(i+1)*M+j,d=(i+1)*M+(j+1)%M
  indices.push(a,b,c,b,d,c)
 }
 const shape=new THREE.BufferGeometry()
 shape.setAttribute('position',new THREE.Float32BufferAttribute(verts,3))
 shape.setIndex(indices);shape.computeVertexNormals()
 // Weld seam normals to keep the studio highlights continuous.
 const normals=shape.getAttribute('normal')
 for(let j=0;j<M;j++){const a=new THREE.Vector3().fromBufferAttribute(normals,j),b=new THREE.Vector3().fromBufferAttribute(normals,N*M+j);a.add(b).normalize();normals.setXYZ(j,a.x,a.y,a.z);normals.setXYZ(N*M+j,a.x,a.y,a.z)}
 normals.needsUpdate=true;shape.computeBoundingSphere()
 const black=new THREE.MeshPhysicalMaterial({
  name:'Opaque black ceramic',color:0x080808,metalness:.42,roughness:.27,
  transparent:false,opacity:1,transmission:0,clearcoat:.42,clearcoatRoughness:.28,
  envMapIntensity:.75,side:THREE.FrontSide,depthWrite:true
 })
 const shell=new THREE.Mesh(shape,black);shell.name='Sculpted black double loop';sculpture.add(shell)
 sculpture.updateMatrixWorld(true)
 const box=new THREE.Box3().setFromObject(sculpture),centerPoint=box.getCenter(new THREE.Vector3())
 for(const child of sculpture.children)child.position.sub(centerPoint)
 sculpture.updateMatrixWorld(true)
 return sculpture
}
