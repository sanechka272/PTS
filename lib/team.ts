// Publish only verified names, roles and approved portraits.
export type TeamCategory='client'|'marketing'|'development'|'analytics'|'design'
export type TeamEntry={id:string;category:TeamCategory;name:string;role:string;description:string;skills:string[];photo?:string;kind:'member'|'direction';initials?:string}
export const teamCategories:{id:TeamCategory;label:string}[]=[
 {id:'client',label:'Клієнтський сервіс'},
 {id:'marketing',label:'Маркетинг'},
 {id:'development',label:'Розробка'},
 {id:'analytics',label:'Аналітика'},
 {id:'design',label:'Дизайн'},
]
export const teamEntries:TeamEntry[]=[
 {id:'oleksandr-herman',category:'client',name:'Олександр Герман',role:'Клієнтський менеджер',description:'Комунікація з клієнтами та координація завдань проєкту.',skills:['Комунікація','Координація'],initials:'ОГ',kind:'member'},
 {id:'performance',category:'marketing',name:'Performance-маркетинг',role:'Напрям роботи',description:'Рекламна стратегія, тестування та оптимізація кампаній.',skills:['Meta Ads','Google Ads'],kind:'direction'},
 {id:'development',category:'development',name:'Веброзробка',role:'Напрям роботи',description:'Сайти, квізи, інтеграції та технічна реалізація.',skills:['Сайти','Інтеграції'],kind:'direction'},
 {id:'creative',category:'design',name:'Креатив та дизайн',role:'Напрям роботи',description:'Рекламні матеріали, концепції та інтерфейси.',skills:['Дизайн','Креатив'],kind:'direction'},
 {id:'analytics',category:'analytics',name:'Аналітика',role:'Напрям роботи',description:'Вимірювання конверсій та перевірка гіпотез.',skills:['Конверсії','Аналітика'],kind:'direction'},
]
