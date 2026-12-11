import * as THREE from 'three'

// A single closed, two-turn sculptural ribbon. The two passes have different
// radial/vertical positions, so the crossings have actual spatial separation.
export function createGlassRibbon(){
 const sculpture=new THREE.Group()
 sculpture.name='PTS Glass Continuum'
 const N=256, M=24
 const center=(t:number)=>new THREE.Vector3((1.06+.61*Math.cos(t))*Math.cos(2*t),.94*Math.sin(t),(1.06+.61*Math.cos(t))*Math.sin(2*t))
 const frame=(t:number)=>{
  const p=center(t),tangent=center(t+.0001).sub(center(t-.0001)).normalize()
  const vertical=new THREE.Vector3(0,1,0)
  const width=vertical.addScaledVector(tangent,-vertical.dot(tangent)).normalize()
  width.applyAxisAngle(tangent,.34*Math.sin(t+.4)+.22*Math.sin(2*t))
  const normal=new THREE.Vector3().crossVectors(tangent,width).normalize()
  return {p,width,normal}
 }
 const verts:number[]=[],indices:number[]=[]
 // Rounded rectangular section rather than a zero-thickness sheet.
 const corners=Array.from({length:M},(_,j)=>{
  const a=2*Math.PI*j/M,ca=Math.cos(a),sa=Math.sin(a)
  return [Math.sign(ca)*Math.pow(Math.abs(ca),.29)*.285,Math.sign(sa)*Math.pow(Math.abs(sa),.37)*.036]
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
 const glass=new THREE.MeshPhysicalMaterial({
  name:'Smoked neutral glass',color:0x777982,metalness:.10,roughness:.16,
  transparent:true,opacity:.72,transmission:.25,thickness:.10,ior:1.47,
  clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.2,side:THREE.DoubleSide,depthWrite:false
 })
 const shell=new THREE.Mesh(shape,glass);shell.name='Continuous rounded glass band';shell.renderOrder=1;sculpture.add(shell)
 const edgeMaterial=new THREE.MeshPhysicalMaterial({name:'PTS red glass edges',color:0xb30b12,emissive:0xe50012,emissiveIntensity:.48,metalness:.34,roughness:.20,clearcoat:.75,envMapIntensity:1})
 for(const sign of [-1,1]){
  const points:THREE.Vector3[]=[]
  for(let i=0;i<N;i++){const {p,width}=frame(2*Math.PI*i/N);points.push(p.addScaledVector(width,sign*.281))}
  const curve=new THREE.CatmullRomCurve3(points,true,'centripetal')
  const edge=new THREE.Mesh(new THREE.TubeGeometry(curve,N,.016,8,true),edgeMaterial);edge.name='Fine red rim';sculpture.add(edge)
 }
 sculpture.updateMatrixWorld(true)
 const box=new THREE.Box3().setFromObject(sculpture),centerPoint=box.getCenter(new THREE.Vector3())
 for(const child of sculpture.children)child.position.sub(centerPoint)
 sculpture.updateMatrixWorld(true)
 return sculpture
}
