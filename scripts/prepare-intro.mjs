import sharp from 'sharp'
import {mkdir,readFile,writeFile,access} from 'node:fs/promises'
const dir='public/intro'
await mkdir(dir,{recursive:true})
async function source(file,url){
 try{return await readFile(dir+'/'+file)}catch{}
 const response=await fetch(url,{signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw new Error(file+': HTTP '+response.status)
 const bytes=Buffer.from(await response.arrayBuffer())
 await writeFile(dir+'/'+file,bytes)
 return bytes
}
const [sprite,logo]=await Promise.allSettled([
 source('storyboard.png','https://d2ol7oe51mr4n9.cloudfront.net/user_3MWr6HirL6RmJC6MQ6oSJznS4WS/7ff5a5f0-5260-483c-a86f-1c013191ad1c.png'),
 source('original-logo.jpg','https://d2ol7oe51mr4n9.cloudfront.net/user_3MWr6HirL6RmJC6MQ6oSJznS4WS/5c76e468-c4b8-43cf-833f-07950a367cce.jpg')
])
try{
 if(sprite.status!=='fulfilled')throw sprite.reason
 const input=sprite.value,meta=await sharp(input,{animated:true}).metadata(),cell=320,frames=[]
 if((meta.pages||1)>1){
  for(let i=0;i<16;i++){
   const page=Math.round(i*((meta.pages||16)-1)/15)
   const data=await sharp(input,{page,pages:1}).resize(cell,cell,{fit:'cover'}).removeAlpha().png().toBuffer()
   frames.push(data)
  }
 }else{
  const w=meta.width,h=meta.height
  if(!w||!h||w<400||h<400||Math.abs(w/h-1)>.12)throw new Error('Unexpected storyboard dimensions')
  for(let i=0;i<16;i++){
   const x=i%4,y=Math.floor(i/4),left=Math.round(x*w/4)+2,top=Math.round(y*h/4)+2
   const width=Math.round((x+1)*w/4)-left-2,height=Math.round((y+1)*h/4)-top-2
   frames.push(await sharp(input).extract({left,top,width,height}).resize(cell,cell,{fit:'fill'}).removeAlpha().png().toBuffer())
  }
 }
 await sharp({create:{width:cell*4,height:cell*4,channels:3,background:'#000'}})
  .composite(frames.map((input,i)=>({input,left:(i%4)*cell,top:Math.floor(i/4)*cell})))
  .webp({quality:90,effort:5}).toFile(dir+'/sequence.webp')
 console.log('[intro] 16 original animation frames packed into WebP')
}catch(e){console.warn('[intro] Sprite unavailable; logo-only intro remains available: '+e.message)}
try{
 if(logo.status!=='fulfilled')throw logo.reason
 await sharp(logo.value).trim({background:'#000000',threshold:18}).resize({width:700}).flatten({background:'#000000'}).webp({quality:96}).toFile(dir+'/logo.webp')
 console.log('[intro] Original PTS logo extracted')
}catch(e){
 console.warn('[intro] Logo source unavailable; using local vector reconstruction: '+e.message)
 await sharp(dir+'/logo.svg').resize({width:700}).webp({quality:96}).toFile(dir+'/logo.webp')
}
