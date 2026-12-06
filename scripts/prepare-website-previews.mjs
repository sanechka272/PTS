import sharp from 'sharp'
import {mkdir} from 'node:fs/promises'
const slugs=["constant-school","auto-krislych","zlata-agro","holdyou","f-47","chudozir","dental-spot","feel-free-water","gont-company","happy-time","mineralna-vata","senina","volonterium","zahidalexbur","reset-academy"]
await mkdir('public/portfolio/sites',{recursive:true})
for(const slug of slugs){
 for(const kind of ['hero','detail']){
  const filename='public/portfolio/gallery/'+slug+'-'+kind+'.jpg'
  const metadata=await sharp(filename).metadata()
  if(metadata.width!==1600||metadata.height!==1000)throw new Error('Unexpected gallery resolution: '+filename)
 }
 await sharp('public/portfolio/gallery/'+slug+'-hero.jpg').resize(640,400,{fit:'inside',withoutEnlargement:true}).webp({quality:78}).toFile('public/portfolio/sites/'+slug+'.webp')
}
console.log('[portfolio] generated '+slugs.length+' lightweight orbit previews from verified 1600×1000 originals')

// Fail the build if a newly added HD frame is absent or has unexpected dimensions.
for(const slug of ["reset-clinic","the-camp","aqua-crystal","mk-invest","constant-school","auto-krislych","zlata-agro","holdyou","f-47","chudozir","dental-spot","feel-free-water","gont-company","happy-time","mineralna-vata","senina","volonterium","zahidalexbur","reset-academy"]){
 for(const n of ['03','04']){
  const path='public/portfolio/gallery/'+slug+'-section-'+n+'.jpg';const meta=await sharp(path).metadata();if(meta.width!==1600||meta.height!==1000)throw new Error('Unexpected gallery frame dimensions: '+path)
 }
}
console.log('[portfolio] 38 extra gallery frames checked')
