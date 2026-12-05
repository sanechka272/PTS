import sharp from 'sharp'
import {access,mkdir} from 'node:fs/promises'
const dir='public/story'
await mkdir(dir,{recursive:true})
async function ensure(name,source,width,height){
 const target=dir+'/'+name+'.webp'
 try{await access(target);return}catch{}
 await sharp(source).resize(width,height,{fit:'cover'}).webp({quality:82}).toFile(target)
 console.log('[story] '+name+': local illustration fallback')
}
await ensure('backdrop',dir+'/backdrop.svg',1918,788)
await ensure('mobile',dir+'/mobile.svg',850,663)
for(const name of ['performance','web','creative','analytics'])await ensure(name,dir+'/'+name+'.svg',600,340)
