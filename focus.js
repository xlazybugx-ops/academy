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
const lessonHints11=[
 ['Открой школьный дневник и прочитай, что задано на дом.','Положи на стол нужные книги и тетради. Убери игрушки.','Посмотри на выбранные предметы и реши, с какого начнёшь.'],
 ['Медленно прочитай всё условие. Пока ничего не записывай.','Посчитай, сколько вопросов или упражнений нужно сделать.','Скажи своими словами, что ты будешь делать.'],
 ['Попробуй выполнить первый пункт без подсказки.','Если застрял, перечитай правило. Можно попросить взрослого объяснить.','Выполни все пункты задания в тетради.'],
 ['Сравни список домашней работы с тем, что ты выполнил.','Проверь свою работу по предметам.','Нашёл ошибку? Исправь её. Если ошибок нет, продолжай.'],
 ['Выбери одно правило из сегодняшних уроков и расскажи его.','Открой правило в учебнике и сравни со своим ответом.','Положи в портфель тетради, учебники и пенал на завтра.']
];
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
 return '<p class="eyebrow11">'+(i?'Вечер':'Утро')+' · '+(j+1)+' из 3</p>'+card11(text,hints11[text],'За это дело +1 монета','routineDone11('+i+','+j+')')
}
function routineDone11(i,j){
 if(day(today).routines8?.[i]?.[j])return;const before=balance(),egg=!age63();tick8(i,j);
 win11(egg?'Дракон вылупился!':'Дело сделано!', '+'+(balance()-before)+' монета',i?'evening':'morning')
}
function subjects11(){
 const start=cursor11*4,rows=subjects6.slice(start,start+4);
 return '<p class="eyebrow11">Подготовка к урокам</p>'+card11('Что задали на дом?','Открой дневник и отметь нужные предметы.','Награды будут за выполнение этапов уроков.','', '',
 '<div class="choices11">'+rows.map((name,j)=>{const i=start+j,on=d6().home.includes(i);return action11((on?'✓ ':'')+name,'toggleHome('+i+','+!on+')')}).join('')+'</div>'+pager11(cursor11,Math.ceil(subjects6.length/4),"open11('subjects',")+action11('Начать уроки',"open11('lesson')",true).replace('<button','<button '+(!d6().home.length?'disabled':'')))
}
function lessonPage11(){
 const r=route6.find(r=>!day(today).checks[r.i]);
 if(!r)return card11('Уроки на сегодня готовы!','Ты прошёл все пять этапов. Теперь можно поиграть.','',"go62('games')",'Выбрать игру');
 if(!d6().home.length){focus11='subjects';return subjects11()}
 const index=route6.indexOf(r),steps=[];
 r.s.forEach((text,j)=>{
  if(r.i===1&&j===1){d6().home.forEach(i=>(review6[i]||['Сверь работу с заданием']).forEach((text,k)=>steps.push({text,how:subjects6[i]+'. Проверь работу в тетради.',done:!!d6().reviews[i+'-'+k],act:'reviewToggle('+i+','+k+',true)'})))}
  steps.push({text,how:lessonHints11[route6.indexOf(r)][j],done:!!d6().steps[r.i+'-'+j],act:'step6('+r.i+','+j+',true)'})
 });
 const step=steps.find(s=>!s.done),bonus=[2,2,3,2,2][r.i],xp=[4,3,0,0,3][r.i];
 const heading='<p class="eyebrow11">Этап '+(index+1)+' из 5 · '+r.t+'</p>';
 if(step)return heading+card11(step.text,step.how,'В конце этапа +'+bonus+' монеты'+(xp?' и '+xp+' опыта':''),'lessonStep11('+JSON.stringify(step.act).replaceAll('"','&quot;')+')','Сделано');
 return heading+card11('Этап завершён','Все действия выполнены. Забери награду.','+'+bonus+' мон.'+(xp?' и '+xp+' опыта':''),'lessonFinish11('+r.i+')','Забрать награду')
}
function lessonStep11(code){
 // Only actions constructed from the finite lesson list are accepted.
 const match=/^(step6|reviewToggle)\((\d+),(\d+),true\)$/.exec(code);
 if(!match)return;
 (match[1]==='step6'?step6:reviewToggle)(Number(match[2]),Number(match[3]),true)
}
function lessonFinish11(i){if(day(today).checks[i])return;const before=balance(),xp=earned();finish6(i);if(day(today).checks[i])win11('Этап пройден!','+'+(balance()-before)+' мон.'+(earned()>xp?' · +'+(earned()-xp)+' опыта':''),'lesson')}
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
 return card11(title,how,got?'Награда уже получена':'Награда +5 кристаллов',got?"open11('home')":ok?'questDone11('+i+')':"open11('"+paths[i]+"')",got?'К дракону':ok?'Забрать награду':'К заданию')+pager11(i,4,"open11('quests',")
}
function questDone11(i){const before=room9().gems;prize9(i);if(room9().gems>before)win11('Квест выполнен!','+5 кристаллов','quests')}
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
 if(focus11==='quests')return questPage11();
 if(focus11==='care')return carePage11();
 if(focus11==='quarter')return card11('Награда за четверть','Введи средний балл и отправь результат родителю. После подтверждения откроется сезонный наряд.','Наряд с курточкой, носочками и крыльями.','','',quarterPanel62());
 if(focus11==='wardrobe-menu')return card11('Что примерим?','Выбери один вид одежды.','', '', '',Object.entries(gear8).map(([k,[name]])=>action11(name,"category11('"+k+"')")).join('')+action11('Сезонные наряды',"category11('looks')")+action11('Ожерелье',"open11('necklace')"));
 if(focus11==='necklace')return card11('Ожерелье','Украшение надевается на шею питомца.',room9().jewel?'Уже куплено':'Стоимость 5 кристаллов',"necklace9()",room9().chain?'Снять':room9().jewel?'Надеть':'Купить и надеть',preview11(dragon8(db.pet6.type)));
 if(focus11==='menu')return card11('Выбери занятие','К чему хочешь перейти?','','','',[
 ['Мои дела',"open11('tasks')"],['Игры',"go62('games')"],['Одежда',"open11('wardrobe-menu')"],['Комната',"open11('furniture')"],['Квесты',"open11('quests')"],['Родителям',"go62('parents')"]].map(([t,a])=>action11(t,a)).join(''));
 if(focus11==='tasks')return card11('Мои дела','Выбери, чем займёшься сейчас.','','','',action11('Утренние дела',"open11('morning')")+action11('Уроки',"open11('lesson')")+action11('Вечерние дела',"open11('evening')"));
 return card11('Привет, '+esc(db.pet6.name||'хранитель дракона')+'!',age63()?'Выполняй дела и получай награды для своего питомца.':'Выполни первое дело, чтобы дракон вылупился.', 'За выполненные дела ты получишь монеты.',"open11('"+next11()+"')",'Продолжить дела')+action11('Позаботиться о драконе',"open11('care')")
}
daily8=function(){
 date=today;const v=document.getElementById('view'),home=focus11==='home'&&db.pet6.type!==null,alive=db.pet6.type!=null&&age63()>0;
 v.className='daily8 focus11 '+(home?'home11':'task11');v.dataset.room=room62;v.style.backgroundImage='';document.getElementById('nav').hidden=true;
 v.innerHTML=(home?'<div class="pet8">'+scene9(alive)+'</div>':'')+'<div class="paper8"><div class="hud7">'+action11('Домой',"open11('home')")+action11('Меню',"open11('menu')")+money10()+'</div><main class="list8" tabindex="-1">'+(note8?'<p role="status" class="notice11 '+(focus11==='furniture'?'quiet11':'')+'">'+esc(note8)+'</p>':'')+content11()+'</main></div>';
 v.querySelectorAll('.actions9').forEach(e=>e.remove());if(['morning','evening','lesson','subjects','reward','tasks'].includes(focus11))v.querySelector('.wallet10')?.remove();
 v.querySelector('.list8').scrollTop=0
};
// Keep the game itself in the existing tested module, with a clear reward caption.
const oldRender11=render;
render=function(){if(room62!=='home'&&room62!=='wardrobe')document.getElementById('view').classList.remove('focus11','task11','home11');oldRender11();const v=document.getElementById('view');v.querySelectorAll('.panorama7,.target7').forEach(e=>e.remove());if(room62==='games'){
 const w=v.querySelector('.panel7');if(w){w.hidden=false;if(!w.querySelector('.bonus-game11'))w.insertAdjacentHTML('afterbegin','<p class="bonus-game11">Награда за игру — до 5 кристаллов один раз в день, после полезного дела</p>')}
}};
