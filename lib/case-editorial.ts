export type CaseStep={title:string;text:string}
export type CaseImage={src:string;alt:string;illustration?:boolean;screen?:boolean}
export type CaseEditorial={task:string;solutions:string[];steps:CaseStep[];outputs?:{value:string;label:string}[];hero:CaseImage;gallery?:CaseImage[];category?:string;processLabel?:string}
const shots=(slug:string,name:string):CaseImage[]=>[
 {src:'/portfolio/gallery/'+slug+'-hero.jpg',alt:name+' — головна сторінка',screen:true},
 {src:'/portfolio/gallery/'+slug+'-detail.jpg',alt:name+' — внутрішній екран',screen:true},
 {src:'/portfolio/gallery/'+slug+'-section-03.jpg',alt:name+' — секція сайту',screen:true},
 {src:'/portfolio/gallery/'+slug+'-section-04.jpg',alt:name+' — додатковий екран',screen:true}
]
export const caseEditorial:Record<string,CaseEditorial>={
 'cyprus-real-estate':{
  task:'Залучати потенційних покупців нерухомості на Кіпрі та контролювати вартість отриманої заявки.',
  solutions:['Рекламна лідогенерація для сегмента нерухомості','Фокус на кількості отриманих заявок','Вимірювання середньої вартості ліда (CPL)'],
  steps:[{title:'Аудиторія',text:'Визначення потенційних покупців.'},{title:'Офер',text:'Пропозиція об’єктів нерухомості.'},{title:'Залучення',text:'Отримання рекламних заявок.'},{title:'Оцінка',text:'Кількість лідів та CPL.'}],processLabel:'Підхід',
  hero:{src:'/redesign/catalog-villa.webp',alt:'Сучасна вілла — ілюстрація ніші нерухомості',illustration:true}
 },
 'cottage-town':{
  task:'Забезпечити регулярне надходження заявок від потенційних покупців будинків у котеджному містечку.',
  solutions:['Рекламне залучення потенційних покупців','Збір заявок на купівлю будинків','Оцінка щомісячного обсягу лідів'],
  steps:[{title:'Аудиторія',text:'Потенційні покупці будинків.'},{title:'Пропозиція',text:'Презентація житлового проєкту.'},{title:'Лідогенерація',text:'Залучення заявок.'},{title:'Оцінка',text:'Щомісячний обсяг лідів.'}],processLabel:'Підхід',
  hero:{src:'/redesign/catalog-houses.webp',alt:'Котеджі — ілюстрація ніші будівництва',illustration:true}
 },
 'renovation-usa':{
  task:'Залучати потенційних замовників ремонтних послуг на ринку США.',
  solutions:['Рекламна лідогенерація в сегменті ремонту','Залучення заявок від потенційних замовників','Контроль щомісячної кількості лідів'],
  steps:[{title:'Ринок',text:'Потенційні клієнти у США.'},{title:'Послуга',text:'Пропозиція ремонтних робіт.'},{title:'Залучення',text:'Отримання заявок.'},{title:'Оцінка',text:'Щомісячний результат.'}],processLabel:'Підхід',
  hero:{src:'/redesign/catalog-renovation.webp',alt:'Інтер’єр — ілюстрація ніші ремонтних послуг',illustration:true}
 },
 'reset-clinic':{
  task:'Розвинути цифрову присутність клініки та зробити медичні послуги доступнішими для пошуку й запису.',
  solutions:['SEO-оптимізація сторінок послуг','Опрацювання структури H1/H2 та внутрішньої перелінковки','Промосторінки й тематичні FAQ','Інформаційна сторінка академії'],
  outputs:[{value:'SEO',label:'оптимізація контенту'},{value:'Web',label:'сторінки послуг'},{value:'Academy',label:'інформаційна сторінка'}],
  steps:[{title:'Аудит',text:'Пошукові запити та сторінки.'},{title:'Структура',text:'Заголовки, FAQ, перелінковка.'},{title:'Контент',text:'Сторінки послуг і академії.'},{title:'Контроль',text:'Моніторинг пошукових позицій.'}],
  hero:{src:'/redesign/catalog-reception.webp',alt:'Інтер’єр клініки — стилізована ілюстрація',illustration:true},gallery:shots('reset-clinic','RESET CLINIC')
 },
 'the-camp':{
  category:'Освіта / Digital',
  task:'Створити цифрову платформу міжнародного дитячого табору, яка допомагає батькам обирати програми, зміни та залишати заявки.',
  solutions:['Багатосторінковий сайт із сезонними програмами','Мультимовний інтерфейс: українська, англійська, іспанська','Інтерактивні галереї, форми та анімації','Інтеграція заявок із Planfix','SEO-структура та внутрішній моніторинг'],
  outputs:[{value:'3',label:'мовні версії'},{value:'CRM',label:'інтеграція Planfix'},{value:'SEO',label:'структура і моніторинг'}],
  steps:[{title:'Структура',text:'Сезони, програми та шлях до заявки.'},{title:'Дизайн',text:'Візуальна концепція та інтерфейс.'},{title:'Розробка',text:'Сайт, форми та інтеграції.'},{title:'Оптимізація',text:'SEO, адаптація та супровід.'}],
  hero:{src:'/redesign/detail-mountain.webp',alt:'Гірський пейзаж — концептуальний образ табору',illustration:true},gallery:shots('the-camp','THE CAMP')
 },
 'aqua-crystal':{
  category:'Доставка води / Web',
  task:'Представити послугу доставки води онлайн та створити зрозумілий шлях до замовлення.',
  solutions:['Вебсайт із презентацією послуги доставки','Інформація для потенційних замовників','Адаптація інтерфейсу під різні пристрої','Розгортання сайту на Cloudflare'],
  outputs:[{value:'Web',label:'реалізований сайт'},{value:'Mobile',label:'адаптивний інтерфейс'}],
  steps:[{title:'Структура',text:'Послуга та інформація для клієнта.'},{title:'Дизайн',text:'Візуальна подача продукту.'},{title:'Розробка',text:'Реалізація інтерфейсу.'},{title:'Публікація',text:'Розгортання сайту.'}],
  hero:{src:'/portfolio/gallery/aqua-crystal-hero.jpg',alt:'AQUA CRYSTAL — скриншот сайту',screen:true},gallery:shots('aqua-crystal','AQUA CRYSTAL')
 },
 'mk-invest':{
  category:'Енергетика / E-commerce',
  task:'Розвинути каталог енергетичного обладнання й покращити його доступність у пошуку Google.',
  solutions:['Каталог інверторів, акумуляторів та енергетичних рішень','Синхронізація даних каталогу з CRM','Посадкові сторінки під категорії обладнання','SEO-центр, Search Console та аналітика'],
  outputs:[{value:'Каталог',label:'структура товарів'},{value:'CRM',label:'синхронізація даних'},{value:'SEO',label:'моніторинг і посадкові'}],
  steps:[{title:'Каталог',text:'Категорії та картки обладнання.'},{title:'Інтеграція',text:'Дані товарів і CRM.'},{title:'SEO',text:'Структура та цільові сторінки.'},{title:'Аналітика',text:'Моніторинг пошукової видимості.'}],
  hero:{src:'/portfolio/gallery/mk-invest-hero.jpg',alt:'MK-INVEST — скриншот сайту',screen:true},gallery:shots('mk-invest','MK-INVEST')
 }
}
