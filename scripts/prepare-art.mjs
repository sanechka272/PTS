import sharp from 'sharp';
import { mkdir, readFile, writeFile, access, rename } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const art = 'public/art', cache = '.art-cache';
await mkdir(cache,{recursive:true});
const sources = {
 david:'Michelangelo Buonarroti, Hoved fra statuen af David, , KAS2232, Statens Museum for Kunst.jpg',
 clinic:'Portrait Bust of a Woman - side (Chicago Art Institute 2002.11).jpg',
 camp:'Hiker descending from the Aiguillette du Brévent.jpg',
 water:'Never Say Never (Unsplash).jpg',
 solar:'Solar panels on the edge of farm.jpg',
};
async function source(name){
 const file=sources[name], normalized=file.replaceAll(' ','_'), hash=createHash('md5').update(normalized).digest('hex');
 const url='https://upload.wikimedia.org/wikipedia/commons/'+hash[0]+'/'+hash.slice(0,2)+'/'+encodeURIComponent(normalized);
 const local=path.join(cache,name+'.jpg');
 try { const data=await readFile(local); await sharp(data).metadata(); return data; } catch {}
 try {
  const res=await fetch(url,{signal:AbortSignal.timeout(12000),headers:{'User-Agent':'PTS-Portfolio/1.0 (website artwork preparation; Wikimedia Commons CC images)'}});
  if(!res.ok) throw new Error('HTTP '+res.status);
  const data=Buffer.from(await res.arrayBuffer());
  const optimized=await sharp(data).rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).jpeg({quality:90}).toBuffer();
  await writeFile(local,optimized);return optimized;
 } catch(e) {console.warn('[art] '+name+': '+e.message+'; using local illustration fallback.'); return null;}
}
const photos=Object.fromEntries(await Promise.all(Object.keys(sources).map(async n=>[n,await source(n)])));
const size={width:1280,height:800};
const svg=(w,h,body)=>Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 1280 800">'+body+'</svg>');
const paper='#eee4d1', black='#10100f', red='#ef281c';
const num=x=>Number(x.toFixed(3));
const defs='<defs><linearGradient id="metal" x1="0" x2="1" y1=".15" y2=".45"><stop stop-color="#c5beae"/><stop offset=".16" stop-color="#faf3e5"/><stop offset=".32" stop-color="#8d877a"/><stop offset=".55" stop-color="#181817"/><stop offset=".82" stop-color="#080808"/><stop offset=".95" stop-color="#7c786f"/><stop offset="1" stop-color="#181817"/></linearGradient><linearGradient id="shade"><stop stop-color="#090909" stop-opacity=".95"/><stop offset=".47" stop-color="#0a0a0a" stop-opacity=".4"/><stop offset="1" stop-color="#090909" stop-opacity="0"/></linearGradient><radialGradient id="vignette"><stop offset=".45" stop-color="#080808" stop-opacity="0"/><stop offset="1" stop-color="#080808" stop-opacity=".58"/></radialGradient></defs>';
function flag(t,top=false){
 const ox=top?640:-120,oy=top?30:635,step=top?92:123,rows=4,cols=14;
 const point=(x,y)=>[num(ox+x*step),num(oy+y*step*.55+Math.sin(x*.62+t*2.7+y*.45)*33+Math.sin(x*.23-t*2)*19)];
 let b='';
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const pts=[point(x,y),point(x+1,y),point(x+1,y+1),point(x,y+1)];b+='<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="'+((x+y)%2?black:paper)+'" opacity="'+num(.78+.22*Math.cos(x*.7+t*2))+'"/>';}
 return '<g transform="rotate('+(top?-8:5)+' 800 400)">'+b+'</g>';
}
function piece(t,pawn=false){
 const x=pawn?945:875,y=pawn?175:235,s=pawn?.83:.95;
 return '<g transform="translate('+x+' '+y+') rotate('+num(Math.sin(t*Math.PI*1.4)*6-2)+' 150 250) scale('+num(s*(1+t*.06))+')" fill="url(#metal)" stroke="#22201e" stroke-width="1.8">'+
 (pawn?'<circle cx="152" cy="83" r="67"/>':'<path d="M137 0H174V39H213V75H174V118H137V75H98V39H137Z"/><path d="M69 115Q155 83 239 115L228 156Q212 179 185 183H125Q91 175 81 154Z"/>')+
 '<ellipse cx="154" cy="182" rx="95" ry="23"/><path d="M117 196H191Q184 278 202 333Q214 368 253 409H55Q94 365 106 333Q124 278 117 196Z"/><ellipse cx="154" cy="410" rx="105" ry="21"/><rect x="36" y="418" width="236" height="33" rx="12"/><rect x="16" y="453" width="276" height="34" rx="13"/><path d="M117 207Q127 310 82 390" fill="none" stroke="#e9e1d3" stroke-opacity=".42" stroke-width="4"/></g>';
}
function overlay(t,kind,w,h){
 let b=defs;
 if(kind==='hero-king'){b+='<circle cx="930" cy="492" r="'+num(185*(.85+t*.25))+'" fill="'+red+'"/>'+flag(t)+piece(t);}
 else {b+=flag(t,true);if(kind==='cases-pawn')b+=piece(t,true);}
 b+='<rect width="1280" height="800" fill="url(#shade)"/><rect width="1280" height="800" fill="url(#vignette)"/>';
 return svg(w,h,b);
}
async function photoBase(w,h,kind){
 if(kind==='hero-king'&&photos.david){
  const photo=await sharp(photos.david).resize(Math.round(w*.67),h,{fit:'cover',position:'attention'}).grayscale().linear(1.2,-24).toColourspace('srgb').toBuffer();
  return sharp({create:{width:w,height:h,channels:3,background:black}}).composite([{input:photo,left:Math.round(w*.33),top:0}]).png().toBuffer();
 }
 return sharp({create:{width:w,height:h,channels:3,background:black}}).png().toBuffer();
}
async function prepareProject(name){
 const target=path.join(art,name+'.webp'); 
 let input=photos[name];
 if(!input)input=await readFile(path.join(art,name+'.svg'));
 const im=sharp(input).resize(1440,820,{fit:'cover',position:'attention'}).grayscale().linear(1.12,-10).toColourspace('srgb');
 await im.webp({quality:82}).toFile(target);
}
await Promise.all(['clinic','camp','water','solar'].map(prepareProject));
for(const [kind,count] of [['cases-pawn',90],['flag-wave',90]]){
 for(const [variant,n,w,h] of [['desktop',count,1280,800],['mobile',60,720,850]]){
  const dir=path.join('public/frames',kind,variant==='mobile'?'mobile':'');
  await mkdir(dir,{recursive:true});
  const base=await photoBase(w,h,kind);
  for(let i=0;i<n;i+=4){
   await Promise.all(Array.from({length:Math.min(4,n-i)},async(_,j)=>{
    const k=i+j,t=k/(n-1),name=String(k+1).padStart(4,'0')+'.webp';
    await sharp(base).composite([{input:overlay(t,kind,w,h)}]).webp({quality:70,effort:2}).toFile(path.join(dir,name));
   }));
  }
  await writeFile(path.join(dir,'manifest.json.tmp'),JSON.stringify({frames:n,width:w,height:h,source:'procedural editorial collage'}));
  await rename(path.join(dir,'manifest.json.tmp'),path.join(dir,'manifest.json'));
  console.log('[art] '+kind+' '+variant+': '+n+' frames');
 }
}

// Generate the original soundtrack alongside the existing local art assets.
await import('./prepare-soundtrack.mjs')
