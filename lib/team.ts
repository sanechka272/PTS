// Publish verified names and roles only. Decorative artwork is not a staff portrait.
export type TeamCategory='client'|'marketing'|'development'|'analytics'|'design'
export type TeamEntry={id:string;category:TeamCategory;name:string;role:string;description:string;skills:string[];photo?:string;art:string;href:string;kind:'member'|'direction';initials?:string}
export const teamCategories:{id:TeamCategory;label:string}[]=[
 {id:'client',label:'Стратегія та клієнти'},
 {id:'marketing',label:'Маркетинг'},
 {id:'development',label:'Розробка'},
 {id:'design',label:'Дизайн'},
 {id:'analytics',label:'Аналітика'},
]
export const teamEntries:TeamEntry[]=[
 {id:'oleksandr-herman',category:'client',name:'Олександр Герман',role:'Клієнтський менеджер',description:'Комунікація з клієнтами та координація завдань проєкту.',skills:['Комунікація','Координація'],art:'/team/sculpture-1.webp',href:'/about#contact',kind:'member'},
 {id:'performance',category:'marketing',name:'Performance-маркетинг',role:'Напрям роботи',description:'Рекламна стратегія, тестування та оптимізація кампаній.',skills:['Meta Ads','Google Ads'],art:'/team/sculpture-2.webp',href:'/services#performance',kind:'direction'},
 {id:'development',category:'development',name:'Веброзробка',role:'Напрям роботи',description:'Сайти, квізи, інтеграції та технічна реалізація.',skills:['Сайти','Інтеграції'],art:'/team/sculpture-3.webp',href:'/services#web',kind:'direction'},
 {id:'creative',category:'design',name:'Креатив та дизайн',role:'Напрям роботи',description:'Рекламні матеріали, концепції та інтерфейси.',skills:['Дизайн','Креатив'],art:'/team/sculpture-4.webp',href:'/about#contact',kind:'direction'},
 {id:'analytics',category:'analytics',name:'Аналітика',role:'Напрям роботи',description:'Вимірювання конверсій та перевірка гіпотез.',skills:['Конверсії','Аналітика'],art:'/team/sculpture-5.webp',href:'/services#analytics',kind:'direction'},
 {id:'strategy',category:'client',name:'Стратегія та консалтинг',role:'Напрям роботи',description:'Digital-аудит, аналіз ринку та стратегічний супровід.',skills:['Стратегія','Аудит'],art:'/team/sculpture-6.webp',href:'/services#strategy',kind:'direction'},
]
