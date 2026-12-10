import * as T from 'three'

export type CheckmateScene={draw:(progress:number)=>void;dispose:()=>void}
const PROFILE=[[0,0],[.65,0],[.76,.045],[.79,.13],[.75,.21],[.68,.25],[.69,.34],[.74,.40],[.72,.48],[.63,.55],[.51,.60],[.54,.70],[.50,.77],[.40,.86],[.33,1.02],[.27,1.28],[.25,1.53],[.28,1.78],[.34,1.98],[.43,2.12],[.48,2.16],[.52,2.23],[.50,2.29],[.43,2.32],[.40,2.38],[.47,2.44],[.56,2.56],[.59,2.68],[.55,2.73],[.40,2.77],[.22,2.78],[0,2.78]] as const
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
export function createCheckmateScene(host:HTMLDivElement):CheckmateScene{
 const scene=new T.Scene()
 const camera=new T.PerspectiveCamera(37,1,.1,45)
 const gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 gl.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));gl.setClearColor(0x000000,0)
 gl.outputColorSpace=T.SRGBColorSpace;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.16
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
 host.appendChild(gl.domElement)
 const geos=new Set<T.BufferGeometry>(),mats=new Set<T.Material>()
 const mesh=(g:T.BufferGeometry,m:T.Material)=>{geos.add(g);mats.add(m);return new T.Mesh(g,m)}
 const physical=(color:number,metalness:number,roughness:number)=>new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:.85,clearcoatRoughness:.16})
 const black=physical(0x171315,.82,.23),red=physical(0x9d0706,.7,.27)
 // Procedural softboxes in a tiny equirectangular environment: no downloads.
 const ew=128,eh=64,envData=new Uint16Array(ew*eh*4)
 const lights=[{dir:new T.Vector3(-.8,.7,.7).normalize(),c:[1,.9,.78],power:7},{dir:new T.Vector3(.8,.2,-.5).normalize(),c:[1,.025,.01],power:6},{dir:new T.Vector3(.2,1,.1).normalize(),c:[1,.95,.88],power:4}]
 const dir=new T.Vector3()
 for(let y=0;y<eh;y++)for(let x=0;x<ew;x++){
  const th=Math.PI*(y+.5)/eh,ph=2*Math.PI*(x+.5)/ew
  dir.set(-Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph))
  const c=[.07,.055,.05]
  for(const l of lights){const f=l.power*Math.pow(Math.max(0,dir.dot(l.dir)),14);for(let k=0;k<3;k++)c[k]+=f*l.c[k]}
  const i=(y*ew+x)*4;for(let k=0;k<3;k++)envData[i+k]=T.DataUtils.toHalfFloat(c[k]);envData[i+3]=T.DataUtils.toHalfFloat(1)
 }
 const source=new T.DataTexture(envData,ew,eh,T.RGBAFormat,T.HalfFloatType);source.mapping=T.EquirectangularReflectionMapping;source.colorSpace=T.LinearSRGBColorSpace;source.needsUpdate=true
 const pmrem=new T.PMREMGenerator(gl),environment=pmrem.fromEquirectangular(source)
 scene.environment=environment.texture;source.dispose();pmrem.dispose()
 scene.add(new T.AmbientLight(0xffe8db,.55))
 const key=new T.DirectionalLight(0xffe8d5,3.4);key.position.set(-4,7,5);key.castShadow=true
 key.shadow.mapSize.set(512,512);key.shadow.camera.left=-6;key.shadow.camera.right=6;key.shadow.camera.top=6;key.shadow.camera.bottom=-6;key.shadow.normalBias=.035;scene.add(key)
 const rim=new T.PointLight(0xff0a03,65,18,2);rim.position.set(4,3,-4);scene.add(rim)
 const fill=new T.PointLight(0xffe6cb,19,15,2);fill.position.set(-5,2,-2);scene.add(fill)
 const board=new T.Group(),tileGeo=new T.BoxGeometry(1.49,.11,1.49)
 const dark=physical(0x191515,.35,.34),light=physical(0x9c8c79,.25,.38)
 for(let z=0;z<8;z++)for(let x=0;x<8;x++){const tile=mesh(tileGeo,(x+z)%2?dark:light);tile.position.set((x-3.5)*1.5,-.065,(z-3.5)*1.5);tile.receiveShadow=true;board.add(tile)}
 scene.add(board)
 const squareMat=new T.MeshBasicMaterial({color:0xff160b,transparent:true,opacity:0,depthWrite:false})
 const square=mesh(new T.PlaneGeometry(1.42,1.42),squareMat);square.rotation.x=-Math.PI/2;square.position.set(.75,.005,-.75);scene.add(square)
 const edgeMat=new T.MeshBasicMaterial({color:0xff4d35,transparent:true,opacity:0})
 for(let i=0;i<4;i++){const edge=mesh(new T.BoxGeometry(1.5,.012,.035),edgeMat);edge.position.set(.75+(i>=2?(i===2?-.73:.73):0),.018,-.75+(i<2?(i===0?-.73:.73):0));if(i>=2)edge.rotation.y=Math.PI/2;scene.add(edge)}
 const king=new T.Group()
 const body=mesh(new T.LatheGeometry(PROFILE.map(([r,y])=>new T.Vector2(r,y)),64),black);body.castShadow=true;king.add(body)
 const ring=mesh(new T.TorusGeometry(.685,.035,8,56),red);ring.rotation.x=Math.PI/2;ring.position.y=.25;king.add(ring)
 const shape=new T.Shape(),cross=[[-.11,0],[.11,0],[.11,.26],[.34,.26],[.34,.46],[.11,.46],[.11,.7],[-.11,.7],[-.11,.46],[-.34,.46],[-.34,.26],[-.11,.26]]
 cross.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath()
 const crossMesh=mesh(new T.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,steps:1}),black);crossMesh.position.set(0,2.76,-.08);crossMesh.castShadow=true;king.add(crossMesh);scene.add(king)
 const pawnGeo=new T.LatheGeometry([[0,0],[.42,0],[.46,.11],[.37,.22],[.26,.25],[.20,.50],[.26,.73],[.31,.80],[.27,.88],[0,.88]].map(([r,y])=>new T.Vector2(r,y)),32)
 const headGeo=new T.SphereGeometry(.27,24,14)
 for(const [x,z,s] of [[-3.75,-2.25,.9],[3.75,-3.75,.82],[-3.75,3.75,1],[3.75,2.25,.95]]){
  const p=new T.Group(),stem=mesh(pawnGeo,black),ball=mesh(headGeo,black);ball.position.y=1.03;stem.castShadow=true;ball.castShadow=true;p.add(stem,ball);p.position.set(x,0,z);p.scale.setScalar(s);scene.add(p)
 }
 let disposed=false
 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.fov=w/h<.9?47:37;camera.updateProjectionMatrix();gl.setSize(w,h,false)}
 const ro=new ResizeObserver(resize);ro.observe(host);resize()
 function draw(progress:number){
  if(disposed)return
  const p=clamp(progress),travel=clamp((p-.19)/.40),smooth=travel*travel*(3-2*travel),air=Math.sin(Math.PI*travel)
  king.position.set(-.75+1.5*smooth,.42*air,.75-1.5*smooth);king.rotation.set(-.035*air,.2+.10*smooth,-.16*air)
  const charge=clamp((p-.07)/.17),landing=clamp((p-.55)/.09)
  squareMat.opacity=charge*(.10+.22*landing);edgeMat.opacity=charge*(.40+.60*landing)
  rim.intensity=52+landing*32
  const narrow=camera.aspect<.9
  camera.position.set((narrow?5.6:6.5)-p*.38,narrow?4.8:4.0,narrow?11.4:10.8-p*.65)
  camera.lookAt(0,1.35,0);gl.render(scene,camera)
 }
 draw(0)
 return {draw,dispose(){if(disposed)return;disposed=true;ro.disconnect();environment.dispose();geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());key.shadow.map?.dispose();gl.dispose();gl.forceContextLoss();gl.domElement.remove()}}
}
