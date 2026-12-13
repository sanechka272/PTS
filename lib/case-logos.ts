// Approved case brands. Keep logo paths shared across the home page and catalog.
export const caseLogos:Record<string,string>={
 'reset-clinic':'/case-logos/reset-clinic.webp',
 'the-camp':'/case-logos/the-camp.webp',
 '811-dental-service':'/case-logos/811-dental-service.png',
 'annsavi-clinic':'/case-logos/annsavi-clinic.png',
 'cottage-town':'/case-logos/cottage-town.png',
 'aris-limassol':'/case-logos/aris-limassol.png',
 'cyprus-real-estate':'/case-logos/cyprus-real-estate.png',
 'do-laser':'/case-logos/do-laser-black.png',
}

export const caseLogoDimensions:Record<string,readonly [number,number]> = {
 'reset-clinic':[1536,651], 'the-camp':[676,213],
 '811-dental-service':[358,94], 'annsavi-clinic':[496,137],
 'cottage-town':[380,87], 'aris-limassol':[100,100],
 'cyprus-real-estate':[274,46], 'do-laser':[860,694],
}
// Match the generated files exactly; never enlarge the source.
export function homeCaseLogoSrcSet(slug:string){
 const size=caseLogoDimensions[slug]
 if(!size)return undefined
 const widths=[...new Set([128,256,512].map(n=>Math.min(n,size[0])))]
 return widths.map(n=>'/case-logos/responsive/'+slug+'-'+n+'.webp '+n+'w').join(', ')
}
