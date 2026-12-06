import sharp from 'sharp'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
const dir='public/portfolio',W=1648,H=928
await mkdir(dir,{recursive:true})
const local=dir+'/editorial-v2.png'
let original
try{original=await readFile(local)}catch{
 const response=await fetch('https://d2ol7oe51mr4n9.cloudfront.net/user_3MWr6HirL6RmJC6MQ6oSJznS4WS/09b88fd1-f49e-4d17-bf67-80ac4434b5db.png',{signal:AbortSignal.timeout(30000)})
 if(!response.ok)throw new Error('Portfolio reference download failed: '+response.status)
 original=Buffer.from(await response.arrayBuffer());await writeFile(local,original)
}
const image=await sharp(original).resize(W,H,{fit:'fill'}).removeAlpha().toColourspace('srgb').raw().toBuffer()
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
const points=[[0,530],[101,520],[256,548],[381,558],[503,578],[658,609],[781,588],[938,552],[1060,535],[1180,524],[1275,536],[1399,521],[1524,504],[1648,490]]
const seam=x=>{for(let i=1;i<points.length;i++){if(x<=points[i][0]){const [x0,y0]=points[i-1],[x1,y1]=points[i];return y0+(y1-y0)*(x-x0)/(x1-x0)}}return 490}
// Alpha-only isolation. No opaque black rectangles, shadows, or baked-in text.
function alpha(x,y,kind){
 const edge=seam(x)
 if(kind==='statue'){
  const belowText=smooth(455,500,y)
  const right=1-smooth(920+belowText*230,1038+belowText*240,x)
  const clearKicker=1-(1-smooth(260,365,x))*(1-smooth(112,185,y))
  return right*clearKicker*(1-smooth(edge-11,edge+1,y))
 }
 const left=smooth(395-(smooth(815,925,y)*440),535-(smooth(815,925,y)*440),x)
 const top=smooth(edge+1,edge+12,y)
 const clearCTA=1-smooth(1230,1510,x)*smooth(795,835,y)*(1-smooth(869,925,y))
 return left*top*clearCTA
}
async function layer(kind,filename){
 const rgba=Buffer.alloc(W*H*4)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=y*W+x;rgba[i*4]=image[i*3];rgba[i*4+1]=image[i*3+1];rgba[i*4+2]=image[i*3+2]
  rgba[i*4+3]=Math.round(alpha(x,y,kind)*255)
 }
 const input=await sharp(rgba,{raw:{width:W,height:H,channels:4}}).png().toBuffer()
 await sharp(input).webp({quality:91,alphaQuality:90,effort:4}).toFile(dir+'/'+filename+'-layer.webp')
 return input
}
const [statue,wave]=await Promise.all([layer('statue','statue'),layer('wave','wave')])
await sharp(statue).extract({left:0,top:0,width:1040,height:610}).webp({quality:88}).toFile(dir+'/statue-mobile.webp')
await sharp(wave).extract({left:480,top:550,width:1168,height:378}).webp({quality:88}).toFile(dir+'/wave-mobile.webp')
for(const [i,left] of [1049,1192,1333,1473].entries()){
 await sharp(image,{raw:{width:W,height:H,channels:3}}).extract({left,top:296,width:123,height:104}).resize(246,208).webp({quality:90}).toFile(dir+'/thumb-'+(i+1)+'.webp')
}
console.log('[portfolio] editorial v2: transparent statue and wave layers, four case thumbnails, mobile crops')

 // Isolate only the photographed ocean; remove reference browser mockups and captions.
 const waveW=1260,waveTop=725,waveH=H-waveTop
 const crest=[[0,908],[80,896],[170,886],[260,880],[350,872],[430,858],[520,846],[610,834],[680,830],[730,825],[800,812],[865,818],[930,806],[1000,794],[1060,777],[1120,775],[1190,756],[1260,760]]
 function crestAt(x){for(let i=1;i<crest.length;i++){if(x<=crest[i][0]){const [a,b]=crest[i-1],[c,d]=crest[i];return b+(d-b)*(x-a)/(c-a)}}return 760}
 const sea=Buffer.alloc(waveW*waveH*4)
 for(let y=0;y<waveH;y++)for(let x=0;x<waveW;x++){
  const yy=y+waveTop,src=(yy*W+x)*3,dst=(y*waveW+x)*4
  sea[dst]=image[src];sea[dst+1]=image[src+1];sea[dst+2]=image[src+2];sea[dst+3]=Math.round(smooth(crestAt(x)-4,crestAt(x)+9,yy)*255)
 }
 await sharp(sea,{raw:{width:waveW,height:waveH,channels:4}}).webp({quality:90,alphaQuality:92}).toFile(dir+'/carousel-wave.webp')
 console.log('[portfolio] ocean foreground for live website carousel')
