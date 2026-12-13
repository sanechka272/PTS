// Public team directory. Names and roles are supplied by PTS; no inferred surnames.
export type ChessPiece='king'|'queen'|'rook'|'knight'|'bishop'|'pawn'
export type TeamCategory='leadership'|'client'|'development'|'marketing'|'targeting'|'design'|'analytics'|'team'
export type TeamMember={name:string;role?:string}
export type TeamEntry={id:string;category:TeamCategory;name:string;description:string;piece:ChessPiece;members:TeamMember[];href:string}
export const teamCategories:{id:TeamCategory;label:string}[]=[
 {id:'leadership',label:'Керівництво'},
 {id:'client',label:'Клієнтський сервіс'},
 {id:'development',label:'Веброзробка'},
 {id:'marketing',label:'Performance'},
 {id:'targeting',label:'Таргетована реклама'},
 {id:'design',label:'Дизайн'},
 {id:'analytics',label:'Аналітика'},
 {id:'team',label:'Команда PTS'},
]
export const teamEntries:TeamEntry[]=[
 {id:'leadership',category:'leadership',name:'Керівництво',description:'',piece:'king',members:[{name:'Діана Петришин',role:'CEO'}],href:'/about#contact'},
 {id:'client',category:'client',name:'Клієнтський сервіс',description:'Комунікація з клієнтами та координація проєктів.',piece:'queen',members:[{name:'Богдан',role:'Клієнтський менеджер'}],href:'/about#contact'},
 {id:'development',category:'development',name:'Веброзробка',description:'Сайти, квізи, інтеграції та технічна реалізація.',piece:'rook',members:[{name:'Олександр Герман',role:'Веброзробник'}],href:'/services'},
 {id:'performance',category:'marketing',name:'Performance-маркетинг',description:'Стратегія, тестування та оптимізація кампаній.',piece:'queen',members:[{name:'Захар',role:'Маркетолог'},{name:'Діана Петришин',role:'Маркетолог'}],href:'/services'},
 {id:'targeting',category:'targeting',name:'Таргетована реклама',description:'Запуск та оптимізація таргетованих рекламних кампаній.',piece:'knight',members:[{name:'Даніель',role:'Таргетолог'},{name:'Олександр',role:'Таргетолог'}],href:'/services'},
 {id:'creative',category:'design',name:'Креативи та дизайн',description:'Рекламні креативи, концепції та візуальні матеріали.',piece:'bishop',members:[{name:'Аліна'},{name:'Фріланс-команди'}],href:'/services'},
 {id:'analytics',category:'analytics',name:'Аналітика',description:'Вимірювання результатів та перевірка гіпотез.',piece:'pawn',members:[{name:'Борис Мандзій',role:'Аналітик'}],href:'/services'},
 {id:'sviat',category:'team',name:'Команда PTS',description:'',piece:'pawn',members:[{name:'Свят'}],href:'/about#contact'},
]
