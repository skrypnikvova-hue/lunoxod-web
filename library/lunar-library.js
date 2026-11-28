/* lunar-library.js · оригинальная библиотека karusel-znaniy.
   Структура знания (перечень сфер и традиционных соответствий) сверена по справочникам
   life-moon.pp.ru, my-calend.ru, horoscopes.rambler.ru, geocult.ru как по перечням фактов;
   все формулировки оригинальные. Астрономия вычисляется отдельно; традиция помечена как традиция. */
(function(root){
"use strict";
var TAGS={start:'начинания',plan:'планирование',grow:'рост',money:'деньги',talk:'общение',law:'официальное',love:'любовь',sex:'близость',health:'здоровье',body:'тело',home:'дом',clean:'очищение',travel:'поездки',learn:'учёба',create:'творчество',rest:'отдых',food:'застолье',risk:'риск',cut:'волосы',garden:'сад',dream:'сны',release:'освобождение'};
var DAYS=[
[1,'Замысел','воздух','День чистого намерения: традиция советует замыслить и записать, а не начинать руками.',["plan","create"],["start","risk"]],
[2,'Первый росток','земля','День мягкого старта: поддержано то, что растёт медленно и требует заботы.',["start","grow","garden"],["risk","talk"]],
[3,'Огонь действия','огонь','День высокой энергии: силу традиция советует израсходовать в теле и саду, а не в начинаниях, спорах и сделках.',["body","garden","sex"],["start","money","law","rest","dream"]],
[4,'Выбор','вода','День развилки: советуют взвешивать и выбирать, не распыляясь на многое; дом, отдых и плановые финансы поддержаны.',["plan","home","money","rest","dream"],["start","talk","travel"]],
[5,'Плодородие','земля','День сытости и принципов: поддержаны застолье, сад, стрижка и нагрузка; новые дела, деньги, домашние работы и поездки традиция не советует.',["food","garden","cut","body"],["start","money","law","home","rest","travel","learn","create","dream"]],
[6,'Дыхание','воздух','День лёгкости и слова: поддержаны общение, учёба, творчество и сад; день пассивный, без перегрузок; стрижка не в почёте.',["talk","learn","create","garden"],["cut"]],
[7,'Слово','воздух','День силы слова: слова обретают силу и исполняются; поддержаны общение, начальство, сны и творчество; ложь, сплетни и стрижка противопоказаны.',["talk","law","dream","create"],["cut"]],
[8,'Огонь очищения','огонь','День трансформации и очищения: феникс сгорает и возрождается; поддержаны поездки, переезд, отдых, новые дела и очищение; застолье, алкоголь и споры противопоказаны.',["travel","rest","start","clean","release"],["food","risk"]],
[9,'Тень','вода','День осторожности и очищения: летучая мышь, иллюзии и обман; поддержаны рутина, спорт, сад, поездки и уборка; новые дела, деньги, споры и близость не в почёте.',["body","garden","travel","home"],["start","money","talk","law","food","sex","dream"]],
[10,'Род и дом','земля','День семьи и корней: фонтан энергии; поддержаны начинания, бизнес, дом, отдых и сад; поездки, стрижка и споры не в почёте; сны пусты.',["home","start","rest","money","garden"],["travel","cut","dream"]],
[11,'Энергия','огонь','Самый энергетичный день месяца: огненный меч и лабиринт; завершайте начатое, не начинайте новое; поддержаны поездки, отдых, сад, стрижка и сны; деньги и новые дела не в почёте.',["travel","rest","garden","cut","dream","body"],["start","money","law"]],
[12,'Милосердие','вода','День милосердия и любви: чаша Грааля и сердце; пассивный день молитвы, созерцания и добрых дел; новые дела, деньги, поездки и споры противопоказаны; сны вещие.',["dream","garden","talk","cut"],["start","money","law","travel","food","home","create","learn"]],
[13,'Обновление','вода','Магический день колеса и кармы: возвращение прошлого и очищение; поддержаны общение, коллективная работа, творчество, учёба и сад; крупные начинания, переезд, поездки и споры противопоказаны.',["talk","create","learn","garden","money"],["start","home","travel"]],
[14,'Призыв','огонь','День трубы и призыва: мощная энергия требует выхода в дело; поддержаны начинания, бизнес, деньги, творчество и поездки; отдых, алкоголь и сны не в почёте; магия запрещена.',["create","talk","start","money","travel"],["rest","dream","food"]],
[15,'Искушение','огонь','День искушения и усмирения: змей-искуситель, тёмный день Гекаты; пост, уединение и внутреннее очищение; поддержаны дом и сад; новые дела, деньги, застолье, близость и споры противопоказаны.',["home","garden","clean","release"],["start","money","food","talk","law","sex","dream","travel","cut"]],
[16,'Бабочка','воздух','День лёгкости и любви: поддержаны нежность, общение, мягкое творчество.',["love","talk","create"],["body","clean"]],
[17,'Радость','огонь','День праздника и близости: поддержаны застолье, любовь, путешествия.',["food","love","travel","sex"],["law","clean"]],
[18,'Зеркало','вода','День самопознания: традиция советует смотреть внутрь, а не спорить с миром.',["dream","rest","plan"],["talk","risk"]],
[19,'Освобождение','огонь','День снятия оков: поддержаны отказ от зависимостей и генеральная уборка.',["release","clean","health"],["start","food"]],
[20,'Преображение','огонь','День сильной воли: поддержаны решительные перемены и физическая работа.',["start","body","release"],["rest","love"]],
[21,'Смелость','огонь','День храбрых шагов: традиция поддерживает начинания и публичность.',["start","create","talk"],["dream","rest"]],
[22,'Мудрость','земля','День знания и тела: поддержаны учёба, здоровье, работа с информацией.',["learn","health","body"],["risk","money"]],
[23,'Защита','огонь','День обороны дома: поддержаны уборка, ремонт, забота о безопасности.',["home","clean","body"],["travel","love"]],
[24,'Пробуждение','земля','День телесной силы: поддержаны спорт, сад, ремонт, забота о теле.',["body","garden","home"],["dream","rest"]],
[25,'Созерцание','вода','День тихого взгляда: традиция поддерживает сны, медитацию, планирование.',["dream","rest","plan"],["start","talk"]],
[26,'Пост','земля','День умеренности: поддержаны диета, очищение, отказ от лишнего.',["release","clean","health"],["food","risk"]],
[27,'Озарение','вода','День интуиции: поддержаны творчество, сны, тихая учёба.',["create","dream","learn"],["money","law"]],
[28,'Свет','воздух','День ясности и роста: поддержаны начинания, переговоры, посадки.',["start","talk","garden","grow"],["release","clean"]],
[29,'Тишина','вода','День паузы: традиция советует не начинать и не спорить, а завершать и отдыхать.',["rest","release","clean"],["start","talk","risk"]],
[30,'Прощение','вода','День завершения круга: поддержаны прощение, благодарность, лёгкое очищение.',["release","rest","love"],["start","money"]]
];
var PHASES=[
['Новолуние',['plan','release','rest'],['start','risk'],2],
['Растущий серп',['start','grow','plan'],['release','clean'],3],
['Первая четверть',['start','body','grow'],['rest','release'],4],
['Растущая Луна',['grow','money','start'],['clean','release'],4],
['Полнолуние',['create','love','grow'],['risk','law','cut'],5],
['Убывающая Луна',['release','clean','health'],['start','grow'],3],
['Последняя четверть',['clean','release','home'],['start','money'],2],
['Убывающий серп',['rest','release','dream'],['start','risk','grow'],1]
];
var SIGNS=[
['Овен','огонь',['start','body','risk'],['rest','love'],'импульс и смелость'],
['Телец','земля',['money','home','food','garden'],['risk','travel'],'устойчивость и ресурс'],
['Близнецы','воздух',['talk','learn','travel'],['home','body'],'связи и информация'],
['Рак','вода',['home','love','food','dream'],['law','risk'],'забота и корни'],
['Лев','огонь',['create','love','start','talk'],['clean','release'],'сияние и щедрость'],
['Дева','земля',['health','clean','learn','home'],['create','risk'],'порядок и польза'],
['Весы','воздух',['love','talk','law','create'],['body','clean'],'гармония и союз'],
['Скорпион','вода',['release','sex','health','money'],['start','food'],'глубина и трансформация'],
['Стрелец','огонь',['travel','learn','law','start'],['home','clean'],'горизонт и смысл'],
['Козерог','земля',['money','law','home','body'],['love','rest'],'структура и цель'],
['Водолей','воздух',['create','talk','learn','travel'],['food','home'],'свобода и идея'],
['Рыбы','вода',['dream','create','rest','love'],['law','money','start'],'интуиция и сострадание']
];
var SPHERES=[
['begin','Начинания','🌱',['start','plan'],'growth'],
['talk','Общение','💬',['talk'],'neutral'],
['business','Бизнес','📈',['start','money','grow'],'growth'],
['money','Денежные операции','💳',['money'],'growth'],
['boss','Начальство и налоги','👑',['law','money'],'neutral'],
['jobchange','Смена работы','🔄',['start','risk'],'growth'],
['realty','Недвижимость','🏠',['home','money'],'neutral'],
['create','Творчество','💡',['create'],'growth'],
['science','Наука','🔬',['learn'],'growth'],
['art','Искусство','🎨',['create'],'growth'],
['study','Обучение и экзамены','📚',['learn'],'growth'],
['travel','Путешествия','✈️',['travel'],'growth'],
['rest','Отдых','🛋️',['rest'],'release'],
['feast','Застолье','🍽️',['food'],'neutral'],
['alcohol','Алкоголь','🍸',['food','risk'],'release'],
['argue','Споры и выяснения','⚡',['talk','risk'],'release'],
['sex','Близость','❤️',['sex','love'],'growth'],
['marriage','Бракосочетание','💍',['love','law'],'growth'],
['conceive','Зачатие','🌟',['sex','body'],'growth'],
['sport','Физическая нагрузка','🏃',['body','health'],'growth'],
['home','Домашние дела','🔧',['home','clean'],'neutral'],
['dreams','Сны','🛌',['dream'],'release'],
['hair','Стрижка и волосы','✂️',['cut','body'],'growth'],
['garden','Сад и огород','🌿',['garden','grow'],'growth'],
['health','Здоровье и процедуры','🩺',['health','body'],'neutral'],
['diet','Диеты и очищение','🥗',['release','clean'],'release'],
['shopping','Покупки','🛍️',['money','home'],'neutral'],
['nego','Переговоры','🤝',['talk','law'],'neutral'],
['invest','Инвестиции','📊',['money','risk'],'growth'],
['debt','Кредиты и долги','🧾',['money','release'],'release'],
['move','Переезд','📦',['travel','home'],'neutral'],
['repair','Ремонт','🛠️',['home','clean'],'neutral'],
['declutter','Уборка и расхламление','🧹',['clean','release'],'release'],
['meditate','Медитации и практики','🧘',['dream','rest'],'release'],
['affirm','Аффирмации и планы','✨',['plan','create'],'growth'],
['compete','Спорт-соревнования','🏆',['body','risk'],'growth'],
['kids','Общение с детьми','🧸',['love','talk'],'neutral'],
['selfcare','Уход за собой','🛁',['cut','body','health'],'neutral']
];
function overlap(a,b){var n=0;for(var i=0;i<a.length;i++)if(b.indexOf(a[i])>=0)n++;return n;}
function verdict(sphere,day,phase,sign){
 var s=0;
 s+=2*overlap(sphere[3],phase[1])-2*overlap(sphere[3],phase[2]);
 s+=overlap(sphere[3],sign[2])-overlap(sphere[3],sign[3]);
 s+=overlap(sphere[3],day[4])-overlap(sphere[3],day[5]);
 var level=s>=4?3:(s>=1?2:(s>=-1?1:0));
 return {score:s,level:level,label:['неблагоприятно','осторожно','нейтрально','благоприятно'][level]};
}
function why(sphere,day,phase,sign){
 return 'Фаза «'+phase[0]+'» по традиции поддерживает '+phase[1].map(function(t){return TAGS[t];}).join(', ')+
  '; знак '+sign[0]+' добавляет акцент «'+sign[4]+'»; '+day[0]+'-й лунный день («'+day[1]+'») советует: '+day[3]+
  ' Оценка относится к традиции, а не к науке; астрономические величины считаются отдельно.';
}
function bestDays(sphere,phase,sign){
 var arr=[];for(var d=0;d<30;d++){arr.push([d+1,verdict(sphere,DAYS[d],phase,sign).score]);}
 arr.sort(function(a,b){return b[1]-a[1];});return arr.slice(0,3).map(function(x){return x[0];});
}
var LIB={meta:{version:'1.0',provenance:'структура сверена по life-moon.pp.ru / my-calend.ru / horoscopes.rambler.ru / geocult.ru как по перечням фактов и традиционных соответствий; тексты оригинальные karusel-znaniy; традиция помечена как традиция, астрономия вычисляется отдельно'},
 tags:TAGS,
 days:DAYS.map(function(d){return {n:d[0],symbol:d[1],element:d[2],tradition:d[3],favor:d[4],avoid:d[5]};}),
 phases:PHASES.map(function(p){return {name:p[0],favor:p[1],avoid:p[2],energy:p[3]};}),
 signs:SIGNS.map(function(s){return {name:s[0],element:s[1],favor:s[2],avoid:s[3],note:s[4]};}),
 spheres:SPHERES.map(function(s){return {id:s[0],name:s[1],icon:s[2],tags:s[3],base:s[4]};}),
 verdict:function(si,di,pi,gi){return verdict(SPHERES[si],DAYS[di],PHASES[pi],SIGNS[gi]);},
 why:function(si,di,pi,gi){return why(SPHERES[si],DAYS[di],PHASES[pi],SIGNS[gi]);},
 bestDays:function(si,pi,gi){return bestDays(SPHERES[si],PHASES[pi],SIGNS[gi]);}
};
if(typeof module!=='undefined')module.exports=LIB;else root.LunarLibrary=LIB;
})(typeof window!=='undefined'?window:this);