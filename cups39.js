// Fixed slots, with repeated achievements counted by period, never by clicks.
const cups39=[
 ['Рассвет','Бронза','Выполни все утренние и вечерние дела в любые 5 дней одной недели.'],
 ['Росток','Серебро','Выполни все утренние и вечерние дела 7 дней с понедельника по воскресенье.'],
 ['Звезда недели','Золото','За завершённую неделю получи только пятёрки. Родитель подтверждает оценки в дневнике игры.'],
 ['Книга знаний','Золото с рубином','Закончи четверть на четвёрки и пятёрки. Родитель подтверждает итоговые оценки.'],
 ['Крылья привычки','Платина','Выполни утренние и вечерние дела в 80% дней или больше. Считаем все дни между итогами четвертей, включая каникулы.'],
 ['Корона дракона','Легендарный кубок','Закончи четверть только на пятёрки. Родитель подтверждает итоговые оценки.']
];
function results39(){
 const hits=cups39.map(()=>[]),weeks={},done=[];
 for(const [d,row] of Object.entries(db.days)){
  if(d>today||!routines8.every((r,i)=>r.slice(1).every((_,j)=>row.routines8?.[i]?.[j])))continue;
  const w=monday(d);weeks[w]=(weeks[w]||0)+1;done.push(d)
 }
 for(const [w,n] of Object.entries(weeks)){
  if(n>=5)hits[0].push(w);
  if(n===7)hits[1].push(w)
 }
 for(const [w,r] of Object.entries(db.weeks)){
  if(shift(w,6)<today&&r.approved&&r.grades?.length&&r.grades.every(g=>g===5))hits[2].push(w)
 }
 const ends=db.dates63||dates63;
 let start=ends[0].slice(0,4)+'-09-01',progress='';
 for(const [i,end] of ends.entries()){
  if(end<start)continue;
  const key=end.slice(0,4)+' · '+(i+1)+' четв.';
  const count=done.filter(d=>d>=start&&d<=end).length;
  const need=Math.ceil(((Date.parse(end)-Date.parse(start))/86400000+1)*.8);
  if(today>=start&&today<=end)progress=count+' из '+need+' дней';
  if(end<=today&&count>=need)hits[4].push(key);
  start=shift(end,1)
 }
 for(const [period,grades] of Object.entries(db.termMarks39||{})){
  if(!grades.length||!grades.every(g=>g===4||g===5))continue;
  hits[3].push(period);if(grades.every(g=>g===5))hits[5].push(period)
 }
 return {hits,week:weeks[monday(today)]||0,progress}
}
function cabinet39(finish){
 const {hits}=results39();
 const rows=[[4,5],[2,3],[0,1]].map(row=>'<span class="row39">'+row.map(i=>`<span class="place39" data-slot="${i}">${hits[i].length?'<img alt="" src="assets/cups/'+i+'.webp">':''}</span>`).join('')+'</span>').join('');
 return `<div class="case31" role="button" tabindex="0" aria-label="Мои кубки" onclick="open11('cups')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}" style="--wood39:url(assets/cases/${finish}.webp)">${rows}</div>`
}
function gallery39(){
 const {hits,week,progress}=results39(),i=cursor11%6,[name,tier,rule]=cups39[i],n=hits[i].length;
 const status=(n?'Получено × '+n+' · ':'')+(i<2?week+' из '+(i?7:5)+' дней на этой неделе':i===4&&progress?progress:n?'Кубок твой':'Пока не получен');
 return '<p class="eyebrow11">Мои кубки · '+hits.filter(a=>a.length).length+' из 6</p>'+
 `<img class="cup39 ${n?'':'locked39'}" alt="${tier}" src="assets/cups/${i}.webp">`+
 card11(name,rule,tier+' · '+status,'','')+pager11(i,6,"open11('cups',")+
 (!room9().placed.showcase?action11('К витрине',"open11('furniture');tab32(!room9().bought.showcase);group32('showcase')"):'')
}
const parentBefore39=parentView;
parentView=function(){
 const html=parentBefore39();if(!parent)return html;
 return html+'<section><h2>Кубки за четверть</h2><p>Для кубков нужны все итоговые оценки, включая тройки. Средний балл для сезонного наряда вводится отдельно.</p>'+
 (db.dates63||dates63).map((end,i)=>`<p>${i+1} четверть · ${end}</p>`+(end>today?'Пока недоступно':`<input id="marks39-${i}" placeholder="5 4 5" value="${(db.termMarks39?.[end]||[]).join(' ')}"><button onclick="marks39(${i})">Подтвердить оценки</button>`)).join('')+'</section>'
};
function marks39(i){
 const end=(db.dates63||dates63)[i];
 if(!parent||!end||end>today)return;
 const grades=document.getElementById('marks39-'+i).value.trim().split(/[ ,;]+/).map(Number);
 if(!grades.every(x=>Number.isInteger(x)&&x>=2&&x<=5))return alert('Введите оценки от 2 до 5 через пробел');
 (db.termMarks39??={})[end]=grades;save();render()
}
