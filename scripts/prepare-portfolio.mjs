import sharp from 'sharp'
import {mkdir,readFile,writeFile,access} from 'node:fs/promises'
const dir='public/portfolio'
await mkdir(dir,{recursive:true})
const source=dir+'/reference.png'
let original
try{original=await readFile(source)}catch{
 const url='https://d2ol7oe51mr4n9.cloudfront.net/user_3MWr6HirL6RmJC6MQ6oSJznS4WS/2e9d4ac3-18ba-4f7c-9d5a-96f684608e05.png'
 const response=await fetch(url,{signal:AbortSignal.timeout(30000)})
 if(!response.ok)throw new Error('Portfolio reference download failed: '+response.status)
 original=Buffer.from(await response.arrayBuffer())
 await writeFile(source,original)
}
const image=await sharp(original).resize(1728,864,{fit:'fill'}).png().toBuffer()
// Preserve original photographic collage. Cover only the text and thumbnail areas,
// using the same near-black local tone with soft edges. Live HTML replaces them.
const masks=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1728" height="864"><defs><filter id="blur"><feGaussianBlur stdDeviation="12"/></filter></defs><g fill="#111110" filter="url(#blur)"><rect x="53" y="49" width="238" height="80" rx="12"/><rect x="1055" y="81" width="530" height="209" rx="16"/><rect x="1071" y="308" width="463" height="119" rx="8"/><rect x="1555" y="335" width="150" height="65" rx="8"/><rect x="46" y="554" width="396" height="244" rx="10"/><rect x="1553" y="710" width="151" height="81" rx="8"/></g><g fill="#111110"><rect x="66" y="58" width="214" height="62"/><rect x="1075" y="93" width="484" height="187"/><rect x="1085" y="323" width="440" height="94"/><rect x="1565" y="346" width="122" height="44"/><rect x="65" y="564" width="363" height="225"/><rect x="1568" y="727" width="120" height="48"/></g></svg>`)
await sharp(image).composite([{input:masks}]).webp({quality:92}).toFile(dir+'/diptych.webp')
for(const [i,left] of [1090,1200,1310,1420].entries()){
 await sharp(image).extract({left,top:328,width:101,height:84}).resize(204,168).webp({quality:88}).toFile(dir+'/thumb-'+(i+1)+'.webp')
}
await sharp(image).extract({left:480,top:555,width:1248,height:309}).webp({quality:90}).toFile(dir+'/wave.webp')
console.log('[portfolio] generated original reference collage and 5 crops')
