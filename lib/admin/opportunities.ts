import type {SearchSnapshot,SearchRow} from './types'
export type Opportunity={id:string;category:string;query:string;url:string;row:SearchRow;reason:string;recommendation:string;priority:'P1'|'P2'|'P3'}
export const categories=['Усі','Quick wins','Low CTR','Content decay','Emerging','Ranking growth','Cannibalization'] as const
export function intent(q:string){return /(?:ціна|вартіст|замов|купит|послуг|агенц|agency|price|pricing|hire|services|купить|заказать|стоимост|таргет|реклама|seo просування)/i.test(q)?'Комерційний':/(?:як |що таке|чому|how |what |guide|інструкц|как |что такое)/i.test(q)?'Інформаційний':'Не визначено'}
export function opportunities(s:SearchSnapshot,minImpressions=5){
 const old=new Map(s.previousQueries.map(x=>[x.keys[0],x]))
 const pair=new Map<string,SearchRow[]>()
 for(const r of s.pairs){const list=pair.get(r.keys[0])||[];list.push(r);pair.set(r.keys[0],list)}
 const results:Opportunity[]=[]
 for(const r of s.queries){
  if(r.impressions<minImpressions)continue
  const q=r.keys[0],p=old.get(q),matches=(pair.get(q)||[]).slice().sort((a,b)=>b.impressions-a.impressions),url=matches[0]?.keys[1]||''
  const add=(category:string,reason:string,recommendation:string,priority:Opportunity['priority'])=>results.push({id:category+':'+q,category,query:q,url,row:r,reason,recommendation,priority})
  if(r.position>=4&&r.position<=20)add('Quick wins','Середня позиція '+r.position.toFixed(1)+'; '+r.impressions+' показів.','Перевірити відповідність наміру пошуку, Title, H1, повноту контенту й внутрішні посилання.','P1')
  if(r.position<=10&&r.ctr<.03)add('Low CTR','CTR нижче 3% за середньої позиції до 10. Це евристика, не норматив Google.','Порівняти сніпет із SERP; протестувати релевантний Title та Description.','P2')
  if(p&&p.clicks>=3&&r.clicks<p.clicks*.75)add('Content decay','Кліки знизилися з '+p.clicks+' до '+r.clicks+' порівняно з попереднім періодом.','Перевірити попит, позиції, зміни конкурентів і актуальність сторінки; не переписувати автоматично.','P1')
  if(!p&&r.impressions>=minImpressions)add('Emerging','Запит є у поточній вибірці, але відсутній у попередній; це не доказ нового запиту.','Перевірити намір, SERP і релевантну посадкову сторінку.','P2')
  if(p&&p.position-r.position>=2)add('Ranking growth','Середня позиція покращилася з '+p.position.toFixed(1)+' до '+r.position.toFixed(1)+'.','Перевірити джерело зростання та підтримати релевантну сторінку перелінковкою.','P3')
  const strong=matches.filter(x=>x.impressions>=minImpressions&&x.impressions>=matches[0].impressions*.2)
  if(strong.length>=2)add('Cannibalization',strong.length+' URL отримують суттєві покази за одним запитом: '+strong.slice(0,4).map(x=>x.keys[1]).join(', '),'Перевірити різницю намірів і canonical. Не об’єднувати URL без підтвердження конфлікту.','P2')
 }
 // A disappeared query can be missing because Search Console returns a limited sample.
 const current=new Set(s.queries.map(x=>x.keys[0]))
 for(const p of s.previousQueries){if(p.clicks>=3&&p.impressions>=minImpressions&&!current.has(p.keys[0]))results.push({id:'missing:'+p.keys[0],category:'Content decay',query:p.keys[0],url:'',row:p,reason:'Запит мав '+p.clicks+' кліків у попередній вибірці, але відсутній у поточній. Поточне значення невідоме.',recommendation:'Перевірити запит безпосередньо в GSC; не трактувати відсутність як нуль.',priority:'P2'})}
 return results.sort((a,b)=>a.priority.localeCompare(b.priority)||b.row.impressions-a.row.impressions)
}
