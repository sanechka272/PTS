'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useEffect,useRef,useState,type RefObject} from 'react'
import {galleryExtras} from '@/lib/gallery-extras'
import type {WebsitePortfolioProject} from '@/lib/website-portfolio'

const devices=[{id:'desktop',label:'Desktop',width:1440},{id:'tablet',label:'Tablet',width:768},{id:'mobile',label:'Mobile',width:390}] as const
type Device=typeof devices[number]['id']

export default function ProjectGallery({project,scrollRef}:{project:WebsitePortfolioProject;scrollRef:RefObject<HTMLDivElement|null>}){
 const images=[project.galleryHero,project.galleryDetail,...(galleryExtras[project.slug]??[])].filter((src):src is string=>Boolean(src))
 const poster=project.preview??project.galleryHero??project.galleryDetail
 const shell=useRef<HTMLDivElement>(null),viewport=useRef<HTMLDivElement>(null),staticScroll=useRef<HTMLDivElement>(null)
 const [device,setDevice]=useState<Device>('desktop')
 const [smallScreen,setSmallScreen]=useState(false)
 const [mode,setMode]=useState<'live'|'gallery'>('live')
 const [revision,setRevision]=useState(0)
 const [size,setSize]=useState({width:0,height:0})
 const [loading,setLoading]=useState(true)
 const [expanded,setExpanded]=useState(false)
 const [timedOut,setTimedOut]=useState(false)
 const [framePolicy,setFramePolicy]=useState<'checking'|'blocked'|'unknown'|'no-block-header'>('checking')
 useEffect(()=>{
  const controller=new AbortController()
  fetch('/api/portfolio-frame/'+encodeURIComponent(project.slug),{signal:controller.signal}).then(r=>r.ok?r.json():Promise.reject()).then((data:{status?:string})=>{if(controller.signal.aborted)return;const status=data.status==='blocked'?'blocked':data.status==='no-block-header'?'no-block-header':'unknown';setFramePolicy(status);if(status==='blocked')setMode('gallery')}).catch(()=>{if(!controller.signal.aborted)setFramePolicy('unknown')})
  return()=>controller.abort()
 },[project.slug])
 const url=new URL(project.url)
 const presetWidth=devices.find(d=>d.id===device)!.width
 // Native-sized iframe on phones: avoid a transformed touch/scroll surface in Safari.
 const width=smallScreen&&device==='mobile'&&size.width?Math.min(presetWidth,size.width):presetWidth
 const scale=size.width?Math.min(1,size.width/width):1
 useEffect(()=>{
  const media=window.matchMedia('(max-width: 768px)')
  const sync=()=>{setSmallScreen(media.matches);if(media.matches)setDevice('mobile')}
  sync();media.addEventListener('change',sync)
  return()=>media.removeEventListener('change',sync)
 },[])
 useEffect(()=>{
  const el=viewport.current
  if(!el)return
  const measure=()=>{const width=el.clientWidth,height=el.clientHeight;if(width>0&&height>0)setSize(prev=>prev.width===width&&prev.height===height?prev:{width,height})}
  const ro=new ResizeObserver(measure);ro.observe(el);measure()
  return()=>ro.disconnect()
 },[])
 useEffect(()=>{
  if(!loading)return
  const timer=window.setTimeout(()=>setTimedOut(true),4500)
  return()=>window.clearTimeout(timer)
 },[revision,loading])
 useEffect(()=>{
  if(!expanded)return
  const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();setExpanded(false)}}
  document.addEventListener('keydown',onKey,true)
  return()=>document.removeEventListener('keydown',onKey,true)
 },[expanded])
 // Cylindrical screen-space projection: each horizontal image slice bends
 // according to its actual position in the viewport, not the image's center.
 // Native scrolling remains the source of truth (including Safari).
 useEffect(()=>{
  const scroller=staticScroll.current
  if(mode!=='gallery'||!scroller)return
  const media=window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width:769px)')
  const frames=Array.from(scroller.querySelectorAll<HTMLElement>('.ref-gallery-frame'))
  let raf=0
  const reset=()=>frames.forEach(frame=>{delete frame.dataset.warpReady})
  const draw=()=>{
   raf=0
   if(!media.matches){reset();return}
   const bounds=scroller.getBoundingClientRect(),height=Math.max(1,scroller.clientHeight)
   const center=bounds.top+height/2
   const dpr=Math.min(window.devicePixelRatio||1,1.5)
   for(const frame of frames){
    const image=frame.querySelector('img'),canvas=frame.querySelector('canvas')
    if(!image||!canvas||!image.complete||!image.naturalWidth)continue
    const rect=frame.getBoundingClientRect()
    if(rect.bottom<bounds.top-40||rect.top>bounds.bottom+40)continue
    const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr)
    if(w<2||h<2)continue
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    const ctx=canvas.getContext('2d');if(!ctx)continue
    ctx.clearRect(0,0,w,h)
    ctx.imageSmoothingEnabled=true
    ctx.imageSmoothingQuality='high'
    const strip=Math.max(2,Math.round(3*dpr))
    // Each row is widest at the viewport equator and smoothly contracts
    // toward its upper/lower poles. All neighboring rows remain connected.
    for(let y=0;y<h;y+=strip){
     const rows=Math.min(strip,h-y)
     const relative=(rect.top+(y+rows*.5)/dpr-center)/(height*.52)
     const t=Math.min(1.25,Math.abs(relative))
     const widthScale=1-.112*Math.min(1,t*t)
     const dw=w*widthScale,dx=(w-dw)*.5
     const sy=y/h*image.naturalHeight,sh=rows/h*image.naturalHeight
     ctx.drawImage(image,0,sy,image.naturalWidth,sh,dx,y,dw,rows)
    }
    frame.dataset.warpReady='true'
   }
  }
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(draw)}
  const observer=new ResizeObserver(schedule);observer.observe(scroller)
  frames.forEach(frame=>{observer.observe(frame);frame.querySelector('img')?.addEventListener('load',schedule)})
  scroller.addEventListener('scroll',schedule,{passive:true});media.addEventListener('change',schedule);schedule()
  return()=>{cancelAnimationFrame(raf);observer.disconnect();scroller.removeEventListener('scroll',schedule);media.removeEventListener('change',schedule);frames.forEach(frame=>frame.querySelector('img')?.removeEventListener('load',schedule));reset()}
 },[mode,project.slug])
 const reload=()=>{setLoading(true);setTimedOut(false);setRevision(v=>v+1)}
 const showLive=()=>setMode('live')
 const showGallery=()=>{setMode('gallery');if(staticScroll.current)staticScroll.current.scrollTop=0}
 const valid=url.protocol==='https:'
 return <div ref={scrollRef} className="ref-project-gallery pts-browser-gallery" data-lenis-prevent data-lenis-prevent-wheel data-lenis-prevent-touch aria-label={'Перегляд сайту '+project.name}>
  <div ref={shell} className={'pts-browser'+(expanded?' pts-browser-expanded':'')}>
   <div className="pts-browser-toolbar">
    {poster&&<div className="pts-browser-glass-art" aria-hidden="true" style={{backgroundImage:"url("+JSON.stringify(poster)+")"}}/>}
    <div className="pts-browser-top">
     <div className="pts-browser-dots" aria-hidden="true"><i/><i/><i/></div>
     <button type="button" className="pts-browser-icon" onClick={reload} disabled={mode!=='live'} title="Перезавантажити сайт" aria-label="Перезавантажити сайт"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button>
     <div className="pts-browser-address" title={url.href}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="6" y="10" width="12" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>{url.hostname}</span></div>
     <button type="button" className="pts-browser-icon" aria-label={expanded?'Згорнути перегляд':'Розгорнути перегляд'} title={expanded?'Згорнути':'Розгорнути'} aria-pressed={expanded} onClick={()=>setExpanded(v=>!v)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{expanded?<path d="M9 3v6H3m12-6v6h6M3 15h6v6m12-6h-6v6"/>:<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>}</svg></button>
     <a className="pts-browser-icon" href={project.url} target="_blank" rel="noopener noreferrer" title="Відкрити оригінал" aria-label="Відкрити оригінальний сайт у новій вкладці"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 5h6v6m0-6-9 9m7-1v6H5V7h6"/></svg></a>
    </div>
    <div className="pts-browser-controls">
     <div className="pts-browser-switch" role="group" aria-label="Режим перегляду">
      <button type="button" aria-pressed={mode==='live'} onClick={showLive} disabled={!valid||framePolicy==='blocked'}>LIVE</button>
      <button type="button" aria-pressed={mode==='gallery'} onClick={showGallery}>ФОТО</button>
     </div>
     <div className="pts-browser-devices" role="group" aria-label="Розмір екрана">
      {devices.map(d=><button key={d.id} type="button" title={d.label+' · '+d.width+' px'} aria-label={d.label+' '+d.width+' px'} aria-pressed={device===d.id} disabled={mode!=='live'} onClick={()=>setDevice(d.id)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.id==='desktop'?<><rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M12 17v4m-5 0h10"/></>:d.id==='tablet'?<><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/></>:<><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M11 18h2"/></>}</svg></button>)}
      <span>{mode==='live'?width+' PX':''}</span>
     </div>
    </div>
   </div>
   {valid&&framePolicy!=='blocked'&&<div className="pts-browser-live" hidden={mode!=='live'}>
    <div ref={viewport} className="pts-browser-viewport">
     <div className="pts-browser-screen" style={{width:size.width?width*scale:'100%',height:'100%'}}>
      <iframe key={revision} title={'Інтерактивний перегляд '+project.name} src={url.href} loading="eager" sandbox="allow-scripts allow-same-origin" referrerPolicy="strict-origin-when-cross-origin" tabIndex={loading||mode!=='live'?-1:0} style={{width,height:Math.ceil((size.height||640)/scale),transform:scale===1?'none':'scale('+scale+')',opacity:loading?0:1,pointerEvents:loading?'none':'auto'}} onLoad={()=>{setLoading(false);setTimedOut(false);window.dispatchEvent(new Event('pts:preview-ready'))}} onError={()=>{setLoading(false);setTimedOut(true);setMode('gallery')}}/>
     </div>
     {loading&&<div className="pts-browser-loading">
      {poster?<img className="pts-browser-poster" src={poster} alt={'Збережене прев’ю '+project.name} decoding="async" loading="eager" fetchPriority="high"/>:<div className="pts-browser-empty"><strong>{project.name}</strong><span>PTS / WEBSITE PREVIEW</span></div>}
      <div className="pts-browser-connect" aria-hidden="true"><div className="pts-browser-connect-mark"><img src="/brand/mark-black.svg" alt=""/></div><span>ESTABLISHING CONNECTION</span><div className="pts-browser-connect-track"><i/></div></div>
      <div className="pts-browser-load-chip" role="status"><span className="pts-browser-spinner" aria-hidden="true"/><span>{timedOut?'Сайт ще завантажується':'Підключаємо живий сайт'}</span></div>
      {timedOut&&<button type="button" className="pts-browser-load-fallback" onClick={showGallery}>Дивитися фото <ArrowIcon/></button>}
     </div>}
    </div>
    <div className="pts-browser-footer"><span><i className={loading?'is-loading':''}/>{loading?'ПІДКЛЮЧЕННЯ':'IFRAME PREVIEW'}</span><span>Демонстрація · не вводьте персональні дані.</span><button type="button" onClick={showGallery}>Не відображається? <ArrowIcon/></button><a href={project.url} target="_blank" rel="noopener noreferrer">Відкрити сайт <ArrowIcon/></a></div>
   </div>}{(mode==='gallery'||!valid)&&<div ref={staticScroll} className="pts-browser-static"><div className="ref-gallery-content">{framePolicy==='blocked'&&<p role="status" className="ref-portfolio-gallery-note">Сайт забороняє вбудований перегляд. Доступні збережені скриншоти та оригінальний сайт.</p>}
    {images.length?images.map((src,i)=><figure key={src} className="ref-gallery-frame"><img src={src} alt={project.name+' — '+(i===0?'головна сторінка':'секція '+(i+1))} width={1600} height={1000} decoding="async" loading={i<2?'eager':'lazy'}/><canvas className="pts-gallery-warp" aria-hidden="true"/></figure>):<div className="ref-portfolio-gallery-note">Прев’ю проєкту тимчасово недоступне.</div>}
    <a className="ref-gallery-visit" href={project.url} target="_blank" rel="noopener noreferrer">ВІДКРИТИ ВЕБСАЙТ <ArrowIcon/></a>
   </div></div>}
  </div>
  <style jsx global>{`
   .ref-project-gallery.pts-browser-gallery{display:flex;flex-direction:column;overflow:hidden;scrollbar-gutter:auto;touch-action:auto}
   .pts-browser{flex:1;min-height:0;min-width:0;display:flex;flex-direction:column;border:1px solid #dededc;border-radius:9px;overflow:hidden;background:#f4f4f2;color:#111}
   .pts-browser-expanded{position:fixed;inset:0;z-index:20;border-radius:0;border:0}
   .pts-browser-toolbar{flex:none;background:#fff;border-bottom:1px solid #dededc;padding:9px 12px 7px}
   .pts-browser-top,.pts-browser-controls{display:flex;align-items:center;gap:8px;min-width:0}
   .pts-browser-controls{margin-top:7px;justify-content:space-between}
   .pts-browser-dots{display:flex;gap:4px;padding:0 3px;flex:none}
   .pts-browser-dots i{width:7px;height:7px;border-radius:50%;background:#d0d0cc}
   .pts-browser-dots i:first-child{background:#c80003}
   .pts-browser-address{display:flex;align-items:center;justify-content:center;gap:6px;background:#f2f2f0;border:1px solid #e8e8e5;border-radius:5px;padding:7px 8px;min-width:0;flex:1;font:500 11px/1.25 Inter,Arial,sans-serif}
   .pts-browser-address span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
   .pts-browser-address svg{width:13px;height:13px;flex:none}
   .pts-browser-icon,.pts-browser-devices button{display:grid;place-items:center;width:30px;height:30px;background:transparent;border:0;border-radius:4px;color:#111;cursor:pointer;flex:none;padding:0}
   .pts-browser-icon svg,.pts-browser-devices svg{width:17px;height:17px;display:block}
   .pts-browser button:focus-visible,.pts-browser a:focus-visible{outline:2px solid #c80003;outline-offset:2px}
   .pts-browser button:disabled{opacity:.35;cursor:default}
   .pts-browser-icon:hover,.pts-browser-devices button:hover{background:#eee}
   .pts-browser-switch,.pts-browser-devices{display:flex;align-items:center;gap:3px}
   .pts-browser-switch button{font:700 10px/1 Inter,Arial,sans-serif;letter-spacing:.06em;border:0;background:transparent;padding:8px 11px;border-radius:4px;cursor:pointer;color:#666}
   .pts-browser-switch button[aria-pressed=true],.pts-browser-devices button[aria-pressed=true]{background:#111;color:white}
   .pts-browser-devices>span{font:500 9px/1 Inter,Arial,sans-serif;color:#777;white-space:nowrap;padding-left:5px}
   .pts-browser-live{flex:1;min-height:0;display:flex;flex-direction:column}
   .pts-browser-viewport{position:relative;flex:1;min-height:0;display:flex;justify-content:center;overflow:hidden;background:#e9e9e6}
   .pts-browser-screen{position:relative;flex:none;overflow:hidden;background:white;box-shadow:0 0 24px #0001}
   .pts-browser-screen iframe{display:block;border:0;transform-origin:top left;background:white}
   .pts-browser-loading{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;background:#f4f4f2cc;font-size:12px;pointer-events:none}
   .pts-browser-loading button{pointer-events:auto;text-decoration:underline;cursor:pointer}
   .pts-browser-footer{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:6px;padding:9px 12px;background:#fff;border-top:1px solid #dededc;font-size:10px;color:#666;flex:none}
   .pts-browser-footer>span:first-child{display:flex;align-items:center;gap:5px;color:#111;font-weight:700;letter-spacing:.05em}
   .pts-browser-footer i{width:6px;height:6px;background:#c80003;border-radius:50%}
   .pts-browser-footer button{border:0;background:none;color:#111;text-decoration:underline;cursor:pointer;padding:0;font-size:10px}
   .pts-browser-static{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:10px;touch-action:pan-y pinch-zoom;-webkit-overflow-scrolling:touch}
   .pts-browser-live[hidden]{display:none!important}
   .pts-browser{border:1px solid #fff8;border-radius:19px;background:#e8e8e6;box-shadow:0 16px 42px #14141416,0 0 0 1px #18181812;position:relative}
   .pts-browser.pts-browser-expanded{position:fixed;inset:0;z-index:20;border-radius:0;border:0}
   .pts-browser-toolbar{position:relative;isolation:isolate;overflow:hidden;padding:12px 14px 10px;background:linear-gradient(145deg,#fffffff5,#eeeeeddf);border-bottom:1px solid #c5c5c560;box-shadow:inset 0 1px 0 #fff,0 3px 10px #1111;z-index:1}
   .pts-browser-glass-art{position:absolute;inset:-30px;z-index:-2;background-position:center 18%;background-size:cover;filter:blur(18px) saturate(.8);opacity:.25;pointer-events:none}
   .pts-browser-toolbar:before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(165deg,#ffffffb8,#ffffff65 48%,#f1f1f1af 78%,#ffffffb5);box-shadow:inset 0 1px 0 #fff,inset 1px 0 0 #ffffffb0}
   .pts-browser-address{background:linear-gradient(160deg,#ffffffbf,#ffffff65);border:1px solid #ffffffcf;box-shadow:inset 0 1px 1px #fff,0 2px 7px #1111;border-radius:999px;min-height:34px}
   .pts-browser-icon,.pts-browser-devices button{border-radius:50%;width:34px;height:34px;transition:background .18s,box-shadow .18s}
   .pts-browser-icon:hover,.pts-browser-devices button:hover{background:#ffffff9c;box-shadow:inset 0 1px 0 #fff}
   .pts-browser-switch,.pts-browser-devices{padding:3px;border:1px solid #fff9;border-radius:999px;background:#ffffff69;box-shadow:inset 0 1px 1px #ffffffd9,0 2px 5px #1111}
   .pts-browser-switch button{border-radius:999px;padding:9px 15px}
   .pts-browser-switch button[aria-pressed=true],.pts-browser-devices button[aria-pressed=true]{color:#fff;background:linear-gradient(155deg,#343434,#111);box-shadow:inset 0 1px 1px #ffffff46,0 2px 5px #0003}
   .pts-browser-devices>span{padding:0 7px 0 4px}
   .pts-browser-viewport{background:linear-gradient(150deg,#e8e8e6,#d9d9d7)}
   .pts-browser-screen iframe{transition:opacity .24s ease}
   .pts-browser-loading{background:#e6e6e4;display:block;overflow:hidden;pointer-events:none}
   .pts-browser-loading .pts-browser-poster{width:100%;height:100%;object-fit:contain;object-position:top center;aspect-ratio:auto;border-radius:0;display:block}
   .pts-browser-empty{height:100%;display:grid;place-content:center;text-align:center;gap:9px;background:radial-gradient(ellipse at 65% 20%,#f8f8f8,#d5d5d1);padding:20px}
   .pts-browser-empty strong{font-size:clamp(18px,3vw,36px);letter-spacing:-.05em}
   .pts-browser-empty span{font-size:10px;letter-spacing:.13em;color:#666}
   .pts-browser-connect{position:absolute;left:50%;top:50%;translate:-50% -50%;display:grid;justify-items:center;gap:11px;padding:22px 30px;background:#f7f4efef;border:1px solid #fff;border-radius:14px;box-shadow:0 12px 45px #0002;backdrop-filter:blur(14px);width:min(260px,80%)}
   .pts-browser-connect-mark{width:82px;display:flex;align-items:flex-end;gap:3px}.pts-browser-connect-mark img{width:75px;height:auto;filter:brightness(0)}.pts-browser-connect-mark b{width:5px;height:5px;background:#c80003;border-radius:1px;flex:none}.pts-browser-connect>span{font-size:9px;font-weight:750;letter-spacing:.12em;color:#444}.pts-browser-connect-track{height:2px;width:100%;background:#ded9d4;overflow:hidden}.pts-browser-connect-track i{display:block;width:35%;height:100%;background:#c80003;animation:pts-browser-progress 1.25s ease-in-out infinite}.pts-browser-loading .pts-browser-poster{filter:blur(3px);opacity:.72}
   .pts-browser-load-bar{height:2px;position:absolute;top:0;left:0;right:0;overflow:hidden;background:#ffffff85}
   .pts-browser-load-bar i{display:block;width:32%;height:100%;background:#c80003;animation:pts-browser-progress 1.5s ease-in-out infinite}
   @keyframes pts-browser-progress{from{transform:translateX(-110%)}to{transform:translateX(410%)}}
   .pts-browser-load-chip,.pts-browser-load-fallback{position:absolute;bottom:14px;border:1px solid #fff9;background:#fffffff0;box-shadow:0 4px 15px #1112,inset 0 1px 0 white;border-radius:999px;padding:9px 12px;color:#111;font-size:11px;font-weight:600}
   .pts-browser-load-chip{left:14px;display:flex;align-items:center;gap:7px}
   .pts-browser-load-fallback{right:14px;pointer-events:auto;text-decoration:none!important}
   .pts-browser-spinner{width:12px;height:12px;border:1.5px solid #1113;border-top-color:#c80003;border-radius:50%;animation:pts-browser-spin .8s linear infinite;flex:none}
   @keyframes pts-browser-spin{to{transform:rotate(360deg)}}
   .pts-browser-footer{background:linear-gradient(180deg,#fbfbfaf2,#efefed);padding:9px 14px}
   .pts-browser-footer i.is-loading{background:#a1a1a1}
   @supports(backdrop-filter:blur(10px)){.pts-browser-load-chip,.pts-browser-load-fallback{background:#ffffffc9;backdrop-filter:blur(12px) saturate(1.4);-webkit-backdrop-filter:blur(12px) saturate(1.4)}}
   @media(max-width:768px){.pts-browser-glass-art{filter:none;opacity:.12}.pts-browser{border-radius:13px}.pts-browser-expanded{border-radius:0}.pts-browser-load-chip,.pts-browser-load-fallback{bottom:8px;font-size:10px;padding:8px}.pts-browser-load-chip{left:8px}.pts-browser-load-fallback{right:8px}.pts-browser-icon,.pts-browser-devices button{width:34px;height:34px}.pts-browser-toolbar:before{background:linear-gradient(160deg,#ffffffe0,#ffffff88)}}
   @media(max-width:360px){.pts-browser-load-chip{max-width:52%;font-size:9px}.pts-browser-load-fallback{font-size:9px}}
   @media(prefers-reduced-motion:reduce){.pts-browser-load-bar i,.pts-browser-spinner{animation:none!important}.pts-browser-screen iframe{transition:none!important}}
   @media(max-width:768px){.ref-project-gallery.pts-browser-gallery{padding:8px 10px max(10px,env(safe-area-inset-bottom));flex:1 1 0%;min-height:0;isolation:auto}.pts-browser-viewport,.pts-browser-screen,.pts-browser-screen iframe{touch-action:auto}.pts-browser-toolbar{padding:6px}.pts-browser-top{gap:4px}.pts-browser-dots{display:none}.pts-browser-controls{margin-top:4px}.pts-browser-footer{padding:6px;font-size:9px}.pts-browser-footer button{font-size:9px}.pts-browser-devices>span{display:none}.pts-browser-switch button{padding:7px 8px}}
  `}</style>
 </div>
}
