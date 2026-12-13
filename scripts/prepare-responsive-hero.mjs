import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
const source='public/art/pts-new-hero-art.webp'
const {width}=await sharp(source).metadata()
if(!width)throw new Error('Hero asset has no width')
await mkdir('public/art/responsive',{recursive:true})
for(const size of [480,768,1200]){
  // A width descriptor must match the actual output width.
  if(width<size)throw new Error('Hero source is smaller than expected')
  await sharp(source).resize({width:size,withoutEnlargement:true}).webp({quality:88,effort:5}).toFile('public/art/responsive/pts-hero-'+size+'.webp')
}
