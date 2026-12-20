(()=>{
 const prior=render,age=age63,results=results39,wallet=money10;
 let all=false,section='',scroll=0;
 age63=()=>admin62?Math.max(1,age()):age();
 results39=function(){
  const data=results();
  if(admin62&&all)for(const h of data.hits)if(!h.length)h.push('Тест');
  return data
 };
 money10=()=>admin62?'<button class="exit41 wallet10" onclick="adminExit62()" aria-label="Выйти из теста">Тест <img class="coin10" src="coin37.svg" alt=""><img class="gem10" src="gem37.svg" alt=""> ∞ ×</button>':wallet();
 function reset(){
  stack7.length=0;panel7=false;tab=0;date=today;parent=false;
  group=-1;section='';scroll=0;open11('home')
 }
 adminEnter62=function(unlock=true){
  if(!parent||admin62)return;
  real62=db;db=JSON.parse(JSON.stringify(real62));admin62=true;all=unlock;
  const p=db.pet6,m=room9();
  p.type??=0;m.sleep=false;
  if(all){
   themes9.forEach((_,i)=>m.sets[i]=true);
   for(const room of [true,false])for(const x of catalog32(room))if(!x.owned)own41(x,room);
  }
  reset()
 };
 adminExit62=function(){
  if(!admin62)return;
  if(Trials7.active())Trials7.exit();
  db=real62;real62=null;admin62=false;all=false;reset()
 };
 const groups=[
  ['Заявки','berries','Договорённости и получение','Запросы наград'],
  ['Неделя','sun','Подтверждение недели','Общий лимит консоли'],
  ['Четверть','crown','Итоги четверти','Кубки за четверть','Календарь четвертей'],
  ['Бонусы','crystals','Семейные бонусы за кристаллы','План семейных наград'],
  ['Настройки','lantern','Настройки','Резервная копия'],
  ['Тестирование','chest-gold','Тестирование']
 ];
 const labels=['Семейные бонусы','Другие награды','Оценки за неделю','Время на консоли','Средний балл','Кубки за четверть','Календарь четвертей','Семейные бонусы за кристаллы','План семейных наград','Время и цены','Резервная копия','Тестирование'];
 const titles=groups.flatMap(g=>g.slice(2));
 let group=-1,notice='';
 function parents(v){
  const sections=[...v.querySelectorAll('.panel7 > section')];
  const find=name=>sections.find(s=>s.querySelector('h2')?.textContent===name);
  const page=document.createElement('div');page.className='page41';page.tabIndex=-1;
  const nav=document.createElement('div');nav.className='nav41';
  function button(label,fn,cls=''){
   const b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;return b
  }
  if(!parent){section='';group=-1}
  function go(i,name=''){
   group=i;section=name;scroll=0;notice='';render()
  }
  const back=()=>section&&group!==5?go(group):group>=0?go(-1):reset();
  nav.append(button(group<0?'‹ В игру':'‹ Назад',back));
  const heading=document.createElement('strong');
  heading.textContent=admin62?'Тест':group<0?'Родителям':groups[group][0];nav.append(heading);
  if(admin62)nav.append(button('Выйти из теста',adminExit62,'exit41'));
  else if(parent&&group>=0)nav.append(button('Закрыть',reset));
  const card=document.createElement('section');
  if(!parent){
   const pin=sections[0].querySelector('#pin'),first=!db.settings.pin;
   card.className='login42';
   card.innerHTML='<img alt="" src="assets/v6/lantern.webp"><h2>'+(first?'Создайте PIN':'Введите PIN')+'</h2><p>'+(first?'Придумайте код из 4–8 цифр. Он откроет настройки на этом устройстве.':'Код родительского раздела')+'</p>';
   pin.setAttribute('aria-label','PIN');pin.autocomplete='off';
   const error=document.createElement('p');error.role='alert';
   function enter(){
    if(!/^\d{4,8}$/.test(pin.value)||(!first&&pin.value!==db.settings.pin)){
     error.textContent=first?'Нужно от 4 до 8 цифр.':'Код не подошёл. Попробуйте ещё раз.';
     pin.setAttribute('aria-invalid','true');pin.focus();pin.select();return
    }
    unlockParent()
   }
   pin.onkeydown=e=>{if(e.key==='Enter')enter()};
   card.append(pin,error,button('Войти',enter,'gold41'));page.append(card)
  }else if(group<0){
   const counts=[family22().requests.filter(r=>['pending','approved'].includes(r.status)).length,db.purchases.filter(p=>p.status==='pending').length];
   const pending=counts[0]+counts[1];
   const descriptions=[pending?'Ждут решения · '+pending:'Нет новых заявок','Оценки и консоль','Итоги и кубки','Цены и план','Время и копия','Без списаний'];
   const grid=document.createElement('div');grid.className='grid42';
   groups.forEach(([name,art],i)=>{
    const b=button(name,()=>go(i,i===5?name:''),'tile42');
    b.innerHTML='<img alt="" src="assets/v6/'+art+'.webp"><b>'+name+'</b><small>'+descriptions[i]+'</small>';
    b.setAttribute('aria-description',descriptions[i]);b.querySelector('small').setAttribute('aria-hidden','true');
    if(!i&&pending)b.classList.add('waiting42');
    grid.append(b)
   });
   page.append(grid)
  }else if(group===5){
   card.className='test41';
   const studio=button('Студия драконов',studio64);
   card.innerHTML='<img alt="" src="assets/v6/chest-gold.webp"><h2>Пробная игра</h2><p>Все изменения исчезнут при выходе или обновлении страницы. Прогресс ребёнка сохранится.</p>';
   if(!admin62){
    card.append(button('Открыть всё',()=>adminEnter62(true),'gold41'));
    card.insertAdjacentHTML('beforeend','<small>Сразу получите все вещи, наряды и кубки.</small>');
    card.append(button('Проверить покупки',()=>adminEnter62(false)));
    card.insertAdjacentHTML('beforeend','<small>Выбирайте товары в магазине без оплаты и недельного лимита покупок.</small>')
   }else card.append(button('Вернуться к проверке',reset,'gold41'));
   card.append(studio);
   page.append(card)
  }else if(!section){
   const hints=['Запросы ребёнка и выполнение договорённостей','Покупки за монеты','Отметить оценки и исправления','Подтвердить идеальную неделю','Проверить результат для сезонного наряда','Внести итоговые оценки по предметам','Изменить даты окончания','Выбрать доступные занятия и их стоимость','Указать две активности на следующую неделю','Задать минуты и стоимость игры','Сохранить или восстановить дневник'];
   groups[group].slice(2).forEach(name=>{
    if(admin62&&name==='Резервная копия')return;
    const i=titles.indexOf(name),b=button(labels[i],()=>go(group,name),'row41');
    b.insertAdjacentHTML('beforeend','<small aria-hidden="true">'+hints[i]+'</small>');b.setAttribute('aria-description',hints[i]);page.append(b)
   })
  }else{
   const s=find(section),idx=titles.indexOf(section);
   s.querySelector('h2').textContent=labels[idx];
   const get=q=>s.querySelector(q);
   function label(q,text){
    const input=get(q);if(!input)return;
    const l=document.createElement('label');l.textContent=text;input.before(l);l.append(input)
   }
   if(idx===0){
    const rows=[...s.querySelectorAll('.shoprow')];
    if(!rows.length)s.insertAdjacentHTML('beforeend','<p>Здесь появятся выбранные ребёнком бонусы.</p>');
    rows.forEach((r,i)=>{
     if(!r.querySelector('button'))s.append(r);
     const d=r.querySelector('input[type=date]');
     if(d){d.max=shift(monday(today),6);d.value=dayOfWeekend();d.required=true}
    })
   }
   function dayOfWeekend(){return isWeekend25(today)?today:shift(monday(today),5)}
   if(idx===1){
    get('button[onclick^="parent="]')?.remove();
    if(!get('button'))s.insertAdjacentHTML('beforeend','<p>Нет покупок на подтверждение.</p>')
   }
   if(idx===2){
    get('p').textContent='Неделя с '+monday(date).split('-').reverse().join('.');
    const d=get('input[type=date]');d.max=today;d.onchange=()=>{if(d.value&&d.value<=today){date=d.value;render()}else d.value=date};
    label('input[type=date]','День нужной недели');label('#grades','Оценки через пробел');
    get('#errors').previousElementSibling.remove();label('#errors','Сколько ошибок исправлено самостоятельно');
    diary52.verify(s);
   }
   if(idx===3){
    const limit=idealWeek25(monday(date))?90:60;
    const paragraphs=s.querySelectorAll('p');
    paragraphs[0].outerHTML='<div class="summary42"><span>В выходной день<small>Суббота и воскресенье</small></span><b>'+limit+' мин</b></div><p>Всего за выходные — '+(limit*2)+' минут. Сюда входят бесплатное время и покупки. Остаток на другой день не переносится.</p>';
    paragraphs[1].textContent='За идеальную неделю — по 90 минут в день. С понедельника по пятницу нужно каждый день завершать 5 этапов уроков и все утренние и вечерние дела.';
    paragraphs[3].remove();
    const box=get('input');
    box.parentElement.lastChild.textContent='Подтвердить идеальную неделю с '+monday(date).split('-').reverse().join('.');
    paragraphs[2].textContent=box.checked?'Идеальная неделя подтверждена.':box.disabled?'С пятницы здесь можно подтвердить неделю, если все дела выполнены.':'Все дела выполнены. Можно подтвердить неделю.';
   }
   if(idx===4){label('#q62','Четверть');label('#grade62','Средний балл от 2 до 5');get('button').textContent='Передать на подтверждение'}
   if(idx===5)s.querySelectorAll('input').forEach(e=>label('#'+e.id,'Оценки через пробел'));
   if(idx===6){
    const dates=[...s.querySelectorAll('input')];dates.forEach(d=>d.removeAttribute('onchange'));
    s.append(button('Сохранить даты',()=>{
     const values=dates.map(d=>d.value);
     if(values.some((d,i)=>!d||i&&values[i-1]>=d))return alert('Укажите все даты по порядку.');
     db.dates63=values;save();render()
    }))
   }
   if(idx===7){
    get('p').textContent='Отметьте доступные занятия. Цена в кристаллах — от 1 до 500.';
    s.querySelectorAll('.setting').forEach(l=>{
     const row=document.createElement('div');row.className='price42';l.before(row);row.append(l,l.querySelector('input[type=number]'))
    })
   }
   if(idx===9){
    const bedtime=document.createElement("label");bedtime.textContent="Время сна для напоминаний ";
    const clock=document.createElement("input");clock.type="time";clock.value=helper51.bedtime();
    clock.onchange=()=>{if(clock.value){db.settings.bed51=clock.value;save()}else clock.value=helper51.bedtime()};
    bedtime.append(clock);s.append(bedtime)
    get('#base').parentNode.firstChild.textContent='Бесплатные минуты в выходной (до 60)';
    get('#rate').parentNode.firstChild.textContent='Монеты за 15 минут';
   }
   if(idx===10)label('input[type=file]','Восстановить из файла JSON');
   if(notice){const status=document.createElement('p');status.role='status';status.textContent=notice;s.querySelector('h2').after(status);notice=''}
   s.addEventListener('click',e=>{
    if(!e.target.closest('button')||idx===10)return;
    notice=admin62?'Изменено в тесте':'Изменения применены';
    scroll=0
   },true);
   s.addEventListener('click',()=>{notice=''})
   page.append(s)
  }
  v.className='world7 parents41';v.style.backgroundImage='';v.replaceChildren(nav,page);
  page.focus({preventScroll:true});page.scrollTop=scroll;page.onscroll=()=>{if(page.isConnected)scroll=page.scrollTop}
 }
 render=function(){
  const v=document.getElementById('view');
  v.classList.remove('parents41');
  if(room62!=='parents'){group=-1;section='';scroll=0;if(admin62)parent=false}
  prior();
  if(room62==='parents'){parents(v);return}
  if(!admin62)return;
  v.querySelectorAll('.admin62,.stat7').forEach(e=>e.remove());
  if(!v.querySelector('.exit41')){
   const exit=v.querySelector('.hud7 [onclick="adminExit62()"]');
   if(exit){exit.classList.add('exit41');exit.textContent='Тест · выход'}
   else v.querySelector('.hud7')?.insertAdjacentHTML('beforeend',money10())
  }
  const note=v.querySelector('.hall13 > p,.bonus-game11');
  if(note)note.textContent='Тест · пробные награды не сохраняются'
 }
})();
