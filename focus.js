// Child-facing navigation. All progress continues to use the existing ledger.
let focus11='home',cursor11=0,kind11='cape',reward11=null;
const hints11={
 'Заправить кровать':'Расправь одеяло и положи подушку на место.',
 'Умыться и почистить зубы':'Сходи в ванную. Умойся и почисти зубы.',
 'Одеться':'Выбери одежду на сегодня и оденься.',
 'Убрать вещи на место':'Положи игрушки, книги и одежду на свои места.',
 'Приготовить одежду на завтра':'Выбери одежду и положи её рядом с кроватью.',
 'Почистить зубы':'Сходи в ванную и почисти зубы перед сном.'
};
function open11(page,n=0){if(!admin62)parent=false;focus11=page;cursor11=n;reward11=null;note8='';room62='home';page8=page;render()}
show8=function(page,msg=''){if(!admin62)parent=false;focus11=({day:'home',wear:'closet',room:'furniture',more:'menu',r0:'morning',r1:'evening',school:'lesson',goals:'quests'}[page]||page);note8=msg;room62='home';render()};
const homeBefore11=home64;
home64=function(){focus11='home';cursor11=0;reward11=null;note8='';homeBefore11()};
const action11=(text,action,primary=false)=>btn8(text,action,primary?'primary11':'secondary11');
function card11(title,how,bonus,action,label='Я сделал это',extra=''){
 return '<article class="card11"><h1>'+title+'</h1><p class="how11">'+how+'</p>'+extra+(bonus?'<p class="bonus11">'+icon10('star')+bonus+'</p>':'')+(action?action11(label,action,true):'')+'</article>'
}
function win11(title,gift,next){reward11={title,gift,next};focus11='reward';note8='';render()}
function routinePage11(i){
 const flags=day(today).routines8?.[i]||[],j=routines8[i].slice(1).findIndex((_,j)=>!flags[j]);
 if(j<0)return card11(i?'Вечерние дела готовы!':'Утренние дела готовы!','Можно отдохнуть или выбрать другое занятие.','',"open11('home')",'К дракону');
 const text=routines8[i][j+1];
 return '<p class="eyebrow11">'+(i?'Вечер':'Утро')+' · '+(j+1)+' из 3</p>'+card11(text,hints11[text],remaining26('coins')?'За это дело +1 монета':'Все доступные монеты уже собраны','routineDone11('+i+','+j+')')
}
// Keep the panel, wallet and screen in place while the reward travels.
function refreshTask53(hatched=false){
 const v=document.getElementById('view'),list=v.querySelector('.list8');
 note8='';
 if(!list)return render();
 const keyboard=list.contains(document.activeElement);
 list.innerHTML=content11();
 const heading=list.querySelector('h1');
 if(heading)heading.setAttribute('aria-live','polite');
 if(hatched)list.querySelector('.eyebrow11')?.prepend('Я вылупился! · ');
 const wallet=v.querySelector('.wallet10');
 if(wallet&&!admin62){
  wallet.querySelector('.coin10').parentNode.lastChild.textContent=balance();
  wallet.querySelector('.gem10').parentNode.lastChild.textContent=room9().gems
 }
 if(keyboard)list.querySelector('.primary11')?.focus({preventScroll:true});
 list.scrollTop=0;helper51.sync()
}
function routineDone11(i,j){
 if(focus11!==(i?'evening':'morning')||day(today).routines8?.[i]?.[j])return;
 const egg=!age63();
 tick8(i,j,()=>{
  if(routines8[i].slice(1).every((_,k)=>day(today).routines8[i][k]))open11('home');
  else refreshTask53(egg&&!!age63())
 })
}
// Indexed by subjects6. Each subject is completed before the next one opens.
const study38=[
 ['Найди правило','Прочитай упражнение. Что нужно списать, вставить или подчеркнуть?','Выполни упражнение','Запиши номер и выполни все части. Если сомневаешься в букве, подбери проверочное слово.','Проверь написание','Перечитай по словам. Проверь заглавные буквы, орфограммы и знаки в конце предложений.'],
 ['Разбери условие','Найди известные числа и вопрос задачи. Для примеров определи порядок действий.','Реши в тетради','Запиши действия по порядку. Для задачи напиши ответ с единицами измерения.','Проверь решение','Пересчитай другим способом или обратным действием. Ответ подходит к вопросу?'],
 ['Найди нужные страницы','Уточни, что задали — чтение, пересказ или стихотворение.','Прочитай произведение','Прочитай текст по частям. Подготовь пересказ или выучи нужные строки.','Проверь по памяти','Закрой книгу. Расскажи главную мысль или прочитай стихотворение наизусть. Сверь с текстом.'],
 ['Разбери задание на английском','Прочитай инструкцию и образец. Найди перевод незнакомых слов.','Потренируйся','Выполни упражнение по образцу. Произнеси слова и предложения вслух.','Сверь с образцом','Проверь написание слов, порядок слов и окончания. Повтори трудные слова.'],
 ['Изучи тему','Прочитай вопросы к параграфу. Рассмотри рисунки, карту или схему.','Найди ответы','Найди в тексте нужные факты. Выполни задание в рабочей тетради или ответь устно.','Объясни своими словами','Приведи пример из жизни. Сверь названия и подписи с учебником.'],
 ['Найди закономерность','Что повторяется или меняется? Выпиши ограничения задачи.','Испытай догадку','Сделай рисунок или таблицу. Запиши, как получился ответ.','Проверь все условия','Подставь ответ и убедись, что он подходит к каждому условию.'],
 ['Определи цель','Прочитай задание и назови результат, который хочешь получить.','Составь план','Раздели работу на маленькие шаги и выполни их по очереди.','Оцени свой способ','Сравни результат с целью. Что помогло справиться?'],
 ['Придумай композицию','Уточни тему и материалы. Реши, где на листе будет главное.','Выполни рисунок','Начни с крупных форм, затем добавь цвет и детали.','Посмотри издалека','Видна ли главная идея? Сверь рисунок с темой и убери материалы.'],
 ['Уточни произведение','Найди название и автора песни или пьесы. Что нужно послушать или выучить?','Послушай и повтори','Послушай музыку. Если задана песня, разучи её по строчкам.','Вспомни мелодию','Повтори ритм или слова. Назови настроение музыки.'],
 ['Уточни задание по физкультуре','Прочитай инструкцию учителя. Для упражнений освободи место.','Выполни задание учителя','Для практики начни с разминки. Для теории подготовь ответ по теме.','Сверь с инструкцией','Проверь, все ли пункты выполнены. Подготовь форму к уроку.'],
 ['Подготовь материалы','Изучи образец и порядок сборки. Если нужны острые инструменты, позови взрослого.','Собери изделие','Следуй инструкции по шагам. Перед соединением примерь детали.','Сравни с образцом','Проверь крепления и аккуратность. Убери рабочее место.'],
 ['Задай вопрос','Что нужно выяснить? Прочитай план наблюдения.','Запиши наблюдения','Отметь, что заметила. Запиши результаты в таблицу или сделай рисунок.','Сделай вывод','Ответь на первый вопрос. Какие наблюдения подтверждают ответ?'],
 ['Вспомни тему беседы','Прочитай вопрос учителя. Что запомнилось на занятии?','Подготовь своё мнение','Сформулируй главную мысль и подбери пример из жизни.','Расскажи вслух','Объясни, почему выбрала этот пример. Проверь, что ответила на вопрос.']
];
function plan38(){
 const d=d6();
 if(!d.flow38){
  const checks=day(date).checks;
  const phase=checks[1]?3:checks[0]?2:checks[3]?1:0;
  d.flow38={stage:checks[1]?'run':checks[2]?'order':'pick',order:checks[1]?[...d.home]:[],progress:Object.fromEntries(d.home.map(i=>[i,phase]))}
 }
 return d.flow38
}
function current38(){
 const f=plan38();
 return f.order.find(i=>(f.progress[i]||0)<3)
}
function lessonTitle38(){
 const f=plan38(),i=current38();
 if(route6.every(r=>day(today).checks[r.i]))return 'Уроки готовы';
 return f.stage==='pick'?'Выбери предметы':f.stage==='prep'?'Подготовься к урокам':f.stage==='order'?'Выбери порядок':i==null?'Собери портфель':subjects6[i]
}
function subjects11(){
 const d=d6(),f=plan38();
 if(f.stage!=='pick')return lessonPage11();
 const start=cursor11*4,rows=subjects6.slice(start,start+4);
 return card11('Что задали на дом?','Сверься с дневником. Отметь все предметы на сегодня.','','','',
 '<div class="choices11">'+rows.map((name,j)=>{const i=start+j,on=d.home.includes(i);return action11((on?'✓ ':'')+name,'toggleHome('+i+','+!on+')').replace('<button','<button aria-pressed="'+on+'"')}).join('')+'</div>'+pager11(cursor11,Math.ceil(subjects6.length/4),"open11('subjects',")+action11('К подготовке · '+d.home.length,"prepare38()",true).replace('<button','<button '+(!d.home.length?'disabled':'')))
}
function prepare38(){
 if(date!==today||!currentDay26()||!d6().home.length||plan38().stage!=='pick')return;
 Object.assign(plan38(),{stage:'prep',order:[]});save();open11('lesson')
}
function order38(i){
 if(date!==today||!currentDay26())return;
 const f=plan38(),d=d6();
 if(f.stage==='prep'&&i===-1)f.stage='order';
 else if(f.stage!=='order')return;
 else if(i===-2)f.order.pop();
 else if(d.home.includes(i)&&!f.order.includes(i))f.order.push(i);
 else return;
 save();open11('lesson')
}
function edit38(){
 if(date!==today||!currentDay26()||!['prep','order'].includes(plan38().stage))return;
 plan38().stage='pick';save();open11('subjects')
}
function settle38(id){
 if(day(today).checks[id])return;
 const d=d6(),r=route6.find(r=>r.i===id);
 r.s.forEach((_,j)=>d.steps[id+'-'+j]=true);
 finish6(id)
}
function start38(){
 if(date!==today||!currentDay26())return;
 const f=plan38(),d=d6();
 if(f.stage!=='order'||!d.home.length||f.order.length!==d.home.length||!d.home.every(i=>f.order.includes(i)))return;
 f.stage='run';d.home=[...f.order];settle38(2);save();open11('lesson')
}
function advance38(i,n){
 if(date!==today||!currentDay26())return;
 const f=plan38(),d=d6();
 if(f.stage!=='run'||current38()!==i||(f.progress[i]||0)!==n||n<0||n>2)return;
 f.progress[i]=n+1;
 if(n===2)(review6[i]||['']).forEach((_,k)=>d.reviews[i+'-'+k]=true);
 if(f.order.every(j=>f.progress[j]>n))settle38([3,0,1][n]);
 save();open11('lesson')
}
function bonus38(id){
 if(day(today).checks[id])return '';
 const c=Math.min([2,2,3,2,2][id],remaining26('coins')),g=Math.min(2,remaining26('gems')),x=Math.min([4,3,0,0,3][id],remaining26('xp'));
 return [c&&'+'+c+' мон.',g&&'+'+g+' ♦',x&&'+'+x+' опыта'].filter(Boolean).join(' · ')
}
function lessonPage11(){
 if(date!==today)return card11('Уроки на сегодня','Вернись к сегодняшним делам.','','date=today;open11(&quot;lesson&quot;)','К сегодняшнему дню');
 const d=d6(),f=plan38();
 if(route6.every(r=>day(today).checks[r.i]))return card11('Уроки готовы!','Все предметы проверены. Портфель собран.','',"go62('games')",'Выбрать игру');
 if(f.stage==='pick'){focus11='subjects';return subjects11()}
 if(f.stage==='prep')return card11('Подготовь рабочее место','Убери лишнее. Положи рядом дневник, учебники, тетради и пенал.','','order38(-1)','Готово · выбрать порядок')+action11('Изменить предметы','edit38()');
 if(f.stage==='order'){
  const left=d.home.filter(i=>!f.order.includes(i));
  return card11('В каком порядке?',left.length?'Нажимай предметы по очереди. Первым выбери тот, с которого начнёшь.':'Проверь порядок и начинай.',left.length?'':bonus38(2),'','',
  '<ol class="order38">'+f.order.map(i=>'<li>'+subjects6[i]+'</li>').join('')+'</ol>'+
  left.map(i=>action11(subjects6[i],'order38('+i+')')).join('')+
  (!left.length?action11('Начать · '+subjects6[f.order[0]],'start38()',true):'')+
  (f.order.length?action11('Отменить последний выбор','order38(-2)'):'')+action11('Изменить предметы','edit38()'))
 }
 const i=current38();
 if(i==null){
  const n=route6[4].s.findIndex((_,j)=>!d.steps['4-'+j]);
  if(n<0)return card11('Портфель собран','Заверши домашнюю работу.',bonus38(4),'end38(3)','Завершить');
  return card11(['Что запомнилось?','Сверься с дневником','Собери портфель'][n],['Назови одно правило или открытие сегодняшних уроков.','Все задания выполнены и проверены?','Положи тетради, учебники и пенал на завтра.'][n],n===2?bonus38(4):'','end38('+n+')',n===2?'Завершить':'Сделано')
 }
 const n=f.progress[i]||0,k=f.order.indexOf(i),task=study38[i],next=f.order[k+1];
 const label=n===2?(next==null?'К итогам':'Дальше · '+subjects6[next]):'Сделано';
 return '<p class="eyebrow11">Предмет '+(k+1)+' из '+f.order.length+' · '+['Разбор','Выполнение','Проверка'][n]+'</p><h1>'+subjects6[i]+'</h1>'+card11(task[2*n],task[2*n+1],next==null?bonus38([3,0,1][n]):'Награда за этот шаг — после всех предметов.','advance38('+i+','+n+')',label)
}
function end38(n){
 if(date!==today||!currentDay26()||plan38().stage!=='run'||current38()!=null||day(today).checks[4])return;
 const d=d6(),next=[0,1,2].find(j=>!d.steps['4-'+j])??3;
 if(n!==next)return;
 if(n<3)d.steps['4-'+n]=true;
 if(n>=2)settle38(4);
 save();open11('lesson')
}
function pager11(i,total,call){return '<div class="pager11">'+action11('‹',call+((i-1+total)%total)+')').replace('<button','<button aria-label="Предыдущий вариант"')+'<span>'+(i+1)+' / '+total+'</span>'+action11('›',call+((i+1)%total)+')').replace('<button','<button aria-label="Следующий вариант"')+'</div>'}
function preview11(html){return '<div class="preview11">'+html+'</div>'}
function furniturePage11(){
 const rows=Object.entries(furniture9),[id,[name,cost]]=rows[cursor11%rows.length],m=room9();
 const src=id==='picture'?'assets/rooms/world7-main.webp':'assets/sprites/'+({lamp:'lantern',plant:'tree'}[id]||id)+'.webp';
 const short=!m.bought[id]&&m.gems<cost;
 const label=short?'Заработать кристаллы':m.placed[id]?'Убрать в шкаф':m.bought[id]?'Поставить в комнату':'Купить и поставить · '+cost+' крист.';
 return card11(name,m.bought[id]?'Этот предмет уже твой. Его можно ставить и убирать бесплатно.':'Предмет появится в комнате. Одна победа в игре приносит 5 кристаллов.',m.bought[id]?'Повторная установка бесплатна':'Стоимость '+cost+' кристаллов',short?"go62('games')":"furnish9('"+id+"')",label,
 preview11('<img src="'+src+'" alt="'+name+'">'))+pager11(cursor11,rows.length,"open11('furniture',")
}
function closetPage11(){
 if(!age63())return card11('Сначала вылупи дракона','Выполни первое дело. После этого можно примерять одежду.','За первое бытовое дело +1 монета',"open11('morning')",'Начать первое дело');
 if(kind11==='looks')return setsPage11();
 const i=cursor11%3,k=kind11,active=worn8(k)===i,owned=!i||db.pet6.owned63?.[k+i];
 return card11(gear8[k][0], 'Это примерка. Вещь появится на питомце после нажатия кнопки.',owned?'Вещь уже доступна':'Цена '+i*15+' монет',"dress8('"+k+"',"+i+')',active?'Снять':owned?'Надеть':'Купить и надеть',preview11(dragon8(db.pet6.type,true,{[k]:i})))+pager11(i,3,"open11('closet',")+action11('Другой вид одежды',"open11('wardrobe-menu')")
}
function setsPage11(){
 const i=cursor11%4,m=room9(),unlocked=m.sets[i];
 return card11(themes9[i][0],unlocked?'Курточка, носочки и крылья надеваются вместе.':'Комплект откроется после подтверждения родителем четверти, которая закончилась в этом сезоне.',unlocked?'Комплект получен':'Награда за четверть',unlocked?'set9('+i+')':"open11('quarter')",unlocked?(m.outfit===i?'Снять комплект':'Надеть комплект'):'Об итогах четверти',preview11(dragon8(db.pet6.type,true,{outfit:i})))+pager11(i,4,"open11('closet',")+action11('Другой вид одежды',"open11('wardrobe-menu')")
}
function questPage11(){
 const i=cursor11%4,[title,how,ok]=goals9()[i],got=room9().prizes[today+'-'+i];
 const paths=['morning','care','lesson','care'];
 const amount=Math.min(5,remaining26('gems'));
 const receipt=economy26().receipts[today+':gems:quest:'+i];
 const bonus=got?(receipt?.amount===0?'Квест выполнен. Лимит кристаллов достигнут.':'Награда уже получена'):amount?'Награда +'+amount+' ♦':'Лимит кристаллов достигнут';
 return card11(title,how,bonus,got?"open11('home')":ok?'questDone11('+i+')':"open11('"+paths[i]+"')",got?'К дракону':ok?(amount?'Забрать награду':'Отметить выполнение'):'К заданию')+pager11(i,4,"open11('quests',")
}
function questDone11(i){prize9(i,()=>refreshTask53())}
function category11(k){kind11=k;open11('closet')}
function carePage11(){
 const m=room9(),alive=age63()&&db.pet6.type!=null;
 if(!alive)return card11('Помоги дракону вылупиться','Выполни первое дело. Потом его можно будет кормить и укладывать спать.','За бытовое дело +1 монета',"open11('morning')",'К первому делу');
 if(m.sleep)return card11('Дракончик спит','Он укрылся одеялом. После сна вернутся все украшения.','','sleep9()','Разбудить');
 return card11('Позаботься о драконе',m.placed.bed?'Можно покормить дракончика или уложить его спать.':'Чтобы уложить дракончика спать, поставь кроватку в комнате.','Квесты за заботу приносят кристаллы.','', '',
 action11(db.pet6.meal8===today?'Уже сыт':'Покормить','feed11()',true)+action11(m.placed.bed?'Уложить спать':'Выбрать кроватку',m.placed.bed?'sleep9()':"open11('furniture',1)"))
}
function feed11(){if(db.pet6.meal8===today)return;care8();win11('Спасибо за угощение!','Дракон сыт. Проверь награду в квестах.','quests')}
function pickPage11(){const t=cursor11%types6.length;return card11('Выбери своего дракона',typeNames6[t]+'. Сначала появится яйцо. Первое выполненное дело поможет ему вылупиться.','Первое бытовое дело принесёт 1 монету','pick11('+t+')','Выбрать этого дракона',preview11('<img src="assets/sprites/'+types6[t]+'.webp" alt="'+typeNames6[t]+' дракон">'))+pager11(t,types6.length,"open11('home',")}
function pick11(i){pick6(i);open11('morning')}
function next11(){
 if(!day(today).routines8?.[0]||day(today).routines8[0].filter(Boolean).length<3)return 'morning';
 return route6.some(r=>!day(today).checks[r.i])?'lesson':'evening'
}
function content11(){
 if(db.pet6.type==null&&focus11!=='menu')return pickPage11();
 if(focus11==='reward'&&reward11)return card11(reward11.title,'Ты стал на шаг ближе к цели.',reward11.gift,"open11('"+reward11.next+"')",'Продолжить');
 if(focus11==='morning'||focus11==='evening')return routinePage11(focus11==='evening'?1:0);
 if(focus11==='subjects')return subjects11();
 if(focus11==='lesson')return lessonPage11();
 if(focus11==='furniture')return furniturePage11();
 if(focus11==='closet')return closetPage11();
 if(focus11==='cups')return gallery39();
 if(focus11==='quests')return questPage11()+action11('Мои кубки',"open11('cups')");
 if(focus11==='care')return carePage11();
 if(focus11==='quarter')return card11('Награда за четверть','Введи средний балл и отправь результат родителю. После подтверждения откроется сезонный наряд.','Наряд с курточкой, носочками и крыльями.','','',quarterPanel62().replace('<select id="q62"', '<select aria-label="Четверть" id="q62"').replace('<input id="grade62"', '<input aria-label="Средний балл" id="grade62"'));
 if(focus11==='wardrobe-menu')return card11('Что примерим?','Выбери один вид одежды.','', '', '',Object.entries(gear8).map(([k,[name]])=>action11(name,"category11('"+k+"')")).join('')+action11('Сезонные наряды',"category11('looks')")+action11('Ожерелье',"open11('necklace')"));
 if(focus11==='necklace')return card11('Ожерелье','Украшение надевается на шею питомца.',room9().jewel?'Уже куплено':'Стоимость 5 кристаллов',"necklace9()",room9().chain?'Снять':room9().jewel?'Надеть':'Купить и надеть',preview11(dragon8(db.pet6.type)));
 if(focus11==='menu')return card11('Выбери занятие','К чему хочешь перейти?','','','',[
 ['Мои дела',"open11('tasks')"],['Игры',"go62('games')"],['Одежда',"open11('wardrobe-menu')"],['Комната',"open11('furniture')"],['Квесты',"open11('quests')"],['Родителям',"go62('parents')"]].map(([t,a])=>action11(t,a)).join(''));
 if(focus11==='tasks')return card11('Мои дела','Выбери, чем займёшься сейчас.','','','',action11('Дневник','diary52.enter()')+action11('Утренние дела',"open11('morning')")+action11('Уроки',"open11('lesson')")+action11('Вечерние дела',"open11('evening')"));
 return card11('Привет, '+esc(db.pet6.name||'хранитель дракона')+'!',age63()?'Выполняй дела и получай награды для своего питомца.':'Выполни первое дело, чтобы дракон вылупился.', 'За выполненные дела ты получишь монеты.',"open11('"+next11()+"')",'Продолжить дела')+action11('Позаботиться о драконе',"open11('care')")
}
daily8=function(){
 date=today;const v=document.getElementById('view'),home=focus11==='home'&&db.pet6.type!==null,alive=db.pet6.type!=null&&age63()>0;
 v.className='daily8 focus11 '+(home?'home11':'task11');v.dataset.room=room62;v.style.backgroundImage='';document.getElementById('nav').hidden=true;
 v.innerHTML=(home?'<div class="pet8">'+scene9(alive)+'</div>':'')+'<div class="paper8"><div class="hud7">'+action11('Домой',"open11('home')")+action11('Меню',"open11('menu')")+money10()+'</div><div class="list8" tabindex="-1">'+(note8?'<p role="status" class="notice11 '+(focus11==='furniture'?'quiet11':'')+'">'+esc(note8)+'</p>':'')+content11()+'</div></div>';
 v.querySelectorAll('.actions9').forEach(e=>e.remove());if(['subjects','reward','tasks'].includes(focus11))v.querySelector('.wallet10')?.remove();
 v.querySelector('.list8').scrollTop=0
};
// Keep the game itself in the existing tested module, with a clear reward caption.
const oldRender11=render;
render=function(){if(room62!=='home'&&room62!=='wardrobe')document.getElementById('view').classList.remove('focus11','task11','home11');oldRender11();const v=document.getElementById('view');v.querySelectorAll('.panorama7,.target7').forEach(e=>e.remove());if(room62==='games'){
 const w=v.querySelector('.panel7');if(w){w.hidden=false;if(!w.querySelector('.bonus-game11'))w.insertAdjacentHTML('afterbegin','<p class="bonus-game11">Награда за игру — до 5 кристаллов один раз в день, после полезного дела</p>')}
}};
