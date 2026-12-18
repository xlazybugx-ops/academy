// Each deck is shuffled separately. A prompt never marks work complete.
const helper51=(()=>{
 const lines={
 morning:'Доброе утро! Начнём вместе?|Пока я расправляю крылья, твой ход!|Солнце уже на месте. А мы?|Я проснулся. Хвост ещё думает.|Давай разбудим этот день!|У меня план на утро. Смотри!|Зарядимся бодростью?|Нос проснулся раньше меня.|Доброе утро, капитан!|Есть минутка для утренних дел?|Проверим наш утренний список?|Потянулись? Теперь за дело!|Я уже стряхнул сон с ушей.|Сонные лапы тоже могут!|Сегодня начнём без спешки.|Я с тобой. Вот наш шаг.|Чешуйки на месте. Что дальше?|Утро вызывает! Приём!|Зеваю, но помню про дела.|Давай устроим бодрый старт!',
 evening:'Подготовимся ко сну?|Завтрашнее утро скажет спасибо.|Пора потихоньку сворачивать день.|Я уже нашёл свою пижаму!|Луна на посту. А мы?|Сделаем вечер чуть спокойнее?|Перед сном у нас есть дело.|Давай освободим утро для сна.|Я караулю сны. Твой ход!|Хвост уже спит, а я помню…|Пора переходить на шёпот.|Закроем ещё одно дело?|Я почти свернулся клубочком.|Проверим вечерний список?|До подушки ещё шажок.|Скоро на боковую!|У меня уже слипаются чешуйки.|Давай закончим день вместе.|Сон на подходе. Успеем это?|Приготовимся к завтрашнему дню.',
 start:'Заглянем в дневник?|Как насчёт одного шага по учёбе?|Я готов составить тебе компанию.|Проверим, что задали?|Сделаем немного сейчас?|У тетрадки есть к нам вопрос.|Давай оставим вечер для игр.|Я буду хранителем карандаша!|Уроки ждут. Начнём вместе?|Проверим наш учебный план?|Я свободен. Нужен напарник?|Что у нас по учёбе?|Давай дадим голове разминку.|Я подержу уголок страницы.|Есть минутка для уроков?|Пора проведать учебники.|Откроем тетрадь на пробу?|Кто тут заказывал помощника?|Учебники соскучились.|Давай разберём одно задание.',
 soon:'До сна пара часов или меньше. За дело?|Вечер идёт. Пора за уроки!|Тетрадь ждёт дольше, чем я завтрак.|Мой карандаш уже на старте.|Успеем до пижамы?|Время летит даже без крыльев!|Пока голова бодрая, начнём?|Давай оставим время на отдых.|Уроки ещё здесь. Я проверил.|Будильник на завтра уже хихикает.|Наш план на вечер слегка застрял.|Луна обгоняет нас. Догоним?|Вечер короткий. Берём один шаг.|У меня лапки. Тебе придётся писать!|Оставим подушку без домашки?|Часы тикают. Я болею за тебя!|До сна есть время. Используем?|Мне тетрадь уже дважды махала.|Пора выручать наш вечер!|Сейчас хороший момент продолжить.',
 urgent:'Тетрадь в пижаме. Это уже намёк.|Домашка сама себя не сделала. Я ждал!|План «авось» не сработал. План Б?|У подушки сегодня выходной от уроков.|Я дул на часы. Не помогло.|Фокус «исчезни, домашка» не вышел.|Луна тут спрашивает про уроки.|Мой хвост сдался. Мы ещё можем!|Пижама не даёт бонус к скорости.|Уроки в сон не помещаются. Проверено.|Будем колдовать или откроем тетрадь?|Я уже зеваю с открытым дневником.|Завтра просит не слать ему всё сразу.|До сна совсем чуть-чуть. Что успеем?|Перо есть. Заклинания нет. Пишем?|Кнопки «сделать во сне» пока нет.|Часы съели вечер. Спасём кусочек?|Дневник не кусается. Зубы у меня.|Если трудно, позовём взрослого?|Один маленький шаг, потом отдых.',
 prep:'Начни с дневника. Что задали?|Что понадобится для первого дела?|Убери со стола одну лишнюю вещь.|Выбери удобное место для тетради.|Пенал рядом? Я проверяю хвостом.|Проверь, всё ли видно на столе.|Какой предмет хочется открыть?|Посмотри, где у задания конец.|Раздели большую работу на части.|Что можно сделать за пару минут?|Подумай, с чего будет легче начать.|Сверь список с дневником.|Есть задание на завтра? Найди его.|Подготовь всё для одного предмета.|Спрячь отвлекающие вещи. Я отвернусь.|Скажи вслух, какой у нас план.|Проверь номера страниц.|Может, начать с самого интересного?|Карандаш на месте? Значит, мы команда.|Выдохни. Нам нужен только первый шаг.',
 study:'Расскажи мне задание своими словами.|Что уже известно? А что нужно узнать?|Покажи мне самое важное слово.|Если трудно, начни с маленькой части.|Объясни мне ход мысли. Я весь уши!|Где в учебнике похожий пример?|Какой шаг будет следующим?|Попробуй сначала устно.|Что здесь самое непонятное?|Можешь придумать свой пример?|Найди подсказку в самом задании.|Прочитай ещё раз только вопрос.|Если застряли, спросим взрослого.|Что бы ты посоветовала мне?|Давай разберём по одному пункту.|Можешь показать это на черновике?|Сделай паузу и посмотри свежим взглядом.|Проверь, что мы отвечаем на вопрос.|Я тихонько посижу. Думай спокойно.|Представь, что ведёшь урок для драконов.',
 check:'Сравни ответ с вопросом.|Все пункты на месте?|Проверь последнюю строчку.|Сверь работу с образцом, если он есть.|Расскажи, как получился ответ.|Где я мог бы ошибиться?|Проверим самое трудное место?|Прочитай ответ вслух.|Ничего не пропустили в середине?|Посмотри ещё раз на условие.|Проверка — охота на хитрые ошибки!|Посмотри, всё ли понятно написано.|Чему ты можешь меня научить?|Как проверить ответ другим способом?|Все важные слова на месте?|Проверь начало и конец работы.|Мой нос чует мелочи. А твой?|Что получилось лучше всего?|Сверь номера заданий с дневником.|Медленно пройдись по пунктам.'
 };
 const decks={};
 function phrase(k){
  const d=decks[k]??={pool:[]};
  if(!d.pool.length){
   d.pool=lines[k].split('|');
   for(let i=d.pool.length-1;i;i--){
    const j=Math.floor(Math.random()*(i+1));
    [d.pool[j],d.pool[i]]=[d.pool[i],d.pool[j]]
   }
   if(d.pool.at(-1)===d.last)d.pool.reverse()
  }
  return d.last=d.pool.pop()
 }
 const bedtime=()=>/^([01]\d|2[0-3]):[0-5]\d$/.test(db.settings.bed51)?db.settings.bed51:'21:30';
 function choose(now){
  if(fmt(now)!==today||date!==today||room62!=='home'||parent||db.pet6.type==null||room9().sleep)return;
  const [h,m]=bedtime().split(':').map(Number),time=now.getHours()*60+now.getMinutes(),left=h*60+m-time;
  if(time<360||left<=0)return;
  const d=day(today),routine=i=>routines8[i].slice(1).find((_,j)=>!d.routines8?.[i]?.[j]);
  const pending=route6.some(r=>!d.checks[r.i]);
  const study=['lesson','subjects'].includes(focus11);
  const scene=focus11==='home'||(active32()&&!shelf32.shop&&!shelf32.receipt);
  if(study&&pending){
   const f=plan38(),i=current38();
   if(f.stage!=='run')return ['prep','lesson',lessonTitle38()];
   if(i==null)return ['check','lesson','Итоги и портфель'];
   const n=f.progress[i]||0;
   return [n===2?'check':'study','lesson',subjects6[i]+' · '+study38[i][2*n]]
  }
  if(!scene&&!['morning','evening'].includes(focus11))return;
  const am=routine(0),pm=routine(1);
  if(!scene)return focus11==='morning'?(am&&['morning','morning',am]):(pm&&['evening','evening',pm]);
  if(time<720&&am)return ['morning','morning',am];
  if(left<=15&&pm)return ['evening','evening',pm];
  if(time>=720&&left>15&&left<=300&&pending&&(!isWeekend25(today)||d.v6?.home?.length))
   return [left<=45?'urgent':left<=120?'soon':'start','lesson',lessonTitle38()];
  if(left<=90&&pm)return ['evening','evening',pm]
 }
 let timer,hide,due=0,last='',node;
 const delay=(a,b)=>1000*(a+Math.random()*(b-a));
 function clear(){
  clearTimeout(hide);node?.remove();node=null
 }
 function arm(){
  clearTimeout(timer);
  if(document.hidden)return;
  timer=setTimeout(show,Math.max(1500,due-Date.now()))
 }
 function align(task){
  if(!task||focus11!=='home')return;
  const btn=document.querySelector('#view .next27');
  if(!btn)return;
  const [,page,title]=task;
  const label={morning:'Утро',lesson:'Учёба',evening:'Вечер'}[page];
  btn.querySelector('small').textContent=label+' · '+today.slice(8)+'.'+today.slice(5,7);
  btn.lastChild.textContent=title+' ›';
  btn.onclick=()=>open11(page)
 }
 function show(){
  clear();
  const task=choose(new Date());
  if(document.hidden)return;
  if(!task){due=Date.now()+delay(12,24);arm();return}
  align(task);
  const [key,page,title]=task;
  const view=document.getElementById('view'),fit=view.querySelector('.fitting21'),home=focus11==='home';
  const link=home||!!fit;
  const host=fit||(home?view:view.querySelector('.slot51'));
  if(!host||view.querySelector('.notice11,.night9')||document.activeElement?.matches('input,select,textarea')){
   due=Date.now()+delay(15,30);arm();return
  }
  const msg=document.createElement(link?'button':'div');
  msg.className='helper51 '+(fit?'fit51':home?'home51':'task51');
  if(link)msg.onclick=()=>{
   const fresh=choose(new Date());
   clear();
   if(fresh&&fresh[1]===page)open11(page)
  };

  const titleEl=document.createElement('strong');
  titleEl.textContent=title+(link?' ›':'');
  msg.append(phrase(key),titleEl);
  host.append(msg);node=msg;
  if(home)msg.style.top=(view.querySelector('.hud7').getBoundingClientRect().bottom-view.getBoundingClientRect().top+6)+'px';
  hide=setTimeout(clear,delay(11,15));
  due=Date.now()+(link?(key==='urgent'?delay(65,105):delay(115,210)):delay(95,180));
  arm()
 }
 function sync(){
  clear();clearTimeout(timer);
  const task=choose(new Date());
  align(task);
  const list=document.querySelector('#view.task11 .list8');
  if(task&&list&&!list.querySelector('.slot51')){
   const slot=document.createElement('div');slot.className='slot51';slot.role='status';list.append(slot)
  }
  const id=task?task.join('|'):'';
  if(!id){last='';due=0;if(room62==='home'&&(focus11==='home'||active32())){due=Date.now()+delay(15,30);arm()}return}
  if(last!==id||!due)due=Date.now()+(task[0]==='urgent'?delay(5,11):delay(9,22));
  last=id;arm()
 }
 const prior=render;
 render=function(){prior();sync()};
 document.addEventListener('visibilitychange',()=>{due=0;sync()});
 return {choose,show,bedtime,sync}
})();
