import sharp from 'sharp'
import {mkdir,stat} from 'node:fs/promises'

const art=[
 ['public/portfolio/cases-statue-fast.jpg','public/portfolio/responsive/cases-statue',[480,768,1122]],
 ['public/portfolio/sites-portal-art.webp','public/portfolio/responsive/sites-portal',[640,960,1280,1983]],
]
const logos={
 'reset-clinic':'reset-clinic.webp','the-camp':'the-camp.webp',
 '811-dental-service':'811-dental-service.png','annsavi-clinic':'annsavi-clinic.png',
 'cottage-town':'cottage-town.png','aris-limassol':'aris-limassol.png',
 'cyprus-real-estate':'cyprus-real-estate.png','do-laser':'do-laser-black.png',
}
await Promise.all(['public/portfolio/responsive','public/case-logos/responsive'].map(p=>mkdir(p,{recursive:true})))
async function output(source,destination,width,options){
 const metadata=await sharp(source).metadata()
 if(!metadata.width||metadata.width<width)throw Error('Invalid width '+source)
 await sharp(source).resize({width,withoutEnlargement:true}).webp(options).toFile(destination)
 const actual=await sharp(destination).metadata()
 if(actual.width!==width)throw Error('Incorrect srcset width '+destination)
 console.log('[home-media]',destination,(await stat(destination)).size,'bytes')
}
for(const [source,base,widths] of art){
 for(const width of widths)await output(source,base+'-'+width+'.webp',width,{quality:86,alphaQuality:95,effort:5})
}
for(const [slug,name] of Object.entries(logos)){
 const source='public/case-logos/'+name
 const {width}=await sharp(source).metadata()
 if(!width)throw Error('Missing logo dimensions: '+source)
 for(const w of new Set([128,256,512].map(n=>Math.min(n,width))))await output(source,'public/case-logos/responsive/'+slug+'-'+w+'.webp',w,{lossless:true,effort:5})
}
