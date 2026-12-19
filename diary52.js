const diary52=(()=>{
 const days=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
 const dow=d=>(new Date(d+'T12:00:00').getDay()+6)%7;
 const term=d=>(db.dates63||dates63).find(end=>end>=d)||d.slice(0,4)+'-лето';
 const short=d=>d.slice(8)+'.'+d.slice(5,7);
 const book=()=>db.diary52??={entries:{},plans:{},drafts:{}};
 const plan=d=>book().plans[term(d)]??={slots:{}};
 const marks=rows=>rows.flatMap(r=>r.grades||[]);
 const average=g=>g.length?(g.reduce((a,b)=>a+b,0)/g.length).toFixed(2).replace('.',','):'—';
 const records=w=>Array.from({length:7},(_,i)=>shift(w,i)).filter(d=>book().entries[d]);
 const total=w=>records(w).flatMap(d=>marks(book().entries[d]));
 const locked=d=>!!db.weeks[monday(d)]?.approved;
 const reactions=[
 ['Без оценки тоже учатся!','Новая мысль дороже цифры.','Дневник отдыхал, а голова работала!','А что было самым интересным?'],
 [],
 ['Спасибо за честность. Я рядом.','Даже у меня первый полёт закончился в кустах.','Разберём трудное вместе со взрослыми?','Одна оценка не решает, что ты умеешь.'],
 ['Найдём одно место, где было трудно?','Я тоже учусь. Вчера поджёг свой завтрак.','Попробуем ещё раз маленькими шагами.','Спасибо, что рассказала. Я с тобой!'],
 ['Крепкая четвёрка! Дай лапу!','Здорово! Что помогло справиться?','Четыре! Столько у меня лап, и все хлопают.','Хорошая работа. Есть чем гордиться!'],
 ['Пять! Дай пять! Ой, у меня когти…','Вот это да! Научи и меня!','Пятёрка! Хвост уже танцует.','Отличная работа! Я аж искру пустил.']
 ];
 let dateKey,page,index,rows,correcting,reply='',mood='',extra=false;
 const button=(label,action,cls='')=>'<button class="'+cls+'" onclick="diary52.act(\''+action+'\')">'+label+'</button>';
 function enter(d=today,edit=false){
  if(d>today||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(d))return;
  dateKey=d;reply=mood='';extra=false;
  const b=book(),p=plan(d),record=b.entries[d],draft=locked(d)?null:b.drafts[d],ids=p.slots[dow(d)]||[];
  rows=structuredClone(draft?.rows??record??ids.map(id=>({id,grades:null})));
  index=0;correcting=false;
  page=locked(d)||(!edit&&record&&!draft)?'result':draft?.page||(!edit&&p.fixed&&ids.length?'grade':'pick');
  if(page==='grade')index=draft?.index||0;
  open11('diary')
 }
 function draft(){
  book().drafts[dateKey]={rows:structuredClone(rows),index,page};save()
 }
 function respond(n){
  const pool=reactions[n];reply=pool[Math.floor(Math.random()*pool.length)];
  mood=n>=4?'yay':n?'hug':'nod'
 }
 function commit(){
  if(locked(dateKey)||rows.some(r=>!r.grades))return;
  const p=plan(dateKey);
  book().entries[dateKey]=structuredClone(rows);
  if(!p.fixed&&rows.length)p.slots[dow(dateKey)]=rows.map(r=>r.id);
  delete book().drafts[dateKey];save();page='result'
 }
 function act(a){
  const d=dateKey,w=monday(d),p=plan(d);
  reply=mood='';
  if(a==='week'){page='week';extra=false}
  else if(a.startsWith('day'))return enter(shift(w,+a.slice(3)));
  else if(a==='today')return enter();
  else if(a==='prev'||a==='next'){dateKey=shift(w,a==='prev'?-7:7);if(dateKey>today)dateKey=today;page='week'}
  else if(a==='fix'){p.fixed=!p.fixed;reply=p.fixed?'Запомнил! Теперь спрошу только оценки.':'Хорошо, снова уточним уроки.';save()}
  else if(a==='discard'){delete book().drafts[d];save();return enter(d)}
  else if(locked(d))return enter(d);
  else if(a==='edit'){page='pick';index=0}
  else if(a==='undo')rows.pop();
  else if(a.startsWith('add')){
   const id=+a.slice(3);if(!subjects6[id]||rows.length>=12)return;
   rows.push({id,grades:null});mood='nod';reply=['Записал! Что было дальше?','Есть! Ещё урок?','Перо наготове!'][rows.length%3]
  }
  else if(a==='off'){page='off'}
  else if(a==='confirmOff'){rows=[];commit()}
  else if(a==='begin'&&rows.length){page='grade';index=0}
  else if(a==='back'){if(correcting){page='review';correcting=false}else if(index)index--;else page='pick'}
  else if(a==='cancel'){extra=false;page='review';draw();return}
  else if(a.startsWith('g')&&page==='grade'){
   const n=+a.slice(1);if(![0,2,3,4,5].includes(n))return;
   const r=rows[index];
   if(extra){r.grades.push(n);extra=false;respond(n);page='review'}
   else{r.grades=n?[n]:[];respond(n);if(correcting||++index===rows.length)page='review';correcting=false}
  }
  else if(a.startsWith('more')){index=+a.slice(4);page='grade';extra=true;draw();return}
  else if(a.startsWith('correct')){index=+a.slice(7);correcting=true;page='grade'}
  else if(a==='save'){commit();mood='yay'}
  else return;
  extra=false;
  if(['grade','pick','review'].includes(page))draft();
  draw()
 }
 function draw(){
  const v=document.getElementById('view'),d=dateKey,w=monday(d),p=plan(d);
  const title=days[dow(d)]+' · '+short(d),g=total(w);
  let ask='',answer='',caption=title;
  if(page==='pick'){
   ask=rows.length?'Всё по порядку? Можно добавить ещё урок.':d===today?'Как прошёл день? Какой урок был первым?':'Какие уроки были в этот день?';
   answer='<div class="order52">'+(rows.map((r,j)=>(j+1)+'. '+subjects6[r.id]).join(' · ')||'Выбирай предметы по очереди')+'</div>'+
    '<div class="commands52">'+(rows.length?button('Отменить последний','undo')+button('К оценкам · '+rows.length,'begin','gold52'):button('Уроков не было','off'))+'</div>'+
    '<div class="subjects52">'+subjects6.map((s,i)=>button(s,'add'+i)).join('')+'</div>'
  }else if(page==='off'){
   ask='Записать день без уроков? Обычное расписание останется прежним.';
   answer=button('Да, занятий не было','confirmOff','gold52')+button('Назад','edit')
  }else if(page==='grade'){
   const r=rows[index];
   caption=title+' · '+(index+1)+' из '+rows.length;
   ask=extra?'Какая ещё оценка?':'Какую оценку записать?';
   answer='<h2>'+subjects6[r.id]+'</h2><div class="marks52">'+[5,4,3,2].map(n=>button(n,'g'+n)).join('')+'</div>'+
    (extra?button('Назад к проверке','cancel'):button('Без оценки','g0')+button(correcting?'Назад к проверке':index?'Предыдущий урок':'Изменить уроки','back'))
  }else if(page==='week'){
   const fixed=p.fixed,ready=[0,1,2,3,4].every(i=>p.slots[i]?.length);
   caption=short(w)+' — '+short(shift(w,6));
   ask=fixed?'Расписание запомнил. Замены можно указать на день.':ready?'Запомнить эти уроки до конца четверти?':'Узнаем уроки с понедельника по пятницу, и я запомню неделю!';
   const star=results39().hits[2].includes(w);
   answer='<h2>Средний балл за неделю · '+average(g)+'</h2>'+
    (star?'<div><img src="assets/cups/2.webp" alt="" width="60"><br>Твоя «Звезда недели»!</div>':g.length?'<strong>'+[5,4,3,2].map(n=>n+' × '+g.filter(x=>x===n).length).join('　')+'</strong>':'')+
    (ready||fixed?button(fixed?'Изменить расписание':'Закрепить расписание', 'fix','gold52'):'')+
    days.map((name,i)=>{
     const k=shift(w,i),entry=book().entries[k],ids=entry?entry.map(r=>r.id):plan(k).slots[i]||[];
     const label='<b>'+name+' · '+short(k)+'</b><small>'+(ids.map(id=>subjects6[id]).join(' · ')||(entry?'Без уроков':'Нет записи'))+'</small>'+(entry?'Оценки · '+(marks(entry).join(', ')||'—'):'');
     return k>today?'<div class="future52">'+label+'</div>':button(label,'day'+i)
    }).join('')+'<div class="commands52">'+button('‹ Неделя','prev')+(w<monday(today)?button('Неделя ›','next'):'')+button('Сегодня','today')+'</div>'
  }else{
   const review=page==='review',a=marks(rows);
   ask=review?'Проверим вместе? Нажми на урок, чтобы исправить.':locked(d)?'Родитель подтвердил неделю. Спасибо за честный рассказ!':rows.length?'Записал! Спасибо, что делишься со мной.':'День без уроков. Отдыхаем!';
   answer='<h2>Средний балл · '+average(a)+'</h2>'+
    (review?button('Всё верно · сохранить','save','gold52'):button('Моя неделя · '+average(g),'week','gold52'))+
    rows.map((r,i)=>{
     const label=subjects6[r.id]+' · '+(r.grades?.join(', ')||'без оценки');
     return review?'<div class="commands52">'+button(label,'correct'+i)+(r.grades?.length===1?button('+ оценка','more'+i):'')+'</div>':'<p>'+label+'</p>'
    }).join('')+(review?button('Изменить уроки','edit'):locked(d)?'':button('Исправить запись','edit'))+
    (!review?'<small>'+ (locked(d)?'Неделя подтверждена':'Оценки проверит родитель')+' · За неделю только с пятёрками — кубок «Звезда недели»</small>':'')
  }
  const dragon=dragon8(db.pet6.type,true);
  v.className='diary52';v.dataset.page='diary';v.style.backgroundImage='';document.getElementById('nav').hidden=true;
  v.innerHTML='<div class="hud7"><button onclick="open11(\'home\')">Домой</button><b>'+caption+'</b>'+button('Неделя','week')+'</div>'+
   '<div class="talk52"><div class="speech52" role="status">'+(reply?'<strong>'+reply+'</strong>':'')+ask+'</div><div class="pet52 '+mood+'">'+dragon+'</div></div>'+
   '<section class="answers52">'+answer+(book().drafts[d]&&!locked(d)&&page!=='week'?button('Отменить изменения','discard','quiet52'):'')+'</section>'
 }
 function verify(s){
  if(!parent)return;
  const w=monday(date),ds=records(w);if(!ds.length)return;
  const box=document.createElement('div'),input=s.querySelector('#grades'),g=total(w);
  box.className='review52';
  box.innerHTML='<strong>Дневник ребёнка · средний балл '+average(g)+'</strong>'+ds.map(d=>'<p><b>'+short(d)+'</b> '+(book().entries[d].map(r=>subjects6[r.id]+' — '+(r.grades.join(', ')||'без оценки')).join(' · ')||'Занятий не было')+'</p>').join('');
  if(!locked(w))input.value=g.join(' ');
  box.insertAdjacentHTML('beforeend',locked(w)?'<p>Подтверждено. Для исправления ребёнком откройте неделю.</p>':'<p>Сверьте с дневником и подтвердите оценки ниже.</p>');
  if(locked(w)){
   const unlock=document.createElement('button');unlock.textContent='Снять подтверждение';
   unlock.onclick=()=>{if(parent){week(w).approved=false;save();render()}};box.append(unlock)
  }
  const approve=s.querySelector('[onclick="approveGrades()"]');
  if(approve){
   approve.textContent='Подтвердить';
   approve.onclick=()=>{
    if(!parent||monday(date)!==w)return;
    const values=input.value.trim().split(/[ ,;]+/).filter(Boolean).map(Number);
    if(JSON.stringify(values)!==JSON.stringify(g)){
     alert('Оценки отличаются от дневника. Исправьте запись за нужный день вместе с ребёнком.');return
    }
    approveGrades()
   }
  }
  input.closest('label').before(box)
 }
 const prev=daily8;
 daily8=function(){if(focus11!=='diary'||db.pet6.type==null){document.getElementById('view').classList.remove('diary52');return prev()}draw()};
 return {enter,act,verify}
})();
