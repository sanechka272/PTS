'use client'
import {useMemo,useState,useEffect,useRef} from 'react'
import type {CampaignRow,MonthlyRow} from '@/lib/case-content'
type Mode='trend'|'cpl'|'leads'|'geo'
const fmt=(n:number)=>n.toLocaleString('uk-UA',{maximumFractionDigits:2})
const money=(n:number,c:string)=>(c==='EUR'?'€':'$')+fmt(n)
type Datum={label:string;leads:number;spend?:number;cpl?:number}
const cplOf=(r:Datum):number|undefined=>r.cpl??(r.leads>0&&r.spend!==undefined?r.spend/r.leads:undefined)
const spendLabel=(r:Datum,c:string)=>r.spend===undefined?'—':money(r.spend,c)
const cplLabel=(r:Datum,c:string)=>cplOf(r)===undefined?'—':money(cplOf(r)!,c)
function aggregate<T>(rows:T[],key:(r:T)=>string,get:(r:T)=>{leads:number;spend?:number}):Datum[]{const m=new Map<string,Datum>();for(const r of rows){const label=key(r),v=get(r),d=m.get(label)||{label,leads:0,spend:0};d.leads+=v.leads;d.spend=d.spend===undefined||v.spend===undefined?undefined:d.spend+v.spend;m.set(label,d)}return [...m.values()]}
export default function CaseDashboard({campaigns=[],monthly=[],period,note}:{campaigns?:CampaignRow[];monthly?:MonthlyRow[];period?:string;note?:string}){
 const currencies=Array.from(new Set([...campaigns,...monthly].map(r=>r.currency)))
 const [currency,setCurrency]=useState(currencies[0]||'USD'),[geo,setGeo]=useState('all'),[mode,setMode]=useState<Mode>(monthly.length?'trend':'cpl'),[group,setGroup]=useState<'month'|'quarter'>('month'),[active,setActive]=useState(0),[full,setFull]=useState(false)
 const root=useRef<HTMLDivElement>(null),fullscreen=useRef<HTMLDialogElement>(null)
 const geos=Array.from(new Set([...campaigns,...monthly].filter(r=>r.currency===currency).map(r=>r.geo)))
 const c=campaigns.filter(r=>r.currency===currency&&(geo==='all'||r.geo===geo))
 const m=monthly.filter(r=>r.currency===currency&&(geo==='all'||r.geo===geo))
 const hasTrend=monthly.some(r=>r.currency===currency),hasCampaign=campaigns.some(r=>r.currency===currency)
 const available:Mode[]=[...(hasTrend?['trend' as const]:[]),...(hasCampaign?['cpl' as const,'leads' as const]:[]),'geo']
 const view=available.includes(mode)?mode:available[0]
 const rows=useMemo(()=>{
  if(view==='trend')return aggregate(m,r=>group==='month'?r.month:r.month.slice(0,4)+' Q'+Math.ceil(Number(r.month.slice(5,7))/3),r=>r).sort((a,b)=>a.label.localeCompare(b.label))
  if(view==='geo')return aggregate((hasCampaign?c:m) as (CampaignRow|MonthlyRow)[],r=>r.geo,r=>r).sort((a,b)=>b.leads-a.leads)
  return c.map(r=>({label:r.name,leads:r.leads,spend:r.spend,cpl:r.cpl})).sort((a,b)=>view==='cpl'?(cplOf(a)??Infinity)-(cplOf(b)??Infinity):b.leads-a.leads)
 },[view,group,geo,currency,campaigns,monthly,hasCampaign])
 const selected=rows[Math.min(active,Math.max(0,rows.length-1))]
 const maxL=Math.max(1,...rows.map(r=>r.leads)),maxC=Math.max(1,...rows.map(r=>cplOf(r)??0))
 const hasSpend=rows.some(r=>r.spend!==undefined)
 const total=rows.reduce((s,r)=>s+r.leads,0)
 const label:Record<Mode,string>={trend:'Динаміка результатів',cpl:'CPL за кампаніями',leads:'Кількість заявок',geo:'Розподіл за географією'}
 const [table,setTable]=useState(false)
 useEffect(()=>{if(!full)return;fullscreen.current?.showModal();const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setFull(false)};window.addEventListener('keydown',close);const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',close);document.body.style.overflow=old}},[full])
 function exportCSV(){const csv=[['Назва','Заявки','Витрати '+currency,'CPL '+currency],...rows.map(r=>[r.label,r.leads,r.spend??'',cplOf(r)?.toFixed(2)??''])].map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n');const u=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='pts-case-analytics.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 if(!currencies.length)return null
 const body=<div ref={root} className="cx-dashboard" data-lenis-prevent={full?'true':undefined}>
 <div className="cx-dash-side"><p className="cx-tag">АНАЛІТИКА / DATA</p>{available.map(v=><button key={v} aria-pressed={view===v} onClick={()=>{setMode(v);setActive(0);setTable(false)}}><span>{v==='trend'?'⌁':v==='geo'?'◎':v==='cpl'?'≋':'▥'}</span>{label[v]}</button>)}<button onClick={exportCSV}>↓ Експортувати CSV</button><button onClick={()=>setFull(!full)}>{full?'× Закрити':'⤢ На весь екран'}</button></div>
 <div className="cx-dash-main"><div className="cx-dash-top"><div><h3>{label[view]}</h3>{period&&<p>{period}</p>}</div><div className="cx-filters"><select aria-label="Валюта" value={currency} onChange={e=>{setCurrency(e.target.value as 'USD'|'EUR');setGeo('all');setActive(0)}}>{currencies.map(x=><option key={x}>{x}</option>)}</select><select aria-label="Географія" value={geo} onChange={e=>{setGeo(e.target.value);setActive(0)}}><option value="all">Усі географії</option>{geos.map(g=><option key={g}>{g}</option>)}</select>{view==='trend'&&<select aria-label="Групування" value={group} onChange={e=>{setGroup(e.target.value as 'month'|'quarter');setActive(0)}}><option value="month">Місяці</option><option value="quarter">Квартали</option></select>}</div></div>
 {selected&&<div className="cx-chart-selection" aria-live="polite"><div><small>ВИБРАНО</small><b>{selected.label}</b></div><div><small>ЗАЯВКИ</small><b>{fmt(selected.leads)}</b></div><div><small>CPL</small><b>{cplLabel(selected,currency)}</b></div>{hasSpend&&<div><small>ВИТРАТИ</small><b>{spendLabel(selected,currency)}</b></div>}</div>}
 {!rows.length?<p className="cx-no-data">За вибраними фільтрами немає даних.</p>:view==='trend'?<div className="cx-trend-scroll" data-lenis-prevent><div className="cx-trend" style={{minWidth:Math.max(540,rows.length*52)}}><div className="cx-axis">{[1,.75,.5,.25,0].map(x=><span key={x}>{fmt(maxL*x)}</span>)}</div><div className="cx-trend-plot"><div className="cx-gridlines"/><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><polyline points={rows.map((r,i)=>((i+.5)/rows.length*1000)+','+(300-(cplOf(r)??0)/maxC*300)).join(' ')} fill="none" stroke="#ff3430" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg><div className="cx-trend-bars" key={group+geo+currency}>{rows.map((r,i)=><button key={r.label} aria-pressed={selected===r} aria-label={r.label+': '+r.leads+' заявок'} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}><span style={{height:r.leads/maxL*100+'%'}}/><i style={{bottom:(cplOf(r)??0)/maxC*100+'%'}}/><small>{r.label}</small></button>)}</div></div><div className="cx-axis">{[1,.75,.5,.25,0].map(x=><span key={x}>{money(maxC*x,currency)}</span>)}</div></div><p className="cx-chart-legend">■ Заявки (ліва вісь)　<span>━ CPL (права вісь)</span></p></div>:<div className="cx-bars" key={view+geo+currency}>{rows.map((r,i)=>{const v=view==='cpl'?(cplOf(r)??0):r.leads;return <button key={i+r.label} aria-pressed={selected===r} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}><span>{r.label}</span><div><i style={{width:(v/(view==='cpl'?maxC:maxL)*100)+'%'}}/></div><b>{view==='cpl'?(cplLabel(r,currency)):fmt(v)}{view==='geo'&&total>0?' · '+fmt(v/total*100)+'%':''}</b></button>})}</div>}
 <button className="cx-table-toggle" aria-expanded={table} onClick={()=>setTable(!table)}>{table?'Приховати таблицю':'Переглянути точні значення'} {table?'−':'+'}</button>{table&&<div className="cx-table-wrap"><table><thead><tr><th>Назва</th><th>Заявки</th>{hasSpend&&<th>Витрати</th>}<th>CPL</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i+r.label}><td>{r.label}</td><td>{fmt(r.leads)}</td>{hasSpend&&<td>{spendLabel(r,currency)}</td>}<td>{cplLabel(r,currency)}</td></tr>)}</tbody></table></div>}{note&&<p className="cx-note">{note}</p>}</div></div>
 return full?<dialog ref={fullscreen} className="cx-dashboard-dialog" onCancel={()=>setFull(false)} aria-label="Повноекранна аналітика">{body}</dialog>:body
}
