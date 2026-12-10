'use strict';
(() => {
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
 'arrow-right':'M4 12h16m-6-6 6 6-6 6','arrow-left':'M20 12H4m6-6-6 6 6 6','arrow-up-right':'M6 18 18 6M6 6h12v12',
 'x':'m6 6 12 12M6 18 18 6','check':'m5 12 4 4L19 6','chevron':'m6 9 6 6 6-6','plus':'M12 5v14M5 12h14',
 'book':'M12 5v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2Z',
 'help':'M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 'route':'M6 6c15-5-3 15 12 12M8 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 'clock':'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 'leaf':'M20 3C8 2 1 9 5 16s16 3 15-13ZM4 21l11-12m-5 5 1-5m1 3 5 1',
 'pin':'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0m-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 'eye':'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12m13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 'waves':'M2 6q3-3 6 0t6 0 8 0M2 12q3-3 6 0t6 0 8 0M2 18q3-3 6 0t6 0 8 0',
 'tree':'M12 21v-6m0-14L5 10h3l-5 7h18l-5-7h3Z',
 'sun':'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
 'camera':'M4 6h4l2-3h4l2 3h4v14H4ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 'battery':'M3 6h17v12H3Zm19 4v4M7 9v6m4-6v6m4-6v6',
 'shield':'M12 2 3 6v6c0 6 9 10 9 10s9-4 9-10V6Zm-5 10 3 3 7-7',
 'fire':'M12 2c0 7 9 7 8 14-1 8-16 8-16-1 0-4 4-6 4-9 1 4 3 4 4 5 2-2 2-5 0-9Z',
 'download':'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 'restart':'M3 3v6h6M3 9a9 9 0 1 1 0 6',
 'spark':'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm7 0v4m-2-2h4',
 'mouse':'M9 2h6a4 4 0 0 1 4 4v10a7 7 0 0 1-14 0V6a4 4 0 0 1 4-4Zm3 0v7',
 'train':'M5 16h14V4H5Zm-2 6 4-6m10 0 4 6M5 9h14m-7-5v5M8 13h.1m8 0h.1M6 20h12',
 'flower':'M12 21v-9m0 5 5-3m-5 5-5-3M12 7c-5-7-9 0-4 3-8 2-3 9 2 4 0 8 8 5 5 0 7 3 9-5 2-5 4-6-3-8-5-2Z',
 'bird':'M2 13c6-1 8-7 12-10v7c4-2 6 0 8 2l-5 1c0 5-4 8-9 7l-6-2 7-2m4 2v4m4-10h.01',
 'fish':'M3 12c6-10 12-10 17 0-5 10-11 10-17 0Zm0 0-2-5v10Zm9-8 2-2 3 4m-5 14 2 2 3-4m-2-10h.01',
 'paw':'M8 13c2-3 6-3 8 0 2 2 4 6 1 7-2 1-3-1-5-1s-3 2-5 1c-3-1-1-5 1-7ZM7 7c0 4-4 4-4 0s4-4 4 0m5-3c0 4-4 4-4 0s4-4 4 0m5 0c0 4-4 4-4 0s4-4 4 0m5 4c0 4-4 4-4 0s4-4 4 0',
 'headphones':'M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v9H3Zm14 0h4v9h-4Z',
 'info':'M12 10v7m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0'
};
const icon = (name,cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]||paths.leaf}"/></svg>`;
const hydrateIcons = (root=document) => $$('[data-icon]',root).forEach(n=>{n.innerHTML=icon(n.dataset.icon);n.removeAttribute('data-icon')});
const PHOTOS = {
 'lake-bolon-satellite': {caption:'Озеро Болонь и окрестности со спутника', author:'NASA', page:1445285, license:'PD', width:1024, height:702},
 'welcome-sunset': {caption:'Закат в Болоньском заповеднике', author:'Андриан Колотилин / Болоньский заповедник', page:69580318, width:800, height:533},
 'bolon-lakes': {caption:'Озёра Болоньского заповедника', author:'Николай Асеев', page:69224641, width:800, height:533},
 'bolon-marsh': {caption:'Болота Болоньского заповедника', author:'Андриан Колотилин / Болоньский заповедник', page:69580319, width:800, height:533},
 'bolon-meadows': {caption:'Луга и протоки у кордона Вахтар', author:'Виктор Колесников / Болоньский заповедник', page:69580326, width:800, height:600},
 'bolon-relki': {caption:'Лесные рёлки на Болони', author:'Николай Асеев', page:69224652, width:500, height:333},
 'oriental-stork-nest': {caption:'Дальневосточные аисты на гнезде в Приморском крае', author:'Анна Васильченко', page:194123731, license:'BY', width:960, height:720},
 'river-simmi': {caption:'Река Симми в Болоньском заповеднике', author:'Леонид Яснев / Болоньский заповедник', page:69580336, width:800, height:533},
 'bolon-otter': {caption:'Выдра у кордона Вахтар', author:'Виктор Колесников / Болоньский заповедник', page:69580324, width:800, height:450},
 'bolon-roe-deer': {caption:'Косуля в Болоньском заповеднике', author:'Наталья Пугачёва / Болоньский заповедник', page:69580330, width:800, height:533}
};
const PHOTO_LICENSES = {
 PD: ['Общественное достояние', 'https://creativecommons.org/publicdomain/mark/1.0/'],
 BY: ['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
 BYSA: ['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/']
};
const photoSource = photo => `https://commons.wikimedia.org/?curid=${photo.page}`;
function photoImage(key){
 const {caption,width,height}=PHOTOS[key];
 return `<img src="assets/photos/${key}.webp" width="${width}" height="${height}" alt="${esc(caption)}" decoding="async">`;
}
function photoFigure(key, className){
 const photo=PHOTOS[key];
 return `<figure class="photo-figure ${className}">${photoImage(key)}<figcaption><a href="${photoSource(photo)}" target="_blank" rel="noopener">${esc(photo.caption)}</a></figcaption></figure>`;
}
function photoCredits(){
 return `<details class="photo-credits" open><summary>Фотографии и лицензии ${icon('chevron')}</summary>
 <p>Фотографии взяты из Викисклада. Для сайта изменены размер и формат файлов. В некоторых блоках кадр обрезан.</p>
 <ul>${Object.values(PHOTOS).map(photo=>{
  const [license,url]=PHOTO_LICENSES[photo.license||'BYSA'];
  return `<li><a href="${photoSource(photo)}" target="_blank" rel="noopener">${esc(photo.caption)}</a><span>${esc(photo.author)} · <a href="${url}" target="_blank" rel="noopener">${license}</a></span></li>`;
 }).join('')}</ul></details>`;
}
const STOPS = [
 {name:'Ворота заповедника',short:'История',title:'Земля между<br>водой и небом',intro:'Добро пожаловать в Болоньский заповедник. Мы в южной части Хабаровского края, между реками Симми и Сельгон. Начнём с истории места, где вода определяет жизнь.',x:17.2,y:59.47,icon:'pin',task:'Перелистайте историю территории',time:'2 минуты'},
 {name:'Водно-болотный мир',short:'Ландшафты',title:'У воды здесь<br>тысячи дорог',intro:'Озёра, протоки, сырые луга и лесные островки образуют единую живую систему. Исследуйте четыре природные зоны и узнайте, как они связаны.',x:34.5,y:38.82,icon:'waves',task:'Исследуйте природные комплексы',time:'2 минуты'},
 {name:'Встречи с обитателями',short:'Обитатели',title:'Кто живёт<br>среди проток?',intro:'Здесь останавливаются перелётные стаи, в лесах растут дальневосточные лианы, а в воде обитают редкие рыбы. Откройте карточки и соберите свой атлас наблюдений.',x:58,y:21.84,icon:'leaf',task:'Откройте атлас живой природы',time:'3 минуты'},
 {name:'У гнезда аиста',short:'Аист',title:'Тихо. Здесь<br>рождается жизнь',intro:'Дальневосточный аист — Ciconia boyciana — занесён в Красную книгу России и находится под угрозой исчезновения. Наблюдаем на расстоянии: так птицам спокойнее.',x:78,y:39.61,icon:'bird',task:'Найдите три наблюдения у гнезда',time:'2 минуты'},
 {name:'Хрупкое равновесие',short:'Угрозы',title:'Что нарушает<br>тишину болот?',intro:'Даже охраняемая природа уязвима. Пожары, засуха, загрязнение и вмешательство человека меняют среду обитания. Разберитесь в угрозах и выберите решение.',x:74.6,y:66.45,icon:'fire',task:'Разберите угрозы и примите решение',time:'2 минуты'},
 {name:'Научный кордон',short:'Охрана',title:'Сохранить.<br>Изучить. Защитить.',intro:'За спокойным пейзажем стоит ежедневная работа инспекторов и учёных. Загляните в их полевой план и узнайте, как устроена охрана заповедника.',x:47.1,y:76.71,icon:'shield',task:'Изучите работу заповедника',time:'2 минуты'},
 {name:'Наблюдательный пункт',short:'РЖД',title:'Технологии<br>на стороне природы',intro:'На последней остановке — помощь РЖД и система удалённого наблюдения у кордона Кильтасин. Узнайте, как солнце, аккумулятор и камера помогают охранять аиста.',x:32.9,y:59.08,icon:'camera',task:'Исследуйте наблюдательный пункт',time:'2 минуты'}
];
const YEARS = [
 {year:'1976',title:'Первые шаги охраны',text:'Организован заказник местного значения «Сельгонский» площадью более 47 тысяч гектаров.'},
 {year:'1984',title:'Заказник «Симминский»',text:'На базе прежнего заказника создан комплексный заказник площадью около 180 тысяч гектаров. Одна из главных целей — охрана водоплавающих птиц.'},
 {year:'1994',title:'Международное признание',text:'Озеро Болонь и устья рек Сельгон и Симми включены в Рамсарский список. Этот статус относится к водно-болотному угодью, а не ко всей территории заповедника.'},
 {year:'1997',title:'Рождение заповедника',text:'18 ноября Правительство России приняло постановление № 1444. Цель заповедника — сохранение и изучение экосистем Средне-Амурской низменности и бассейна озера Болонь.'},
 {year:'2014',title:'«Заповедное Приамурье»',text:'Болоньский заповедник вошёл в состав объединённой дирекции — ФГБУ «Заповедное Приамурье».'},
 {year:'2017',title:'Закрепление статуса',text:'Приказом Минприроды России № 292 утверждено Положение о государственном природном заповеднике «Болоньский».'},
 {year:'2024',title:'Дополнительная защита',text:'Установлена охранная зона Болоньского заповедника площадью 28 344,35 гектара.'}
];
const ZONES = [
 {name:'Озёра и реки',icon:'waves',title:'Всё начинается с воды',text:'Озеро Болонь — реликт старого русла Амура. Летом его средняя глубина около 2,5 м. Симми, Сельгон и Харпи соединяют водоёмы системой проток. Дельтовые озёра Килтасин и Альбите входят в заповедник.',tags:['Озеро Болонь','Килтасин и Альбите','Протоки и старицы'],photo:'bolon-lakes'},
 {name:'Болота',icon:'leaf',title:'Природная губка',text:'Болота и заболоченные луга занимают более 80% заповедника. Равнинный рельеф, грунтовые воды и разливы удерживают здесь влагу. Болота постепенно отдают воду, регулируют водный режим и накапливают органическое вещество.',tags:['Накопление влаги','Болотные почвы','Среда обитания'],photo:'bolon-marsh'},
 {name:'Пойменные луга',icon:'sun',title:'Мозаика влажных лугов',text:'Реки оставляют плодородные аллювиальные отложения. На влажных лугах растут вейник, осоки и разнотравье. Границы лугов и болот размыты: сообщества плавно переходят друг в друга. Здесь распространены лугово-болотные и аллювиальные почвы.',tags:['Вейниковые луга','Осоки и разнотравье','Речные наносы'],photo:'bolon-meadows'},
 {name:'Лесные рёлки',icon:'tree',title:'Островки леса',text:'Рёлки — небольшие возвышенности среди заболоченных земель. Здесь растут берёзово-осиновые и лиственнично-дубовые леса, встречаются ценные широколиственные участки. Их существование связано с рельефом и увлажнением.',tags:['Лесные возвышенности','Берёза и осина','Лиственница и дуб'],photo:'bolon-relki'}
];
const NEST = [
 {name:'Дом на высоте',title:'Гнездо: важна опора',text:'Для гнездования аисту нужны высокие деревья рядом с открытой водой и болотами. Уничтожение таких деревьев лишает птиц мест для размножения. Искусственные гнездовые опоры помогают сохранить подходящие места.'},
 {name:'Птенцы',title:'Будущее редкого вида',text:'В мае 2023 года в заповеднике подтверждено гнездование 17 пар. С учётом труднодоступных участков и гнёзд за его пределами болоньскую группировку оценили в 22–25 пар. В обследованных гнёздах было в среднем 3,5 птенца.'},
 {name:'Кормовые участки',title:'Без болот нет аистов',text:'На мелководьях аист добывает рыбу, земноводных, водных насекомых и других небольших животных. Изменение водоёмов и загрязнение сокращают кормовую базу. Для птицы важна сохранность всей экосистемы.',photo:'river-simmi'}
];
const THREATS = [
 {name:'Пожары',title:'Огонь проходит по земле — и по гнёздам',text:'Весенние палы уничтожают растительность, повреждают гнездовые деревья, губят кладки и птенцов. Вдоль железнодорожных путей риск связан с искрением, неисправностями и сухой растительностью.'},
 {name:'Водный режим',title:'Жизнь зависит от уровня воды',text:'Засухи и изменения уровня воды сокращают кормовые и водные местообитания. Нарушение естественного состояния озёр, рек и болот влияет на множество водных и околоводных видов.'},
 {name:'Загрязнение',title:'Невидимая угроза в воде и почве',text:'Нефтепродукты, химические вещества, бытовые и производственные отходы ухудшают состояние экосистем и кормовой базы. Контроль воды и почвы помогает обнаруживать изменения.'},
 {name:'Человек',title:'Иногда лучше оставить природу в покое',text:'Браконьерство особенно опасно в сезоны миграции. Вырубка, нарушение почвы, шум, люди и техника тревожат животных. ЛЭП, дороги и строительство инфраструктуры создают дополнительные риски и нарушают местообитания.'}
];
const PROTECTION = [
 {name:'Особый режим и охранная зона',icon:'shield',text:'В заповеднике запрещены охота, рыболовство, вырубка леса и иная вредящая природным комплексам деятельность. В 2024 году установлена охранная зона площадью 28 344,35 га.'},
 {name:'Патрулирование и защита от огня',icon:'fire',text:'Сотрудники патрулируют территорию, наблюдают за пожароопасными участками, обнаруживают и тушат возгорания. При необходимости взаимодействуют с МЧС и другими службами.'},
 {name:'Наука и редкие виды',icon:'eye',text:'Учёные учитывают животных и растения, изучают миграции и водный режим. Особое внимание — дальневосточному аисту, японскому журавлю и орлану-белохвосту, состоянию популяций и успешности размножения.'},
 {name:'Гнездовые опоры и камеры',icon:'camera',text:'Искусственные опоры дают аистам дополнительные места для гнездования. С 2023 года камеры у искусственных гнёзд помогают изучать поведение взрослых птиц и развитие птенцов без постоянного присутствия людей.'},
 {name:'Вода и ответственное поведение',icon:'waves',text:'Меры охраны включают контроль водоёмов, предотвращение загрязнения, сохранение прибрежной растительности и наблюдение за уровнем воды. Важны соблюдение правил, отказ от костров в неположенных местах, мусора и беспокойства диких животных.'}
];
const DEVICES = [
 {name:'Солнечная панель',icon:'sun',title:'Энергия солнца',text:'<strong>Солнечные панели</strong> питают автономную систему. Камера в районе кордона Кильтасин помогает наблюдать за гнездом и окружающей обстановкой.'},
 {name:'Аккумулятор',icon:'battery',title:'Наблюдение круглые сутки',text:'<strong>Аккумуляторы</strong> обеспечивают круглосуточную работу вместе с солнечными панелями. Системе не требуется постоянное присутствие человека у гнезда.'},
 {name:'Камера',icon:'camera',title:'Далеко — значит спокойно',text:'Камера на вышке высотой <strong>6–8 м</strong> расположена примерно в <strong>4 км от гнезда</strong>. Она помогает видеть птиц, посторонних людей и пожары на расстоянии до <strong>6 км</strong>.'}
];
const species = [];
for (const [category,indices] of [['plants',[5,6,7,8,9,10]],['birds',[15,16,17,18,19,20]],['fish',[23,24,25,26,27]]]) {
 for (const n of indices) {
  const text=window.SOURCE_SECTIONS[2][1][n];const [name,...desc]=text.split(' — ');
  species.push({id:`species-${category}-${n}`,name,desc:desc.join(' — '),category,rare:true});
 }
}
for (const name of ['Выдра','Ондатра','Енотовидная собака','Колонок','Барсук','Лисица','Бурый медведь','Сибирская косуля']) species.push({id:'mammal-'+species.length,name,desc:'Один из млекопитающих, отмеченных на территории Болоньского заповедника. Всего здесь зарегистрировано 36 видов млекопитающих, из них 18 обитают постоянно.',category:'mammals',rare:false});
const SPECIES_PHOTOS={'Выдра':'bolon-otter','Сибирская косуля':'bolon-roe-deer'};
const CATEGORY={birds:{name:'Птицы',icon:'bird',count:'214 видов птиц · 22 в Красной книге России'},plants:{name:'Растения',icon:'flower',count:'15 видов в Красной книге Хабаровского края'},fish:{name:'Рыбы',icon:'fish',count:'55 видов рыб · 5 редких видов из документа'},mammals:{name:'Звери',icon:'paw',count:'36 видов · 18 обитают постоянно'}};
const QUIZ = [
 {q:'Почему болота так важны для заповедника?',choices:['Они накапливают влагу и регулируют водный режим','Они занимают только небольшие лесные островки','Они не связаны с жизнью птиц'],correct:0,explain:'Болота и заболоченные луга занимают более 80% площади и поддерживают жизнь всей водно-болотной системы.'},
 {q:'Как наблюдать за гнездом аиста, сохраняя его покой?',choices:['Регулярно подходить к гнезду с камерой','Использовать удалённое видеонаблюдение','Расчистить всю растительность рядом'],correct:1,explain:'Удалённые камеры позволяют изучать поведение птиц и развитие птенцов, сокращая беспокойство от присутствия людей.'},
 {q:'Проходит ли железная дорога через заповедник?',choices:['Да, прямо через гнездовые участки','Нет, поэтому её влияние в регионе исключено','Нет; ближайшая станция Болонь примерно в 24 км от границы'],correct:2,explain:'Железная дорога не пересекает заповедник. В окружающем регионе возможны косвенные риски: пожары, загрязнение, шум и изменение местообитаний.'}
];
const facts = {};
const plain = s=>s.replace(/<[^>]*>/g,'');
YEARS.forEach((v,i)=>facts['year-'+i]={title:v.year+' · '+v.title,text:v.text,stop:0});
ZONES.forEach((v,i)=>facts['zone-'+i]={title:v.title,text:v.text,stop:1});
species.forEach(v=>facts[v.id]={title:v.name,text:v.desc,stop:2});
NEST.forEach((v,i)=>facts['nest-'+i]={title:v.title,text:v.text,stop:3});
THREATS.forEach((v,i)=>facts['threat-'+i]={title:v.title,text:v.text,stop:4});
PROTECTION.forEach((v,i)=>facts['protection-'+i]={title:v.name,text:v.text,stop:5});
DEVICES.forEach((v,i)=>facts['device-'+i]={title:v.title,text:plain(v.text),stop:6});
facts['threat-decision']={title:'Пожарная профилактика',text:'Очистка полосы отвода от сухой растительности и мусора, профилактика возгораний и раннее обнаружение помогают снизить риск распространения огня.',stop:4};
const STORE='bolon-expedition-v2';
let memory={started:false,current:0,completed:[],discoveries:[],quizBest:0};
try {const saved=JSON.parse(localStorage.getItem(STORE)||'null');if(saved&&typeof saved==='object') memory={started:!!saved.started,current:Number.isInteger(saved.current)&&saved.current>=0&&saved.current<7?saved.current:0,completed:Array.isArray(saved.completed)?[...new Set(saved.completed.filter(n=>Number.isInteger(n)&&n>=0&&n<7))]:[],discoveries:Array.isArray(saved.discoveries)?[...new Set(saved.discoveries.filter(id=>typeof id==='string'&&facts[id]))]:[],quizBest:Number.isInteger(saved.quizBest)?Math.max(0,Math.min(3,saved.quizBest)):0};}catch{}
const ui={year:3,zone:0,category:'birds',allSpecies:false,nest:-1,threat:0,decision:null,device:0,quiz:0,quizAnswers:[],quizFeedback:null};
let toastTimer;
let lastSpeciesId='';
const persist=()=>{try{localStorage.setItem(STORE,JSON.stringify(memory))}catch{}};
const has=id=>memory.discoveries.includes(id);
const announce=s=>{$('#announcer').textContent=s};
function toast(s){$('#map-toast').textContent=s;$('#map-toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#map-toast').classList.remove('visible'),2700);announce(s)}
function discover(id,{silent=false}={}){if(!facts[id]||has(id))return;memory.discoveries.push(id);persist();updateChrome();if(!silent)toast('Наблюдение добавлено в полевой дневник');}
function saveButton(id){return `<button class="save-button ${has(id)?'saved':''}" data-action="save" data-id="${id}">${icon(has(id)?'check':'plus')} ${has(id)?'Уже в полевом дневнике':'Записать в дневник'}</button>`}
function factRow(items){return `<div class="facts-row">${items.map(([a,b])=>`<div class="fact"><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>`}
function sourceNotes(n){return `<details class="source-notes"><summary><span>${icon('book')} Полевые заметки · полный материал</span>${icon('chevron')}</summary><div class="notes-body"><h3>${esc(window.SOURCE_SECTIONS[n][0].replace(/^\d[.\d]*\s*/, '').replace('создания заповедник','создания заповедника'))}</h3>${window.SOURCE_SECTIONS[n][1].map(t=>`<p>${esc(t)}</p>`).join('')}<p class="notes-source">Материал из предоставленного документа. Числа и даты относятся к указанным в нём периодам.</p></div></details>`}
function updateChrome(){
 $('#journal-count').textContent=memory.discoveries.length;
 $('.journal-button').setAttribute('aria-label',`Полевой дневник: ${memory.discoveries.length} наблюдений`);
 $('#progress-fill').style.width=(memory.completed.length/7*100)+'%';
 $('#progress-label').textContent=memory.started?`Пройдено ${memory.completed.length} из 7 остановок`:'Ваш маршрут начинается здесь';
 $('.world').dataset.started=memory.started;
 $('#map-markers').innerHTML=STOPS.map((s,i)=>`<button class="marker ${memory.started&&memory.current===i?'active':''} ${memory.completed.includes(i)?'done':''}" style="left:${s.x}%;top:${s.y}%" data-action="go" data-stop="${i}" aria-label="Остановка ${i+1}: ${s.name}${memory.completed.includes(i)?', пройдена':''}" ${memory.started&&memory.current===i?'aria-current="step"':''}><span class="marker-dot">${memory.completed.includes(i)&&memory.current!==i?icon('check'):String(i+1).padStart(2,'0')}</span><span class="marker-label">${s.name}</span></button>`).join('');
}
function welcome(){
 return `<div class="station-meta"><span>ВАША ВИРТУАЛЬНАЯ ЭКСПЕДИЦИЯ</span><span class="duration">${icon('clock')} 15–20 минут</span></div>
 <div class="welcome-art">${photoImage('welcome-sunset')}</div>
 <h2 class="welcome-title" id="guide-title" tabindex="-1">Природа ближе,<br>когда её <em>исследуешь.</em></h2>
 <p class="lead">Отправьтесь в заповедное Приамурье: пройдите тропами болот, познакомьтесь с редкими обитателями и загляните в гнездо дальневосточного аиста.</p>
 <div class="welcome-tags"><span class="chip">${icon('route')} 7 остановок</span><span class="chip">${icon('mouse')} Исследуйте и открывайте</span><span class="chip">${icon('book')} Личный дневник</span></div>
 <button class="primary-button wide" data-action="start">Начать экскурсию ${icon('arrow-right')}</button>
 <div class="welcome-route">${STOPS.map((s,i)=>`<button data-action="go" data-stop="${i}" aria-label="Перейти: ${s.name}"><span>${i+1}</span><small>${s.short}</small></button>`).join('')}</div>
 <div class="guide-hint">${icon('info')}<span>Выбирайте точки на схеме или двигайтесь по маршруту. Каждый раздел можно изучить целиком в полевых заметках.</span></div>`;
}
function timeline(){const y=YEARS[ui.year];return `${factRow([['103 600','гектаров заповедника'],['18.11.1997','дата основания']])}<div class="interactive"><div class="activity-label">${icon('mouse')} Прикоснитесь к истории</div><div class="timeline-years" role="group" aria-label="Годы истории заповедника">${YEARS.map((v,i)=>`<button class="year-button" data-action="year" data-index="${i}" aria-pressed="${i===ui.year}">${v.year}</button>`).join('')}</div><div class="timeline-card" aria-live="polite"><span class="year">${y.year}</span><h3>${y.title}</h3><p>${y.text}</p></div>${saveButton('year-'+ui.year)}</div><div class="info-box"><strong>Место на карте</strong><p>Амурский и Нанайский районы Хабаровского края. Северная граница примыкает к дельте Харпи и южной части озера Болонь.</p></div>`}
function landscapes(){const z=ZONES[ui.zone];return `${factRow([['> 80%','болота и заболоченные луга'],['≈ 2,5 м','глубина Болони летом']])}<div class="interactive"><div class="activity-label">${icon('mouse')} Выберите природную зону</div><div class="zone-tabs" role="group" aria-label="Природные комплексы">${ZONES.map((v,i)=>`<button data-action="zone" data-index="${i}" aria-pressed="${ui.zone===i}">${icon(v.icon)} ${v.name}</button>`).join('')}</div><div class="zone-card">${photoFigure(z.photo, 'zone-art')}<div class="zone-card-body" aria-live="polite"><h3>${z.title}</h3><p>${z.text}</p><div class="zone-tags">${z.tags.map(t=>`<span>${t}</span>`).join('')}</div></div></div>${saveButton('zone-'+ui.zone)}</div>`}
function atlas(){const c=CATEGORY[ui.category],arr=species.filter(v=>v.category===ui.category),shown=ui.allSpecies?arr:arr.slice(0,4);return `<div class="interactive"><div class="activity-label">${icon('book')} Полевой атлас<span class="species-count">Нажмите на карточку</span></div><div class="filter-tabs" role="group" aria-label="Категории атласа">${Object.entries(CATEGORY).map(([k,v])=>`<button data-action="category" data-category="${k}" aria-pressed="${ui.category===k}">${v.name}</button>`).join('')}</div><p class="interaction-note" aria-live="polite">${c.count}</p><div class="species-grid">${shown.map(v=>`<button class="species-card" data-action="species" data-id="${v.id}"><span class="species-icon">${icon(c.icon)}</span>${has(v.id)?icon('check','species-seen'):''}<strong>${esc(v.name)}</strong><small>${v.rare?'Редкий вид · открыть карточку':'Млекопитающее · открыть карточку'}</small></button>`).join('')}</div>${arr.length>4?`<button class="all-species" data-action="all-species">${ui.allSpecies?'Показать меньше':`Все ${arr.length} ${ui.category==='fish'?'редких видов':'видов из документа'}`} ${ui.allSpecies?'−':'+'}</button>`:''}</div><div class="info-box"><strong>Место встречи миграционных путей</strong><p>Весной и осенью через заповедник и прилегающие угодья проходят несколько сотен тысяч птиц, перемещающихся между севером Азии, Восточной и Юго-Восточной Азией.</p></div>`}
function stork(){
 const found=NEST.filter((_,i)=>has('nest-'+i)).length;
 const observation=NEST[ui.nest];
 return `${factRow([['17 пар','гнездились в мае 2023 года'],['22–25 пар','оценка болоньской группировки']])}
 <div class="interactive">
  <div class="activity-label">${icon('eye')} Наблюдайте, не беспокоя</div>
  ${photoFigure(observation?.photo||'oriental-stork-nest','nest-photo')}
  <div class="nest-tabs" role="group" aria-label="Наблюдения за дальневосточным аистом">
   ${NEST.map((v,i)=>`<button data-action="nest" data-index="${i}" aria-label="Исследовать: ${v.name}" aria-pressed="${ui.nest===i}">${icon(has('nest-'+i)?'check':'plus')} ${v.name}</button>`).join('')}
  </div>
  <div class="mini-counter">${NEST.map((v,i)=>`<span class="${has('nest-'+i)?'found':''}"></span>`).join('')}<label>Найдено ${found} из 3 наблюдений</label></div>
  <div class="observation-card" aria-live="polite"><h3>${observation?.title||'У каждого гнезда своя история'}</h3><p>${observation?.text||'Выберите тему наблюдения. Ваши открытия автоматически сохранятся в дневнике.'}</p></div>
 </div>`;
}
function threats(){const t=THREATS[ui.threat];return `<div class="interactive"><div class="activity-label">${icon('mouse')} Выберите фактор риска</div><div class="threat-tabs" role="group" aria-label="Угрозы биоразнообразию">${THREATS.map((v,i)=>`<button data-action="threat" data-index="${i}" aria-pressed="${ui.threat===i}">${v.name}</button>`).join('')}</div><div class="threat-detail" aria-live="polite"><h3>${t.title}</h3><p>${t.text}</p></div>${saveButton('threat-'+ui.threat)}</div><div class="interactive"><div class="activity-label">${icon('shield')} Ваше решение</div><h3>Сухая трава у железной дороги. Что поможет предупредить пожар?</h3><div class="choice-list">${['Очистить полосу отвода и вести наблюдение','Подойти ближе к гнёздам и проверить птиц','Поджечь сухую траву для быстрой уборки'].map((v,i)=>`<button class="choice-button ${ui.decision===i?(i===0?'correct':'incorrect'):''}" data-action="decision" data-index="${i}" ${ui.decision===0?'disabled':''}><span class="letter">${['А','Б','В'][i]}</span><span>${v}</span></button>`).join('')}</div>${ui.decision!==null?`<div class="feedback ${ui.decision===0?'':'bad'}" role="status" tabindex="-1" id="decision-feedback">${ui.decision===0?'Верно. Очистка сухой растительности и мусора, профилактика и раннее обнаружение снижают риск перехода огня на природные территории. Решение записано в дневник.':'Это увеличивает риск для природы. Гнездовья нужно беречь от беспокойства, а палы сами могут стать причиной пожара. Попробуйте ещё раз.'}</div>`:''}</div><div class="info-box"><strong>Важное уточнение</strong><p>Железная дорога не проходит через заповедник. Станция Болонь — примерно в 24 км к северо-западу от его границы. Рассматриваемые риски относятся к инфраструктуре окружающего региона.</p></div>`}
function protection(){return `${factRow([['28 344,35','га охранной зоны с 2024 года'],['2023','начало наблюдений камерами у искусственных гнёзд']])}<div class="interactive"><div class="activity-label">${icon('mouse')} Откройте направления работы</div><div class="protection-list">${PROTECTION.map((v,i)=>`<details class="protection-card" data-protection="${i}"><summary>${icon(v.icon)}<span>${v.name}</span>${icon('chevron')}</summary><p>${v.text}</p></details>`).join('')}</div></div><div class="info-box"><strong>Главное правило гостя</strong><p>Соблюдайте правила охраняемой территории, берегите водоёмы от мусора, не разводите костры в неположенных местах и не тревожьте диких животных.</p></div>`}
function rzd(){return `<div class="interactive"><div class="activity-label">${icon('mouse')} Как работает система</div><div class="observation-device"><div class="device-visual" aria-hidden="true">${DEVICES.map(v=>`<span>${icon(v.icon)}</span>`).join('')}</div><div class="device-tabs" role="group" aria-label="Оборудование системы наблюдения">${DEVICES.map((v,i)=>`<button data-action="device" data-index="${i}" aria-pressed="${ui.device===i}">${v.name}</button>`).join('')}</div><div class="device-explanation" aria-live="polite">${DEVICES[ui.device].text}</div></div>${saveButton('device-'+ui.device)}</div><div class="budget"><div class="budget-head"><strong>1 млн ₽</strong><span>помощь РЖД заповеднику</span></div><div class="budget-bar" role="img" aria-label="Около 80 процентов средств направлено на оборудование"><span></span></div><p class="budget-note">Около 80% — 800 тыс. ₽ — направлено на видеонаблюдение и автономное электроснабжение.</p></div><h3>Контроль за пределами заповедника</h3><p class="lead">Дальневосточная железная дорога очищает полосы отвода, предупреждает возгорания и проводит экологические субботники. Лаборатории РЖД исследуют воду, почву, отходы и промышленные выбросы.</p><div class="lab-stats"><div><strong>56</strong><span>стационарных лабораторий</span></div><div><strong>67</strong><span>лабораторий на автомобилях</span></div><div><strong>12</strong><span>вагонов-лабораторий</span></div></div><p class="interaction-note">По отчёту РЖД за 2024 год: более 210 тыс. анализов сточных вод.</p>`}
const renderers=[timeline,landscapes,atlas,stork,threats,protection,rzd];
function render({focus=false}={}){
 updateChrome();
 const s=STOPS[memory.current];
 $('#guide-content').innerHTML=memory.started?`<div class="station-meta"><span>ОСТАНОВКА ${String(memory.current+1).padStart(2,'0')} / 07</span><span class="duration">${icon('clock')} ${s.time}</span></div><h2 id="guide-title" tabindex="-1">${s.title}</h2><p class="lead">${s.intro}</p><div id="activity">${renderers[memory.current]()}</div>${sourceNotes(memory.current)}`:welcome();
 $('#tour-controls').innerHTML=memory.started?`<button class="back-button" data-action="prev" aria-label="${memory.current===0?'К началу экскурсии':'Предыдущая остановка'}">${icon('arrow-left')} ${memory.current===0?'К началу':'Назад'}</button><button class="primary-button" data-action="next">${memory.current===6?'Завершить экскурсию':'Следующая остановка'} ${icon(memory.current===6?'check':'arrow-right')}</button>`:`<div class="controls-welcome">${icon('leaf')} Виртуальная прогулка с заботой о реальной природе</div>`;
 attachProtection();hydrateIcons();
 if(focus){$('#guide-scroll').scrollTop=0;$('#guide-title').focus({preventScroll:true});if(window.matchMedia('(max-width:900px)').matches) $('.guide').scrollIntoView({block:'start',behavior:reducedMotion()?'instant':'smooth'});}
}
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function rerenderActivity(){const container=$('#activity');if(container){const y=$('#guide-scroll').scrollTop;const page=window.scrollY;container.innerHTML=renderers[memory.current]();attachProtection();$('#guide-scroll').scrollTop=y;window.scrollTo({top:page,behavior:'instant'});}updateChrome();}
function go(n){if(!Number.isInteger(n)||n<0||n>=7)return;memory.started=true;memory.current=n;persist();render({focus:true});announce(`Остановка ${n+1}: ${STOPS[n].name}`);history.replaceState(null,'','#stop-'+(n+1));}
function attachProtection(){ $$('[data-protection]').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)discover('protection-'+el.dataset.protection,{silent:true});})); }
function openDialog(kind,content,eyebrow){$('#dialog-eyebrow').textContent=eyebrow||'ПОЛЕВОЙ ДНЕВНИК';$('#dialog-content').innerHTML=content;$('#overlay').dataset.kind=kind;hydrateIcons($('#overlay'));if(!$('#overlay').open)$('#overlay').showModal();$('#overlay').scrollTop=0;}
function closeDialog(){$('#overlay').close();}
function routeDialog(){openDialog('route',`<h2 id="dialog-title">Ваш маршрут</h2><p class="lead">Семь остановок — семь способов узнать заповедник. Можно идти по порядку или выбирать интересующее место.</p><div class="dialog-route">${STOPS.map((s,i)=>`<button class="${memory.started&&memory.current===i?'current':''}" data-action="route-go" data-stop="${i}"><span>${memory.completed.includes(i)?icon('check'):String(i+1).padStart(2,'0')}</span><span><strong>${s.name}</strong><small>${s.task}</small></span>${icon('arrow-up-right')}</button>`).join('')}</div>`,'СХЕМА ЭКСКУРСИИ');}
function journalDialog(){
 const entries=memory.discoveries.map(id=>({...facts[id],id}));
 openDialog('journal',`<h2 id="dialog-title">Мой полевой дневник</h2><p class="lead">Всё, что вы заметили по пути. Дневник и прогресс сохраняются в этом браузере.</p><div class="journal-progress" aria-hidden="true">${STOPS.map((s,i)=>`<span class="${memory.completed.includes(i)?'done':''}"></span>`).join('')}</div><div class="journal-summary"><span>Пройдено ${memory.completed.length} из 7 остановок</span><span>${entries.length} наблюдений</span></div>${entries.length?entries.map(e=>`<div class="journal-entry"><p class="eyebrow">${String(e.stop+1).padStart(2,'0')} · ${STOPS[e.stop].name}</p><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p><button data-action="route-go" data-stop="${e.stop}">Вернуться к остановке →</button></div>`).join(''):`<div class="journal-empty">${icon('book')}Ваши первые открытия ещё впереди.<br>Исследуйте точки у гнезда, открывайте карточки видов и сохраняйте заметки.</div>`}<div class="journal-tools"><button class="primary-button" data-action="download-journal" ${entries.length?'':'disabled'}>${icon('download')} Скачать дневник</button><button class="text-button" data-action="reset-confirm">Начать заново</button></div>`,'ЛИЧНАЯ КОЛЛЕКЦИЯ НАБЛЮДЕНИЙ');
}
function sourceDialog(){openDialog('source',`<h2 id="dialog-title">Материалы экскурсии</h2><p class="lead">Экскурсия создана по предоставленному документу о природе Болоньского заповедника, сохранении биоразнообразия и участии РЖД. Все семь тематических разделов доступны полностью.</p><div class="source-dialog">${window.SOURCE_SECTIONS.map(([title,paras],i)=>`<details><summary>${esc(title.replace('создания заповедник','создания заповедника'))}${icon('chevron')}</summary>${paras.map(t=>`<p>${esc(t)}</p>`).join('')}</details>`).join('')}<a class="primary-button" href="source.docx" download>${icon('download')} Скачать исходный документ</a><p class="interaction-note">Даты и количественные данные приведены по документу.</p>${photoCredits()}</div>`,'БИБЛИОТЕКА ЗАПОВЕДНИКА');}
function helpDialog(){openDialog('help',`<h2 id="dialog-title">Как исследовать заповедник</h2><p class="lead">Это виртуальная экскурсия. Точки на спутниковом снимке показывают порядок тем экскурсии. Их положение условно.</p><ul class="help-list"><li>${icon('route')}<div><strong>Выберите свою тропу</strong><p>Нажмите на номер на схеме или двигайтесь кнопкой «Следующая остановка». Все семь остановок доступны сразу.</p></div></li><li>${icon('mouse')}<div><strong>Исследуйте, а не только читайте</strong><p>Меняйте годы, открывайте природные зоны, карточки видов и темы наблюдений за аистом.</p></div></li><li>${icon('book')}<div><strong>Ведите полевой дневник</strong><p>Карточки видов и найденные наблюдения сохраняются автоматически. Другие заметки добавляйте кнопкой «Записать в дневник».</p></div></li><li>${icon('leaf')}<div><strong>Узнайте больше</strong><p>В конце каждой остановки раскрывается полный материал документа. В финале можно проверить свои знания.</p></div></li></ul><button class="primary-button wide" data-action="close-dialog">В путь ${icon('arrow-right')}</button>`,'ДОБРО ПОЖАЛОВАТЬ В ЭКСПЕДИЦИЮ');}
function speciesDialog(id){lastSpeciesId=id;const v=species.find(v=>v.id===id);if(!v)return;discover(id,{silent:true});const photo=SPECIES_PHOTOS[v.name];openDialog('species',`${photo?photoFigure(photo,'species-photo'):`<div class="species-detail-icon">${icon(CATEGORY[v.category].icon)}</div>`}<p class="eyebrow">${CATEGORY[v.category].name} · ${v.rare?'РЕДКИЙ ВИД':'ОБИТАТЕЛЬ ЗАПОВЕДНИКА'}</p><h2 id="dialog-title">${esc(v.name)}</h2><p class="species-detail-text">${esc(v.desc)}</p>${v.rare?`<div class="info-box">${v.category==='plants'||v.category==='fish'?'В документе вид указан среди растений или рыб, имеющих особую природоохранную ценность.':'Один из редких представителей орнитофауны, перечисленных в документе.'}</div>`:''}<p class="interaction-note">${icon('check')} Наблюдение сохранено в вашем дневнике.</p><button class="primary-button wide" data-action="close-species">Вернуться к атласу ${icon('arrow-right')}</button>`,'ВСТРЕЧА С ОБИТАТЕЛЕМ');}
function finishDialog(){const complete=memory.completed.length===7;openDialog('finish',`<div class="finish-stamp">${icon(complete?'check':'leaf')}</div><h2 id="dialog-title">${complete?'Маршрут пройден.':'Вы на финальной остановке.'}<br>Открытия остаются.</h2><p class="lead">Вы познакомились с миром воды и птиц. В вашем дневнике ${memory.discoveries.length} наблюдений; пройдено ${memory.completed.length} из 7 остановок.</p>${complete?'':`<div class="info-box">Ещё не пройдены: ${STOPS.filter((s,i)=>!memory.completed.includes(i)).map(s=>s.name).join(', ')}. К ним можно вернуться на схеме.</div>`}<p class="finish-message">Сохранение природы начинается с внимания к ней.</p><button class="primary-button wide" data-action="quiz-start">Проверить себя · 3 вопроса ${icon('arrow-right')}</button><button class="text-button wide" data-action="journal">Открыть полевой дневник</button><button class="text-button wide" data-action="route">Вернуться к маршруту</button>`,'ВАША ЭКСПЕДИЦИЯ');}
function quizDialog(){const q=QUIZ[ui.quiz];openDialog('quiz',`<p class="quiz-step">Вопрос ${ui.quiz+1} из ${QUIZ.length}</p><h2 id="dialog-title">${q.q}</h2><div class="choice-list">${q.choices.map((v,i)=>`<button class="choice-button ${ui.quizFeedback===i?(i===q.correct?'correct':'incorrect'):''}" data-action="quiz-answer" data-index="${i}" ${ui.quizFeedback!==null?'disabled':''}><span class="letter">${['А','Б','В'][i]}</span><span>${v}</span></button>`).join('')}</div>${ui.quizFeedback!==null?`<div class="feedback ${ui.quizFeedback===q.correct?'':'bad'}" role="status">${ui.quizFeedback===q.correct?'Верно. ':'Запомним на будущее. '}${q.explain}</div><button class="primary-button wide" data-action="quiz-next">${ui.quiz===2?'Узнать результат':'Следующий вопрос'} ${icon('arrow-right')}</button>`:''}`,'ПРОВЕРКА НАБЛЮДАТЕЛЬНОСТИ');}
function quizResult(){const score=ui.quizAnswers.filter((v,i)=>v===QUIZ[i].correct).length;memory.quizBest=Math.max(memory.quizBest,score);persist();openDialog('quiz-result',`<div class="finish-stamp">${icon('spark')}</div><h2 id="dialog-title">${score} из 3.<br>${score===3?'Отличная наблюдательность!':'Каждое открытие важно.'}</h2><p class="lead">${score===3?'Вы заметили главное: водно-болотные угодья, покой редких птиц и бережная работа человека связаны между собой.':'Можно вернуться к остановкам, перечитать заметки и попробовать ещё раз. В экскурсии всегда найдётся что-то новое.'}</p><button class="primary-button wide" data-action="journal">Мои наблюдения ${icon('book')}</button><button class="text-button wide" data-action="quiz-start">Пройти вопросы ещё раз</button><button class="text-button wide" data-action="route">К маршруту</button>`,'ИТОГ ЭКСПЕДИЦИИ');}
function downloadJournal(){const lines=['ПОЛЕВОЙ ДНЕВНИК · БОЛОНЬСКИЙ ЗАПОВЕДНИК',`Пройдено остановок: ${memory.completed.length} / 7`,`Наблюдений: ${memory.discoveries.length}`,''];for(const id of memory.discoveries){const f=facts[id];lines.push(`${f.stop+1}. ${STOPS[f.stop].name}`,f.title,f.text,'');}lines.push('По материалам документа «Болоньский заповедник».');const blob=new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Болоньский — полевой дневник.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function next(){if(!memory.completed.includes(memory.current))memory.completed.push(memory.current);persist();updateChrome();if(memory.current===6)finishDialog();else go(memory.current+1);}
function reset(){memory={started:false,current:0,completed:[],discoveries:[],quizBest:0};ui.year=3;ui.zone=0;ui.nest=-1;ui.decision=null;ui.device=0;ui.category='birds';ui.allSpecies=false;persist();closeDialog();history.replaceState(null,'',location.pathname+location.search);render({focus:true});toast('Новая экспедиция начинается');}
const actions={
 start:()=>go(0),go:b=>go(Number(b.dataset.stop)),prev:()=>{if(memory.current>0)go(memory.current-1);else{memory.started=false;persist();history.replaceState(null,'',location.pathname+location.search);render({focus:true});}},next,
 year:b=>{ui.year=Number(b.dataset.index);rerenderActivity();refocus('[data-action="year"][data-index="'+ui.year+'"]');},
 zone:b=>{ui.zone=Number(b.dataset.index);rerenderActivity();refocus('[data-action="zone"][data-index="'+ui.zone+'"]');},
 category:b=>{ui.category=b.dataset.category;ui.allSpecies=false;rerenderActivity();refocus('[data-action="category"][data-category="'+ui.category+'"]');},
 'all-species':()=>{ui.allSpecies=!ui.allSpecies;rerenderActivity();refocus('[data-action="all-species"]');},
 species:b=>speciesDialog(b.dataset.id),
 'close-species':()=>{closeDialog();},
 nest:b=>{ui.nest=Number(b.dataset.index);discover('nest-'+ui.nest);rerenderActivity();refocus('[data-action="nest"][data-index="'+ui.nest+'"]');},
 threat:b=>{ui.threat=Number(b.dataset.index);rerenderActivity();refocus('[data-action="threat"][data-index="'+ui.threat+'"]');},
 decision:b=>{ui.decision=Number(b.dataset.index);if(ui.decision===0)discover('threat-decision');rerenderActivity();refocus('#decision-feedback');announce(ui.decision===0?'Верное решение записано в дневник':'Попробуйте ещё раз');},
 device:b=>{ui.device=Number(b.dataset.index);discover('device-'+ui.device,{silent:true});rerenderActivity();refocus('[data-action="device"][data-index="'+ui.device+'"]');},
 save:b=>{discover(b.dataset.id);b.classList.add('saved');b.innerHTML=icon('check')+' Уже в полевом дневнике';},
 route:routeDialog,journal:journalDialog,source:sourceDialog,help:helpDialog,
 'route-go':b=>{closeDialog();go(Number(b.dataset.stop));},
 'close-dialog':closeDialog,'download-journal':downloadJournal,
 'reset-confirm':()=>openDialog('reset',`<h2 id="dialog-title">Новая экспедиция?</h2><div class="reset-confirm">Текущий дневник и прогресс будут очищены в этом браузере. Перед началом можно скачать свои наблюдения.</div><button class="primary-button wide" data-action="reset">Начать заново</button><button class="text-button wide" data-action="journal">Сохранить текущий дневник</button>`,'НАЧАТЬ С ЧИСТОГО ЛИСТА'),reset,
 'quiz-start':()=>{ui.quiz=0;ui.quizAnswers=[];ui.quizFeedback=null;quizDialog();},
 'quiz-answer':b=>{if(ui.quizFeedback!==null)return;ui.quizFeedback=Number(b.dataset.index);ui.quizAnswers[ui.quiz]=ui.quizFeedback;quizDialog();refocus('[data-action="quiz-next"]');},
 'quiz-next':()=>{if(ui.quizFeedback===null)return;if(ui.quiz===2)quizResult();else{ui.quiz++;ui.quizFeedback=null;quizDialog();}}
};
function refocus(sel){$(sel)?.focus({preventScroll:true});}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const fn=actions[b.dataset.action];if(fn)fn(b);});
$('.brand').addEventListener('click',e=>{e.preventDefault();memory.started=false;persist();history.replaceState(null,'',location.pathname+location.search);render({focus:true});});
$('#overlay').addEventListener('close',()=>{if($('#overlay').dataset.kind==='species'){rerenderActivity();refocus('[data-action="species"][data-id="'+lastSpeciesId+'"]');}});
$('#overlay').addEventListener('click',e=>{if(e.target!==$('#overlay'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();});
document.addEventListener('keydown',e=>{if(!memory.started||$('#overlay').open||e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT','BUTTON','SUMMARY','A'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight'&&memory.current<6){e.preventDefault();go(memory.current+1);}if(e.key==='ArrowLeft'&&memory.current>0){e.preventDefault();go(memory.current-1);}});
window.addEventListener('hashchange',()=>{const match=location.hash.match(/^#stop-([1-7])$/);if(match)go(Number(match[1])-1);});
const match=location.hash.match(/^#stop-([1-7])$/);if(match){memory.started=true;memory.current=Number(match[1])-1;persist();}
hydrateIcons();render();
})();
