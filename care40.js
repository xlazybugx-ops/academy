const sports54={
 court:[['Солнечный двор',0],['Лунный сад',20],['Ледяной дворец',25]],
 orb:[['Пламя дракона',0],['Звёздная ночь',10],['Первый снег',15]]
};
function selected54(k){
 const m=room9(),i=m[k+'54'];
 return sports54[k][i]&&m.sports54?.[k+'-'+i]?i:0
}
function shop54(k){
 open11('furniture');shelf32.shop=true;pickShelf32(k);render()
}
function play54(k,i){
 if(k&&sports54[k]?.[i]&&room9().sports54?.[k+'-'+i]){room9()[k+'54']=i;save()}
 open11('care');document.querySelector('.play54')?.click()
}
function preview54(x){
 const img=k=>'assets/court/'+k+(x.k===k?x.i:selected54(k))+'.webp';
 return {scene:'<div class="preview54" style="background-image:url('+img('court')+')"><img alt="" src="assets/court/hoop.webp"><img alt="" src="'+img('orb')+'"></div>'}
}
const baths46=[['Дубовая купель',0],['Морская ракушка',10],['Пруд с кувшинками',15],['Ледяной дворец',20],['Драконья корона',25]];
function tub46(i){
 const img='<img draggable="false" alt="" src="assets/bath/'+i+'.webp">';
 return '<div class="tub46" data-tub="'+i+'">'+img+'<div class="bather714">'+dragon8(db.pet6.type,false,{skin:room9().skin12})+'</div>'+img+'</div>'
}
function openBath46(i){
 const m=room9();
 if(baths46[i]&&(!i||m.baths46?.[i])){m.tub46=i;save()}
 if(m.sleep)return open11('care');
 open11('care');document.querySelector('.careDock49 .shower46')?.click()
}
(()=>{
 const lines49={
  hungry:["Животик урчит. Угостишь?","Чую яблочки! Давай перекусим?","У меня в животе целый оркестр!","Что у нас сегодня вкусного?","Можно мне кусочек?","Проголодался! Заглянем в «Еду»?","Хочу подкрепить свой огонёк!","Ур-р-р… Это мой животик!","Пора перекусить. Чем угостишь?","Я уже облизываюсь!","Есть что похрустеть?","Лапки сами тянутся к булочке.","Я бы сейчас съел целое яблоко!","А ягодки остались?","У меня обед по расписанию живота.","Слышишь гром? Это я голодный.","Уже иду на запах!","Кто тут раздаёт булочки?","Мой нос нашёл что-то вкусное.","Перекусим вместе?"],
  full:["Спасибо, я уже сыт!","Даже ягодка не поместится!","Ох, животик полный. Поиграем?","Я наелся. Погладишь меня?","Прибережём на завтра, ладно?","Спасибо! Мой животик доволен.","Фух, ещё кусочек — и я шарик!","Я сыт по самые ушки!","Сейчас не хочу, спасибо!","Вкусно пахнет, но я уже сыт.","Я наелся. Может, лучше в мяч?","Оставим на потом. Я сыт!","Даже крошке придётся постоять.","Спасибо, хватит. Я уже круглый!","Пусть яблочко подождёт.","Ой, пуговицы трещат!","Я бы рад, да места нет.","На сегодня с едой всё!","Я сыт. Посидим рядышком?","Нет, спасибо. Лучше за ушком почеши!"],
  fed:["Спасибо! Как же вкусно!","Наелся. Слышишь, как я мурчу?","М-м-м! Вот теперь я сыт!","Спасибо за угощение!","Ух, сколько сил! Я наелся.","Мой огонёк снова яркий!","Вот это обед! Спасибо!","Сыт и счастлив. А ты?","Животик больше не урчит!","Последний кусочек был чудесный!","Вот теперь можно и полетать!","У меня внутри тепло-тепло.","Крошек не осталось. Я проверил!","Хвост просил передать спасибо.","Ох, до чего же хорошо!","Обед удался!","Сладко даже на носу.","Спасибо! Я чуть миску не вылизал.","Угощение — высший класс!","М-м-м, запомню этот вкус."],
  bite:["Хрум!","Ням-ням!","М-м-м!","Как вкусно!","Ух ты!","Вот это вкус!","Ам!","Прямо в ротик!","Ещё кусочек?","Угощай ещё!","Хвать!","Мягко и вкусно!","Ой, сок на носу!","Ещё капельку!","Чавк! Ой, простите.","Вкуснотища!","Распробовал!","Ароматно!","Ум-м-м!","Я готов к добавке!"],
  fav:["Моё любимое!","Вот это сюрприз!","Ой, обожаю!","Лучшее лакомство!","Как раз об этом и мечтал!","Вкуснее не бывает!","Ура, моя вкусняшка!","Люблю такое!","Аж хвост завилял!","От восторга искры летят!","Да-да, именно это!","Самое вкусное сегодня!","Вот за это я и люблю обед!","Ого, мой первый выбор!","Прямо праздник!","Ещё бы такого!","Вот оно, счастье!","Моя мечта на завтрак!","С этим вкусом ничто не сравнится!","За такое я даже спою!"],
  wash:["Давай купаться!","Хочу устроить пенную бурю!","Пора помыть чешуйки!","Искупаемся? Я люблю пену!","Кажется, хвост запылился!","Хочу под тёплый душ!","Сделаем мне шапку из пены?","Пора смыть пыль с лапок!","Где моя губка? Пора мыться!","Буль-буль! Пойдём в ванну?","Пора отмыть кончик хвоста.","Ванна зовёт!","Устроим море в ванной?","Я готов пускать пузыри!","Лапы в пыли. Выручишь?","Сделаем пенную бороду?","Я уже придумал песню для душа.","Проверим, как пенится мыло?","Кто со мной плескаться?","Мне бы тёплой водички!"],
  clean:["Чисто и тепло! Спасибо!","Чешуйки блестят!","Фух, сухой до кончика хвоста!","Я пахну мылом и счастьем!","Какая мягкая у нас с тобой губка!","Ни одной пылинки!","Теперь я сверкаю!","Ух, как свежо!","Даже лапки сияют!","Спасибо! Обожаю тёплое полотенце.","До чего пушистое полотенце!","Пены больше нет. А была борода!","Скриплю от чистоты!","Я снова своего цвета!","Хвост чист. Проверено носом!","Как хорошо после ванны!","Всё, можно обниматься!","Чешуйки гладкие, как камушки.","Ни капли за ушами!","Блестю… то есть блещу!"],
  idle:["Погладь меня или поиграем!","Сыграем в мяч?","Почешешь за ушком?","А я уже соскучился!","Чем займёмся вместе?","Хочешь услышать, как я мурчу?","Мне с тобой хорошо!","Хвостик просит поиграть!","Погладишь меня по спинке?","Я готов ловить мяч!","Покажешь, как бросать мяч?","Сегодня я сторожу твой уют.","Угадай, о чём я мечтаю?","Мой хвост опять со мной спорит.","Давай немного побездельничаем.","У меня сегодня игривое настроение!","Хочешь, посижу рядом?","Я научился подмигивать во сне.","Давай устроим турнир!","А как дела у тебя?"],
  love:["Мур-р-р! Как приятно!","Ой, щекотно!","Вот тут, за ушком!","От ласки я прямо таю!","Как тепло у тебя под ладошкой!","Слышишь? Это я мурчу.","Обнимаю тебя хвостиком!","Кажется, я замурчал как котёнок!","У меня мурашки по чешуйкам!","Спасибо, мне так уютно!","Мурчу на всю комнату!","Как раз там и чесалось!","Вот за это я тебя и люблю.","Я сейчас свернусь клубочком.","Ещё бы минутку так…","Ой, лапки расслабились!","Тихонько урчу тебе на ушко.","Так хорошо, что глаза закрываются.","Лови тёплое «мур»!","Хочу обнять тебя в ответ!"],
  win:["Три попадания! Дай пять!","Все три! Ура!","Три попадания! Мы справились!","Есть третье! Мы команда!","Третий мяч в цели!","Три попадания! Ещё партию?","Три! У меня аж искры из носа!","Ура, поймали все три!","Три попадания! Вот это игра!","Три! Хлопнем лапками!","Три! Победный рык!","Победа! Хвостом салютую!","Третий в цель! Обнимемся?","Все три! Я даже подпрыгнул.","Готово! Мы чемпионы!","Есть тройка! Ещё сыграем?","Три! Какой меткий финал!","Победа за нами!","Ура! Третий точно в цель!","Три попадания в копилку!"],
  miss:["Почти!","Ещё чуть-чуть!","Мячик шустрый!","Попробуем ещё!","Ух, пролетел!","Чуть мимо!","Лови момент!","Мяч ускакал!","Не спеши!","Я за тебя болею!","Мимо на усик!","Ускользнул!","Мяч решил погулять.","Ещё попытка!","Бывает!","Мы почти у цели!","Эх, хитрый мяч!","Следующий наш!","Чуть-чуть не хватило!","Ловим ритм!"],
  hit:["Попадание!","Есть!","Точно в цель!","Ура, поймали!","Отличный бросок!","Вот так!","Прямо в точку!","Ловко!","Получилось!","Здорово!","Красиво!","Прямо в яблочко!","Есть очко!","Чётко!","Супер!","Браво!","Лапки вверх!","Мяч на месте!","Отлично!","Так держать!"],
  bed:["Мне нужна кроватка.","Негде свернуться клубочком.","Где моя кроватка?","Хочу спать в кроватке.","Поставим мне кроватку?","Зеваю… А кроватки пока нет.","Хвостику нужна кроватка.","Мечтаю о мягкой кроватке.","Давай найдём кроватку!","Спать бы… Нужна кроватка!","Мне бы мягкую постель.","А куда положить хвост на ночь?","Кровать нужна даже храбрецу.","Где я буду видеть сны?","Пора поставить кроватку.","Я бы прилёг. На что бы?","Лапки устали. Найдём кроватку?","Сон уже пришёл. А кровать?","Хочу кроватку у окошка.","Без кровати на полу жёстко."]
 };
 const jokes50={
  hungry:["Палец вижу. Вилку нет.","Кто там жуёт за кадром?","Заело кнопку? А я бы заел булочкой.","Официант! Я заказывал еду без стука.","Мой обед застрял по ту сторону стекла."],
  full:["Кнопка «Сыт». Угадай, что она значит.","Ещё булочка, и придётся повернуть экран.","Второй желудок в обновление не вошёл.","Нажми на свой живот. Теперь мы квиты.","Я уже сыт. Это у тебя палец голодный."],
  fed:["Титры после обеда будут? Я бы полежал.","Чек отправить на экран или съешь тут?","Я поел. Теперь твоя очередь мыть экран.","Кто рисовал булку? Позови, я обниму.","Вот и всё кино. Крошки после титров."],
  bite:["Дай прожевать хотя бы эту строчку!","Субтитры с полным ртом писать трудно.","Ты жмёшь быстрее, чем я чавкаю.","Не тряси стол! Да, вот этот экран.","Хрустит еда. Стекло пока цело."],
  fav:["Зажми и скопируй. Вдруг получится две?","Запиши пароль от кухни. Я отвернусь.","А где тут кнопка «Есть всегда»?","Вот это сохрани. Остальное я уже съел.","Можно такой же вкус на заставку?"],
  wash:["Вода у меня. Отпечатки у тебя.","Ты стучишь в ванную? Какая вежливость!","Если экран запотеет, я тут ни при чём.","Душ включу я. Телефон в воду не надо!","Убавь стук. Я тут пою!"],
  clean:["Я чистый. А с твоей стороны стекла?","Нашёл пятно! А, это твой палец.","Пиксели вымыты, разложены по местам.","Вытри экран. Хочу увидеть, кто меня мыл.","Я помылся, а ты опять лапаешь портрет!"],
  idle:["У тебя там тоже кто-то тыкает в потолок?","Мама, я в телевизоре! В маленьком!","Я тут живу. А ты где сохраняешься?","Вижу палец. Представь нас хотя бы.","Тук-тук! Кто там? Опять ты."],
  love:["У тебя режим «ласка» или «дятел»?","У меня уже чешуя на той стороне экрана!","Я дракон. Кнопка лифта этажом ниже.","Теперь моя очередь. Подставляй лоб.","За массаж пять звёзд. За тишину одну."],
  win:["Всё, ты прошёл мяч. Теперь пройди мимо.","Аплодисменты! Одним пальцем? Смело.","А кубок у кого? Я за стеклом застрял.","Судья просит вернуть ему кнопку.","Вызывайте босса! Только пусть снимет тапки."],
  miss:["В меня попадаешь прекрасно. Теперь в цель.","Экран большой. Зачем всё время в меня?","Мяч вышел из игры. Я бы тоже, но лапы.","Промах записан. Шучу, я съел протокол.","Может, цель подвинуть под твой палец?"],
  hit:["Ты попал! Зачем добивать экран?","Повтор по телевизору. Ой, это опять ты.","Мяч в цели. Палец у меня в кадре.","У судьи завис свисток. Пи-и-и!","Я видел! Я тут на весь экран!"],
  bed:["Ты стучишь, а кровать сама не соберётся.","Спать на кнопке? Она же «Домой»!","У тебя подушка. У меня строка меню.","Я пробовал спать в облачке. Там буквы.","Тихо! Я почти уснул между пикселями."]
 };
 const decks49={};
 function draw49(key,bank=lines49){
  const deck=decks49[(bank===lines49?"normal:":"joke:")+key]??={left:[]};
  if(!deck.left.length){
   deck.left=[...bank[key]];
   for(let i=deck.left.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck.left[i],deck.left[j]]=[deck.left[j],deck.left[i]]
   }
   if(deck.left.at(-1)===deck.last)deck.left.reverse()
  }
  return deck.last=deck.left.pop()
 }
 let restUntil=0;
 const quips56={
  tease56:[
   "Ты меня гладишь или ищешь потайную дверцу?",
   "Ещё кружок, и на спине будет велодорожка.",
   "Мои чешуйки уже видят своё отражение.",
   "Сдаётся мне, утюг сегодня выходной.",
   "А подушка в курсе, что у неё выходной?",
   "Если найдёшь молнию, не расстёгивай!",
   "Кругом чисто. Можно сдавать меня маме.",
   "Итак, сотый круг. Палец по-прежнему лидирует.",
   "У меня на спине уже пробор.",
   "Где-то грустит один неглаженый кот.",
   "Скоро с меня даже дождь будет соскальзывать.",
   "Ты по карте ходишь? Тут мы уже были.",
   "Я загадал перерыв. Видимо, надо было вслух.",
   "Если это азбука Морзе, я понял только «мур».",
   "Моя левая щека переезжает направо.",
   "Зеркало можешь убрать. Смотри в мой лоб.",
   "На этом месте раньше был гребешок.",
   "Пожалуй, закажу табличку «Свежевыглажено».",
   "Палец у тебя на батарейках или на каше?",
   "Мурчалка греется. Есть запасная?",
   "Хвост притворился шнурком. Хитрый.",
   "С такой полировкой меня примут за кубок.",
   "Ты точно уверена, что лампа с джинном здесь?",
   "Ушки сложились. Теперь я конверт.",
   "Скоро придётся выдавать тебе права на массаж.",
   "Если я засияю ярче, выключай люстру.",
   "Моя спина голосует за каникулы. Единогласно!"
  ],
  snap56:[
   "Всё! Кнопку «Стоп» я нашёл у себя во рту.",
   "Эй, за стеклом! Палец с экрана. Я на обед!",
   "Разработчики, спасибо за зубы. Пригодились!",
   "Всё, я съел инструкцию «Погладь меня».",
   "Две минуты! Кто тут у кого питомец?",
   "Сценарист написал «мур». Я исправил на «кусь».",
   "Так, палец, выйди из игры. Нам надо поговорить.",
   "Титры! В главной роли — палец. Я тут так, коврик.",
   "Всё. Пиксели с моей спины соберёшь сама!",
   "Алло, поддержка? Ваш игрок заел!",
   "Игра сохранена. Дракон спасён. От тебя.",
   "Убираю палец из кадра. Зубами. Мотор!",
   "Я прочитал код. Дальше мне можно кусаться!",
   "Хватит! У меня даже кнопка «Назад» чешется.",
   "Всё, меняю пароль. Подсказка — «Отстань».",
   "Художник! Рисуй дверь. Я ухожу на перерыв.",
   "Ещё круг? А вот и нет. У меня права админа.",
   "Две минуты по стеклу. А отпечатки кто сотрёт?",
   "Внимание! Доступ к пузику закрыт драконом.",
   "Достижение «Достала дракона» открыто!",
   "Всё, палец в бане! На полминуты.",
   "Я тут главный босс. И я нажал паузу!",
   "Экран твой. Спина моя. Перерыв!",
   "Всё, кончились реплики. Остались спецэффекты!",
   "Ты дочитала до конца игры в поглаживания. Кусь!",
   "Выхожу из роли. Где мой дублёр?!",
   "Тест экрана пройден. Терпение дракона — нет!"
  ]
 };
 const prior=daily8;
 let dispose=()=>{};
 daily8=function(){
  dispose();dispose=()=>{};
  if(focus11!=='care'||db.pet6.type==null||!age63()||room9().sleep)return prior();
  focus11='home';
  try{prior()}finally{focus11='care'}
  const v=document.getElementById('view'),pet=db.pet6,model=v.querySelector('.model8'),list=v.querySelector('.list8');
  v.dataset.page='care';
  const home=v.querySelector('.hud7 button');
  home.hidden=false;
  home.nextElementSibling.after(home);
  sound62.play('hello');
  const dressed=model.innerHTML,src=i=>'assets/care/'+i+'.webp';
  const state=pet.care40?.day===today?pet.care40:(pet.care40={day:today,bites:0});
  const kitchen=kitchen58(pet,state),full=kitchen.full;
  const names=['Яблоко','Ягоды','Булочка','Губка','Душ','Полотенце','Ласка','Мяч','Сон'];
  const hint=document.createElement('div');
  hint.className='hint40';hint.role='status';v.append(hint);
  let topic='',lastTarget='',taps=[],until=0;
  function line(key){
   delete hint.dataset.joke;topic=key;hint.dataset.topic=key;
   return draw49(key)
  }
  // Count discrete presses only. Never count pointer movement or tool drags.
  function burst(target){
   const now=performance.now();
   if(lastTarget!==target){lastTarget=target;taps=[];until=0}
   if(now<until&&hint.dataset.joke===topic)return true;
   taps=taps.filter(t=>now-t<1500);
   taps.push(now);
   if(taps.length<(target==='pet'?4:5)||!topic)return false;
   taps=[];until=now+2400;
   hint.dataset.joke=topic;hint.textContent=draw49(topic,jokes50);
   return true
  }
  hint.onclick=()=>{if(topic)burst('bubble:'+topic)};
  const space=model.closest('.space9');
  space.replaceChildren(model);space.removeAttribute('data-bed');
  let mode,step,selected,ignoreRelease=false,cleanup=()=>{};
  // Refresh open meal controls when a meal boundary passes, without resetting a recipe.
  let lastMeal=kitchen.data.slot;
  const refreshMeal=()=>{
   if(!v.contains(model)||document.hidden||!currentDay26())return;
   kitchen.sync();
   if(lastMeal===kitchen.data.slot)return;
   lastMeal=kitchen.data.slot;save();
   if(mode==='main')main();
   if(mode==='eat'&&!v.querySelector('.kitchen58'))food()
  };
  const mealClock=setInterval(refreshMeal,30000);
  document.addEventListener('visibilitychange',refreshMeal);
  dispose=()=>{clearInterval(mealClock);document.removeEventListener('visibilitychange',refreshMeal);cleanup()};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function button(i,label,action,aria=label){
   const b=document.createElement('button');
   b.setAttribute('aria-label',aria);
   if(i!=null)b.innerHTML='<img draggable="false" alt="" src="'+src(i)+'">';
   b.append(label);b.onclick=action;(list.querySelector('.dock27')||list).append(b);return b
  }
  function stage(next,msg){
   cleanup();cleanup=()=>{};
   if(next!=='main'){topic='';delete hint.dataset.topic}
   model.innerHTML=dressed;
   space.dataset.activity=next;
   space.classList.toggle('spa46',next==='bath');
   v.querySelectorAll('.ghost40,.arena46').forEach(e=>e.remove());
   hint.replaceChildren();
   mode=next;step=0;selected=null;
   list.replaceChildren();list.className=next==='main'?'list8':'list8 tools40';
   if(next==='main')list.innerHTML='<div class="dock27 careDock49"></div>';hint.textContent=msg;
   model.setAttribute('aria-label','Погладить дракончика');
   if(next!=='main')button(null,'‹ Назад',()=>main());
  }
  function main(msg){
   stage('main',msg||(line(!full()?'hungry':!state.clean?'wash':'idle')));
   button(0,full()?'Сыт':'Еда',()=>{
    if(!full())return food();
    if(topic!=='full'){lastTarget='';topic='full';}
    if(burst('full'))return;
    hint.textContent=line('full');
    const prep=document.createElement('button');prep.className='prep58';prep.textContent='Кухня и лавка';
    prep.onclick=e=>{e.stopPropagation();food()};hint.append(prep)
   },full()?'Сыт':'Еда · Покормить');
   button(4,'Душ',bath,'Душ').className='shower46';
   button(6,'Ласка',love);
   button(7,'Мяч',play,'Мяч').className='play54';
   list.querySelector('.careDock49 button').dataset.satiety=kitchen.sync()+'%';
   const active=layout24(room9().placed,pet.equipped),bed=beds29.some(id=>active[id]);
   const sleep=button(8,'Уложить спать',()=>{
    if(bed)return sleep9();
    hint.textContent=line('bed');
    sleep.lastChild.textContent='Выбрать кроватку ›';
    sleep.setAttribute('aria-label','Выбрать кроватку');
    sleep.onclick=()=>open11('furniture',1)
   });
   sleep.className='next27 sleep49';list.prepend(sleep);
   const icons=list.querySelectorAll('.careDock49 button');
   [full(),state.clean,state.love,state.play].forEach((done,i)=>{
    if(done){icons[i].classList.add('done49');icons[i].setAttribute('aria-description','Готово')}
   })
  }
  function effect(i,asset=src(i)){
   const fx=document.createElement('div');fx.className='fx40 item'+i;
   fx.innerHTML='<img src="'+asset+'" alt="">'+Array.from({length:7},(_,k)=>'<i style="--k:'+k+'"></i>').join('');
   model.append(fx);setTimeout(()=>fx.remove(),850);
   if(i===0&&!reduced){
    const food=fx.firstChild,svg=model.querySelector('svg[data-model]'),r=model.getBoundingClientRect();
    const [x,y]=portraits63[pet.type].slice(4,6);
    const target=new DOMPoint(x*2/3,y*2/3).matrixTransform(svg.getScreenCTM());
    const end='translate('+(target.x-r.left-r.width/2)+'px,'+(target.y-r.top-r.height*.53)+'px)';
    food.style.animation='none';
    food.animate([{transform:'translate(18%,55%) scale(.94)'},{transform:end+' scale(.44)',offset:.8},{transform:end+' scale(.08)',opacity:0}],{duration:380,fill:'forwards'})
   }
   if(i!==0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    model.animate([{scale:'1'},{scale:i===6?'1.05':'1.04 .94',offset:.45},{scale:'1'}],{duration:380});
  }
  function apply(i){
   if(mode!=='eat'||!kitchen.eat(i))return;
   sound62.play('yum');Life65.pulse('chew',1280,kitchen.liked(i));
   const reply=line(kitchen.liked(i)?'fav':full()?'fed':'bite');
   if(full())main(reply+' Следующий раз '+kitchen.next()+'.');
   else food(reply);
   effect(0,kitchen.src(i))
  }
  // Stroke time belongs to this visit. Only the daily completion flag is saved.
  const phrases55=[
   [350,['М-м-м…','Мур-р-р…','Вот так…']],
   [3000,['Ой, как хорошо!','Да-да, вот тут!','Почеши ещё за ушком…']],
   [7000,['Хорошо-о-о… Ещё чуточку!','Слышишь, как я мурчу?','У меня аж хвост завилял!']],
   [11000,['Сейчас растаю…','Ой, какие тёплые ладошки!','Я уже почти котёнок!']],
   [15000,['Спасибо! Мне так хорошо.','Спасибо, спасибо! Обнимаю хвостиком!','Мур-р! Спасибо за ласку!']],
   [20000,['Глаза сами закрываются…','Ещё чуть-чуть, и я усну…','Я сейчас замурчу во сне…']],
   [25000,['Хи-хи… Ты нашла мою щекотку!','Ой! У меня чешуйки хихикают!','Хи-хи! Это место боится щекотки!']],
   [30000,['Ой, щекотно! Давай потише.','Ха-ха! Нежнее, я весь щекотный!','Ой, лапки сами дёргаются!']],
   [36000,['Мурчу уже на два голоса!','Щекотка добралась до хвоста!']],
   [41000,['Уже наобнимались почти на неделю!','Ой, у меня уши сами шевелятся!']],
   [45000,['Теперь я самый гладкий дракон во дворе!','Ух, даже хвост блестит!']],
   [52000,['У тебя там запасная рука есть?','Ты случайно не тренируешься на массажиста?']],
   [57000,['А перерыв у нас будет?','Может, пора дать пальчику отдохнуть?']],
   ...Array.from({length:10},(_,i)=>[60000+i*6000,'tease56']),
   [120000,'snap56']
  ];
  let elapsed=0,phase=0,stroke=null,moved=false,lastHeart=0;
  let rig=null;const bond=Memory70.start(pet);
  function love(){
   if(Date.now()<restUntil){if(!model.querySelector('.bite56'))hint.textContent='Дай мне ещё немного отдохнуть.';return false}
   stage('love',bond.intro);
   topic='love';rig=affection63(model,pet.type,hint,reduced);
   model.setAttribute('aria-label','Погладь меня пальцем или клавишами со стрелками');
   cleanup=()=>{if(elapsed>=120000)elapsed=phase=lastHeart=0;rig?.destroy();rig=null;stroke=null;model.querySelectorAll('.heart55').forEach(n=>n.remove())};
   return true
  }
  function petFor(ms,x,y,area="head"){
   if(mode!=='love'||document.hidden||ms<=0)return;
   if(elapsed>=120000||!rig)return;
   bond.add(area,ms);elapsed+=ms;rig.move(elapsed,x,y,area);
   if(!reduced&&elapsed>=lastHeart){
    lastHeart=elapsed+1450;
    const heart=document.createElement('span');
    heart.className='heart55';heart.textContent='♥';heart.setAttribute('aria-hidden','true');
    heart.style.left=x*100+'%';heart.style.top=y*100+'%';model.append(heart);
    heart.animate([{opacity:0,transform:'translate(-50%,-70%) scale(.6)'},{opacity:1,offset:.24},{opacity:0,transform:'translate(-30%,-220%) scale(1.15)'}],{duration:860}).onfinish=()=>heart.remove()
   }
   if(elapsed<phrases55[phase][0])return;
   const [at,words]=phrases55[phase++];
   const phrase=typeof words==="string"?draw49(words,quips56):words[Math.floor(Math.random()*words.length)];
   if(at===15000){
    if(!state.love&&currentDay26()){state.love=true;bond.remember();save()}
    const done=list.querySelector('button');done.textContent='Готово ✓';done.removeAttribute('aria-label');
    if(!reduced)hint.animate([{opacity:.7},{opacity:1}],{duration:350})
   }
   if(at===120000){
    restUntil=Date.now()+30000;
    ignoreRelease=true;stroke=null;topic="";hint.textContent=phrase;
    rig.finish(()=>main(phrase));return
   }
   hint.textContent=at===11000?Memory70.traits[pet.type][2]:phrase
  }
  model.onclick=e=>{
   if(mode==='bath'||(ignoreRelease&&e.detail))return;
   if(mode==='main'||mode==='love'){
    if(moved&&e.detail)return;
    if(mode==='main'&&!love())return;
    if(!burst('pet')&&!phase)hint.textContent='Веди пальцем по мне, вот так — туда и обратно!';
   }else if(selected!==null)apply(selected)
  };
  model.onkeydown=e=>{
   if(['Enter',' '].includes(e.key)){e.preventDefault();model.click()}
   if(mode==='love'&&e.key.startsWith('Arrow')){e.preventDefault();petFor(e.repeat?40:140,.43,.48)}
  };
  function spot(e){
   if(rig)return rig.point(e);
   const r=model.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   const inside=((x-.35)/.27)**2+((y-.37)/.26)**2<=1||
    ((x-.44)/.31)**2+((y-.68)/.25)**2<=1||((x-.74)/.2)**2+((y-.74)/.17)**2<=1;
   return {x,y,inside,t:e.timeStamp,id:e.pointerId}
  }
  model.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   moved=false;ignoreRelease=mode==='bath';
   if(mode!=='main'&&mode!=='love')return;
   stroke=spot(e);model.setPointerCapture(e.pointerId)
  };
  model.onpointermove=e=>{
   if(!stroke||stroke.id!==e.pointerId)return;
   const a=stroke,b=spot(e),dt=b.t-a.t;
   stroke=b;
   if(!a.inside||!b.inside||dt<=0||dt>140)return;
   const distance=Math.hypot(b.x-a.x,b.y-a.y);
   if(distance<.002)return;
   if(mode==='main'){if(!love())return;stroke=spot(e);if(!stroke.inside)return}
   moved=true;petFor(Math.min(dt,distance*3800),stroke.x,stroke.y,stroke.area)
  };
  model.onpointerup=model.onpointercancel=model.onlostpointercapture=e=>{
   if(stroke?.id===e.pointerId)stroke=null
  };
  function tool(i,rack){
   let dragged=false;
   const b=document.createElement('button');
   b.setAttribute('aria-description','Сытость +'+kitchen.value(i)+'%, в запасе '+kitchen.data.stock[i]);
   b.innerHTML=kitchen.image(i)+(kitchen.liked(i)?'<i aria-hidden="true">♥</i>':'')+'<span>'+kitchen.names[i]+'</span><small aria-hidden="true">+'+kitchen.value(i)+'% · ×'+kitchen.data.stock[i]+'</small>';
   rack.append(b);
   b.onclick=event=>{
    if(dragged&&event.detail)return;
    topic='';delete hint.dataset.topic;selected=i;Life65.pulse('taste',650);
    list.querySelectorAll('button').forEach(x=>x.classList.toggle('chosen40',x===b));
    hint.textContent=kitchen.names[i]+' · Теперь коснись дракончика';
    model.setAttribute('aria-label','Угостить · '+kitchen.names[i])
   };
   b.onpointerdown=e=>{
    if(!e.isPrimary)return;dragged=false;
    b.setPointerCapture(e.pointerId);
    const ghost=new Image();ghost.src=kitchen.src(i);ghost.className='ghost40';
    b.onpointermove=a=>{
     if(!ghost.isConnected&&Math.hypot(a.clientX-e.clientX,a.clientY-e.clientY)<8)return;
     v.append(ghost);ghost.style.left=a.clientX+'px';ghost.style.top=a.clientY+'px'
    };
    b.onlostpointercapture=()=>{ghost.remove();b.onpointermove=null};
    b.onpointercancel=()=>ghost.remove();
    b.onpointerup=a=>{
     const r=model.getBoundingClientRect();
     if(ghost.isConnected&&a.clientX>=r.left&&a.clientX<=r.right&&a.clientY>=r.top&&a.clientY<=r.bottom){
      ghost.remove();b.click();apply(i);
      dragged=true;
     }
    }
   }
  }
  function food(message){
   const k=kitchen;
   stage('eat',message||(full()?'Я сыт! Можно приготовить на потом.':'Люблю '+['яблоки','ягоды','хлопья','молоко','мёд','тыкву'][k.fav]+'! Перетащи еду ко мне.'));
   cleanup=k.clear;
   list.className='list8 pantry58';
   const back=list.querySelector('button');
   const rack=document.createElement('div');rack.className='rack58';
   list.insertAdjacentHTML('afterbegin',k.meter());
   list.insertBefore(rack,back);
   const stock=[6,7,8,9,10,11,0,1,12,3,4,5,2].filter(i=>k.data.stock[i]);
   let page=0;
   function show(){
    rack.replaceChildren();
    for(const i of stock.slice(page,page+3))tool(i,rack);
    if(stock.length>3){
     const more=document.createElement('button');more.textContent='›';more.setAttribute('aria-label','Ещё еда');
     more.onclick=()=>{page=page+3>=stock.length?0:page+3;selected=null;model.setAttribute('aria-label','Выбери еду');hint.textContent='Выбери угощение и перетащи ко мне.';show()};rack.append(more)
    }
   }
   if(!full())show();else rack.remove();
   model.setAttribute('aria-label',full()?'Дракон сыт':'Выбери еду');
   button(null,'Кухня',()=>k.cook(v,()=>food(),i=>{food();apply(i)}));
   button(null,'Лавка',()=>k.shop(v,()=>food()))
  }
  function bath(){
   stage('bath','');
   const m=room9(),owned=baths46.map((_,i)=>i).filter(i=>!i||m.baths46?.[i]);
   let tub=owned.includes(m.tub46)?m.tub46:0;
   let time=0,last=0,pointer=null,anchor,foam,toolImage,drops;
   const duration=[2400,2200,2000];
   const progress=document.createElement('progress');progress.max=1;progress.setAttribute('aria-label','Готовность');
   const title=document.createElement('span');hint.append(title,progress);
   const use=button(3,'Губка',()=>model.focus({preventScroll:true}));
   use.style.touchAction='none';use.style.userSelect='none';
   const change=button(null,'',()=>{
    tub=owned[(owned.indexOf(tub)+1)%owned.length];m.tub46=tub;save();
    model.querySelector('.tub46').outerHTML=tub46(tub);
    change.textContent='↻ '+baths46[tub][0]
    change.setAttribute('aria-label','Сменить ванну · '+change.textContent)
   });
   change.textContent='↻ '+baths46[tub][0];change.hidden=owned.length<2;
    change.setAttribute('aria-label','Сменить ванну · '+change.textContent)
   if(owned.length<5)button(null,'Ванны',()=>{
    stop();open11('furniture');shelf32.shop=true;pickShelf32('bath');render()
   },'Магазин ванн');
   model.innerHTML=tub46(tub)+'<div class="suds46"></div><div class="rain46"></div>';
   foam=model.querySelector('.suds46');drops=model.querySelector('.rain46');
   for(let j=0;j<28;j++){
    const dot=document.createElement('i');
    dot.style.cssText='left:'+(23+(j*17)%45)+'%;top:'+(51+(j*j*3+j*5)%17)+'%;width:'+(8+j%6)+'%';
    foam.append(dot)
   }
   function show(){
    const t=time/duration[step];progress.value=t;
    const total=Math.round(28*(step===0?t:step===1?1-t:0));
    [...foam.children].forEach((el,j)=>el.hidden=j>=total);
    drops.style.opacity=step===2?1-t:0;
    if(toolImage&&anchor){
     toolImage.style.left=anchor.x*100+'%';
     toolImage.style.top=anchor.y*100+'%'
    }
   }
   function guide(){
    const name=names[3+step];
    use.innerHTML='<img alt="" src="'+src(3+step)+'">'+name;
    use.setAttribute('aria-label',name);
    model.setAttribute('aria-label',name+' · води пальцем или стрелками');
    title.textContent=(step+1)+'/3 · '+['Намыль меня губкой','Смой пену душем','Вытри меня полотенцем'][step]+'. Води пальцем по мне!';
    show()
   }
   function hideTool(){
    toolImage?.remove();toolImage=null;anchor=null;last=0;
    model.classList.remove('rinsing46')
   }
   function stop(){
    pointer=null;hideTool()
   }
   function point(e){
    const r=model.getBoundingClientRect();
    return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}
   }
   function drawAt(p){
    if(!toolImage){
     toolImage=document.createElement('div');toolImage.className='brush46';
     toolImage.innerHTML='<img alt="" src="'+src(3+step)+'">';
     if(step===1){model.classList.add('rinsing46');toolImage.append(document.createElement('i'))}
     model.append(toolImage)
    }
    anchor=p;show()
   }
   function stroke(p,stamp){
    if(!model.isConnected||document.hidden||mode!=='bath'){stop();return}
    if(p.x<.08||p.x>.94||p.y<.14||p.y>.79){hideTool();return}
    // Credit only intervals between successive strokes. A pause cannot be banked.
    if(anchor){
     const dt=stamp-last,distance=Math.hypot(p.x-anchor.x,p.y-anchor.y);
     if(distance<.002)return;
     if(dt>0&&dt<=100){
      time+=Math.min(dt,distance*4500);
      Life65.pulse(['soap','rinse','dry'][step],420,p.x)
     }
    }
    last=stamp;drawAt(p);
    if(time>=duration[step]){
     stop();time=0;
     if(++step===3){state.clean=true;save();sound62.play('splash');Life65.pulse('fresh',1400);main(line('clean'))}
     else guide()
    }
   }
   function down(e){
    if(!e.isPrimary||e.button!==0||pointer!==null)return;
    stop();pointer=e.pointerId;ignoreRelease=true;
    e.currentTarget.setPointerCapture(pointer);
    stroke(point(e),e.timeStamp)
   }
   function move(e){if(pointer===e.pointerId)stroke(point(e),e.timeStamp)}
   function end(e){if(pointer===e.pointerId)stop()}
   function key(e){
    const delta={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];
    if(!delta||pointer!==null)return;
    e.preventDefault();
    const p=anchor||{x:.47,y:.5};
    stroke({x:Math.max(.18,Math.min(.82,p.x+delta[0])),y:Math.max(.23,Math.min(.71,p.y+delta[1]))},e.timeStamp)
   }
   const events={pointerdown:down,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end,keydown:key};
   const controller=new AbortController(),opts={signal:controller.signal};
   for(const node of [model,use]){
    for(const [k,f] of Object.entries(events))node.addEventListener(k,f,opts);
    node.addEventListener('blur',()=>{if(pointer===null)hideTool()},opts)
   }
   window.addEventListener('blur',stop,opts);
   document.addEventListener('visibilitychange',stop,opts);
   cleanup=()=>{controller.abort();stop()};
   guide()
  }
  function play(){
   stage('play','');
   const arena=document.createElement('div');arena.className='arena46';
   arena.innerHTML='<div class="hoop46"></div><div class="lane46"></div><button class="shot46" aria-label="Бросить мяч"></button><div class="rim54"></div><div class="stars54" aria-hidden="true"></div>';
   space.append(arena);
   const ball=arena.querySelector('button'),lane=arena.querySelector('.lane46'),stars=arena.querySelector('.stars54');
   const shoot=button(null,'Бросить',throwBall);
   let pos=-1,dir=1,frame,prev=performance.now(),flight=0,count=0,tries=0,hit=false,drag=null,streak=0;
   const say=msg=>hint.textContent=msg+' · '+count+'/3';
   say(reduced?'Стрелками в зелёную зону, затем «Бросить»':'Отпусти мяч в зелёной зоне или нажми «Бросить».');
   model.setAttribute('aria-label','Дракон болеет за тебя');
   const target=()=>reduced?0:[.14,.47,-.04][count];
   const center=()=>50+target()*38;
   function draw(){
    Life65.aim(pos);arena.style.setProperty('--aim',center()+'%');
    ball.style.left=(50+pos*38)+'%';ball.style.top='80%';
    ball.style.transform=reduced?'none':'rotate('+(pos*155)+'deg)';
    lane.classList.toggle('ready46',Math.abs(pos-target())<=.29);
    stars.textContent='★'.repeat(count)+'☆'.repeat(3-count)
   }
   function throwBall(){
    if(flight||mode!=='play'||drag!==null||!panel.hidden)return;
    tries++;Life65.pulse('flight',750,pos);flight=performance.now();hit=Math.abs(pos-target())<=.29;
    shoot.disabled=true;ball.disabled=true;
   }
   ball.onclick=throwBall;
   function move(e){
    const r=lane.getBoundingClientRect();
    pos=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)/.38));draw()
   }
   ball.onpointerdown=e=>{
    if(!e.isPrimary||flight||!panel.hidden)return;
    drag=e.pointerId;ball.setPointerCapture(drag)
   };
   ball.onpointermove=e=>{if(e.pointerId===drag)move(e)};
   ball.onpointerup=e=>{if(e.pointerId===drag){drag=null;throwBall()}};
   ball.onlostpointercapture=ball.onpointercancel=()=>{drag=null};
   if(reduced){
    for(const delta of [-1,1])button(null,delta<0?'←':'→',()=>{if(!flight){pos=Math.max(-1,Math.min(1,pos+delta*.25));draw()}},delta<0?'Влево':'Вправо');
    pos=-.75
   }
   const equipment=button(null,'Выбор',()=>{
    if(flight)return;
    panel.hidden=!panel.hidden;
    equipment.setAttribute('aria-expanded',String(!panel.hidden));
   },'Площадки и мячи');
   const panel=document.createElement('div');panel.className='kits54';panel.hidden=true;v.append(panel);
   function outfit(){
    space.style.setProperty('--court','url(assets/court/court'+selected54('court')+'.webp)');
    ball.style.setProperty('--ball','url(assets/court/orb'+selected54('orb')+'.webp)');
    panel.replaceChildren();
    for(const [k,items] of Object.entries(sports54)){
     const row=document.createElement('div');panel.append(row);
     items.forEach(([name,price],i)=>{
      const b=document.createElement('button'),owned=!i||room9().sports54?.[k+'-'+i];
      b.innerHTML='<img alt="" src="assets/court/'+k+i+'.webp">'+name+(owned?'':' · '+price+' мон.');
      b.setAttribute('aria-pressed',String(selected54(k)===i));
      b.onclick=()=>{
       if(!owned){shop54(k);pickShelf32(k,k+'-'+i);render();return}
       room9()[k+'54']=i;save();outfit()
      };
      row.append(b)
     })
    }
    const done=document.createElement('button');done.textContent='Играть';done.onclick=()=>equipment.click();panel.append(done)
   }
   outfit();
   function tick(now){
    if(mode!=='play'||!arena.isConnected)return;
    const dt=Math.min(40,now-prev);prev=now;
    if(flight){
     const t=Math.max(0,Math.min(1,(now-flight)/(reduced?150:750)));
     if(!reduced){
      const landing=hit?center():Math.max(9,Math.min(91,center()+Math.sign(pos-target())*30));
      ball.style.top=(80-45*t-35*Math.sin(Math.PI*t))+'%';
      ball.style.left=((50+pos*38)*(1-t)+landing*t)+'%';
      ball.style.transform='scale('+(1-.38*t)+') rotate('+(pos*155+330*t)+'deg)';
      ball.style.zIndex=hit&&t>.82?'2':'4';
     }
     if(t>=1){
      flight=0;ball.disabled=shoot.disabled=false;ball.style.zIndex='4';
      if(hit){
       count++;streak++;
       if(count===3){state.play=true;sound62.play('win');Life65.pulse('win',1400);kitchen.sync();save();main(line('win')+' Бросков: '+tries);return}
       Life65.pulse('basket',760);
       if(!reduced)model.querySelector('svg')?.animate([{transform:'translateY(0)'},{transform:'translateY(-10%)',offset:.46},{transform:'translateY(0)'}],{duration:560,easing:'ease-in-out'});
       say(streak>1?'Два подряд! Ещё один!':line('hit')+' Ещё раз')
      }else{streak=0;Life65.pulse('miss',900);say(line('miss')+' Целься в зелёную зону')}
      dir=tries%2?-1:1;pos=-dir*(reduced?.75:1);draw()
     }
    }else if(!reduced&&!document.hidden&&!drag&&panel.hidden){
     pos+=dir*dt/(1450-count*160);
     if(Math.abs(pos)>=1){pos=Math.sign(pos);dir*=-1}
     draw()
    }
    frame=requestAnimationFrame(tick)
   }
   cleanup=()=>{cancelAnimationFrame(frame);arena.remove();panel.remove();space.style.removeProperty('--court')};
   draw();frame=requestAnimationFrame(tick)
  }
  main()
 }
})();
