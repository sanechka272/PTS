// Publish only reviewed figures. Missing fields intentionally render no section.
import type {CaseImage} from './case-editorial'
export type CaseMetric={value:string;label:string;detail?:string}
export type CampaignRow={name:string;geo:string;leads:number;spend?:number;cpl?:number;currency:'USD'|'EUR';period?:string}
export type MonthlyRow={month:string;geo:string;leads:number;spend:number;currency:'USD'|'EUR'}
export type Workstream={label:string;title:string;text:string;points:string[];image?:CaseImage}
export type CaseContent={headline?:string;client?:string;location?:string;period?:string;directions?:string[];goals?:string[];strategy?:string;work?:Workstream[];history?:{date:string;text:string}[];metrics?:CaseMetric[];campaigns?:CampaignRow[];monthly?:MonthlyRow[];analyticsPeriod?:string;analyticsNote?:string;media?:CaseImage[];video?:string}
export const caseContent:Record<string,CaseContent>={
 'the-camp':{
  headline:'Від конкуренції за рекламний бюджет до стратегічного digital-партнерства.',
  client:'Міжнародний дитячий табір в Андалусії, Іспанія. Сезонні програми, спортивні та творчі активності, екскурсії, проживання, харчування, медичний супровід і трансфери.',
  location:'Іспанія, Андалусія',period:'08.2025 — дотепер',
  directions:['Performance Marketing','Meta Ads','Веброзробка','SEO'],
  goals:['Знизити CPL без втрати якості звернень','Підвищити частку кваліфікованих заявок','Масштабувати ефективні кампанії в Україні та ЄС','Розвинути сайт та органічну видимість'],
  strategy:'Поєднали performance-маркетинг, креативи, веброзробку та SEO. Розділили кампанії за географією та сезонними пропозиціями, тестували рекламні воронки й оцінювали якість заявок у взаємодії з продажами.',
  work:[
   {label:'Meta Ads',title:'Системне залучення клієнтів',text:'Кампанії на вебсайт, квізи, лідформи та Direct. Окремі пропозиції для родин в Україні та ЄС.',points:['Географічна сегментація','Тестування воронок','Оптимізація за CPL та якістю звернень','Перерозподіл бюджету за результатами']},
   {label:'Креативи',title:'Візуальна комунікація',text:'Розробка та тестування рекламних посилів для сезонних програм, раннього бронювання та Black Friday.',points:['Креативні гіпотези','Сезонні пропозиції','Зворотний зв’язок від продажів']},
   {label:'Веброзробка',title:'Новий сайт як частина воронки',text:'Єдиний цифровий простір для знайомства із табором, програмами та умовами відпочинку.',points:['Сторінки сезонів і програм','Форми звернення','Інтерактивні галереї','Адаптивна верстка'],image:{src:'/portfolio/gallery/the-camp-hero.jpg',alt:'Головна сторінка THE CAMP',screen:true}},
   {label:'SEO',title:'Органічна присутність',text:'Системна робота зі структурою сайту та індексацією сторінок після запуску.',points:['Структура посадкових сторінок','Індексація','Моніторинг пошукової видимості']},
   {label:'Аналітика',title:'Від показників до рішень',text:'Оцінка рекламних зв’язок за вартістю та якістю звернень, коригування стратегії на основі даних.',points:['Порівняння воронок','Аналіз CPL та MQL','Зворотний зв’язок продажів']}
  ],
  metrics:[{value:'10 417',label:'Заявок у 11 кампаніях'},{value:'$3.78',label:'Найнижчий CPL у вибірці'},{value:'11',label:'Кампаній для порівняння'}],
  campaigns:[
  {
    "name": "ЄС / Spain",
    "geo": "ЄС",
    "leads": 572,
    "cpl": 3.78,
    "currency": "USD"
  },
  {
    "name": "ЄС / Marbella Quiz",
    "geo": "ЄС",
    "leads": 1148,
    "cpl": 6.14,
    "currency": "USD"
  },
  {
    "name": "Україна / Spain",
    "geo": "Україна",
    "leads": 788,
    "cpl": 6.47,
    "currency": "USD"
  },
  {
    "name": "Україна / Marbella Quiz",
    "geo": "Україна",
    "leads": 578,
    "cpl": 6.7,
    "currency": "USD"
  },
  {
    "name": "Україна + ЄС / Web",
    "geo": "Україна + ЄС",
    "leads": 1007,
    "cpl": 6.87,
    "currency": "USD"
  },
  {
    "name": "Simple Lead Form",
    "geo": "Не зазначено",
    "leads": 485,
    "cpl": 7.34,
    "currency": "USD"
  },
  {
    "name": "ЄС / Австрія",
    "geo": "ЄС",
    "leads": 524,
    "cpl": 9.02,
    "currency": "USD"
  },
  {
    "name": "Україна / сегментація міст",
    "geo": "Україна",
    "leads": 545,
    "cpl": 9.57,
    "currency": "USD"
  },
  {
    "name": "Black Friday",
    "geo": "Не зазначено",
    "leads": 582,
    "cpl": 9.68,
    "currency": "USD"
  },
  {
    "name": "Літній сезон 2026",
    "geo": "Не зазначено",
    "leads": 1667,
    "cpl": 11.09,
    "currency": "USD"
  },
  {
    "name": "CBO BEST",
    "geo": "Не зазначено",
    "leads": 2521,
    "cpl": 15.02,
    "currency": "USD"
  }
],
  analyticsPeriod:'Вибірка рекламних кампаній станом на 12.12.2026',
  analyticsNote:'Показники окремих кампаній Meta Ads, не загальний результат за весь період. Діалоги Direct не включені. Географія невказаних кампаній не визначена; помісячної статистики немає.',
  history:[{date:'08.2025',text:'Початок співпраці'},{date:'09–10.2025',text:'Тестування та оптимізація воронок'},{date:'2026',text:'Розширення рекламного партнерства'},{date:'08.2026',text:'Новий сайт та початок SEO'},{date:'12.2026',text:'Активна співпраця'}]
 }
}
