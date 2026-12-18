const familyCatalog22=[
 ['console','Консоль · 15 минут','Дополнительные 15 минут в согласованный с родителем день.',15],
 ['film','Я выбираю фильм','Выбери фильм для семейного вечера. Вместе решите, что смотреть.',10],
 ['minecraft','Minecraft вместе · 30 минут','Постройте что-нибудь вместе с родителем. 30 минут входят в общий игровой лимит выходного.',20],
 ['board','Настольная игра вместе','Выбери игру для семейного вечера.',10],
 ['walk','Я выбираю прогулку','Предложи маршрут или семейное приключение.',10],
 ['dinner','Готовим вместе','Выбери блюдо и приготовьте его всей семьёй.',15],
 ['picnic','Семейный пикник','Выбери место и вместе подготовьте перекус.',20],
 ['baking','Домашняя пекарня','Испеките печенье, пиццу или пирог вместе.',15],
 ['craft','Творческая мастерская','Выбери поделку, рисунок или лепку и создайте её вместе.',10],
 ['lego','Большая стройка','Соберите вместе LEGO или другой конструктор.',15],
 ['quest','Домашний квест','Родитель подготовит поиск сокровищ с подсказками.',20],
 ['science','Домашняя лаборатория','Проведите вместе простой опыт под присмотром взрослого.',15],
 ['story','История перед сном','Придумайте вместе сказку с твоим героем.',10],
 ['music','Семейная дискотека','Выбери музыку для совместных танцев или караоке.',10],
 ['adventure','День маленьких открытий','Выбери семейное занятие: парк, музей или новое место. Согласуйте план заранее.',25]
];
function family22(){const f=db.family22??={config:{},requests:[],skills:{},goal:null};for(const [id,,,cost] of familyCatalog22)f.config[id]??={cost,enabled:true};return f}
function requestFamily22(id){
 const f=family22(),item=familyCatalog22.find(x=>x[0]===id),cfg=f.config[id],m=room9();
 if(!item||!cfg?.enabled||!Number.isInteger(cfg.cost)||cfg.cost<1||(!admin62&&m.gems<cfg.cost)||f.requests.some(r=>r.id===id&&['pending','approved'].includes(r.status)))return;
 if(!admin62)m.gems-=cfg.cost;f.requests.push({id,title:item[1],cost:cfg.cost,status:'pending',created:new Date().toISOString()});save();open11('family-history');
}
function goalFamily22(id){if(!familyCatalog22.some(x=>x[0]===id))return;family22().goal=id;save();render()}
function resolveFamily22(i,status){
 if(!parent||!Number.isInteger(i))return;const r=family22().requests[i];if(!r)return;
 if(r.status==='pending'&&['approved','cancelled'].includes(status)){
  if(status==='approved'&&gameMinutes25(r.id)>0){const k=document.getElementById('family-date-'+i)?.value;if(!k||k<today||!isWeekend25(k)||allowed(k)+gameMinutes25(r.id)>consoleCap25(k))return alert('Выберите день с доступным временем для бонуса в пределах общего лимита выходного');playDay(k).extra+=gameMinutes25(r.id);r.date=k}
  if(!admin62&&status==='cancelled')room9().gems+=r.cost;r.status=status;
 }else if(r.status==='approved'&&['done','cancelled'].includes(status)){
  if(status==='cancelled'&&gameMinutes25(r.id)>0&&r.date){const old=playDay(r.date).extra;playDay(r.date).extra=Math.max(0,old-gameMinutes25(r.id));if(playDay(r.date).used>allowed(r.date)){playDay(r.date).extra=old;return alert('Часть времени уже использована. Отметьте бонус полученным')}}
  if(!admin62&&status==='cancelled')room9().gems+=r.cost;r.status=status;
 }else return;
 r.updated=new Date().toISOString();save();render();
}
function saveFamily22(){
 if(!parent)return;const next={};
 for(const [id] of familyCatalog22){const cost=Number(document.getElementById('family-cost-'+id).value);if(!Number.isInteger(cost)||cost<1||cost>500)return alert('Укажите цену от 1 до 500 кристаллов');next[id]={cost,enabled:document.getElementById('family-on-'+id).checked}}
 family22().config=next;save();render();
}
const finishBefore22=finish6;
finish6=function(i){const before=!!day(date).checks[i];finishBefore22(i);if(date!==today||before||!day(date).checks[i])return;const f=family22(),key=date+':'+i;if(f.skills[key])return;f.skills[key]=true;grant26('skill:'+key,2);save()};
const familyStatus22={pending:'Ждёт договорённости с родителем',approved:'Договорились · осталось выбрать время',done:'Бонус получен',cancelled:'Отменён · кристаллы возвращены'};
const contentBefore22=content11;
content11=function(){
 const f=family22();
 if(focus11==='family'){
  const items=familyCatalog22.filter(([id])=>f.config[id]?.enabled);
  if(!items.length)return card11('Семейные бонусы','Родители пока не выбрали доступные бонусы. Договоритесь вместе.','','','');
  const i=cursor11%items.length,[id,title,how]=items[i],cost=f.config[id].cost,gems=room9().gems,waiting=f.requests.some(r=>r.id===id&&['pending','approved'].includes(r.status));
  return card11(title,how+' После запроса договоритесь с родителем о дне и времени.',admin62?'Тест · без списания':`${gems} / ${cost} кристаллов · ${gems>=cost?'хватает!':'осталось '+(cost-gems)}`,waiting?"open11('family-history')":admin62||gems>=cost?`requestFamily22('${id}')`:"open11('tasks')",waiting?'Посмотреть мой запрос':admin62||gems>=cost?(admin62?'Проверить обмен':'Обменять кристаллы'):'К полезным делам')+pager11(i,items.length,"open11('family',")+action11(f.goal===id?'Это моя цель':'Копить на этот бонус',`goalFamily22('${id}')`)+action11('Мои семейные бонусы',"open11('family-history')")+'<p class="how11">За завершённое задание дня +2 кристалла один раз. За квест +5. За мини-игру +5. Кристаллы общие с декором — выбирай, на что копить.</p>';
 }
 if(focus11==='family-history')return card11('Мои семейные бонусы','Запрос резервирует кристаллы. Родитель подтвердит договорённость; при отмене они вернутся.','','','',f.requests.length?f.requests.map(r=>'<section><b>'+esc(r.title)+'</b><p>'+esc(familyStatus22[r.status])+' · '+r.cost+' крист.'+(r.date?' · '+esc(r.date):'')+'</p></section>').join(''):'<p>Пока нет запросов.</p>')+action11('Выбрать бонус',"open11('family')");
 let html=contentBefore22();
 if(['tasks','morning','evening'].includes(focus11))html+='<p class="bonus11">За впервые завершённое задание дня +2 кристалла к семейной цели.</p>';
 if(['menu','home'].includes(focus11)){
  const item=familyCatalog22.find(x=>x[0]===f.goal),cfg=item&&f.config[item[0]];
  html+=action11('Семейные бонусы · '+room9().gems+' ♦',"open11('family')");
  if(item&&cfg?.enabled)html+='<p class="bonus11">Моя цель: '+esc(item[1])+' · '+Math.min(room9().gems,cfg.cost)+' / '+cfg.cost+' ♦</p>';
 }
 return html;
};
const parentBefore22=parentView;
parentView=function(){
 const html=parentBefore22();if(!parent)return html;const f=family22();
 return html+'<section><h2>Семейные бонусы за кристаллы</h2><p>Договоритесь о доступных бонусах и ценах заранее. +2 кристалла за задание дня, +5 за квест и +5 за мини-игру. Награда — дополнительное семейное событие; обычное общение и совместное время не требуют оплаты. Для игровых бонусов (консоль и Minecraft) выберите выходной: базовое и приобретённое время вместе не более 60 минут в день, при подтверждённой идеальной неделе — 90 минут и выбирайте время вместе. Старая покупка времени за монеты остаётся доступной.</p>'+familyCatalog22.map(([id,title])=>'<label class="setting"><span><input id="family-on-'+id+'" type="checkbox" '+(f.config[id].enabled?'checked':'')+'>'+esc(title)+'</span><input id="family-cost-'+id+'" type="number" min="1" max="500" value="'+f.config[id].cost+'" aria-label="Цена '+esc(title)+'"></label>').join('')+'<button onclick="saveFamily22()">Сохранить семейные бонусы</button></section><section><h2>Договорённости и получение</h2>'+f.requests.map((r,i)=>'<div class="shoprow"><b>'+esc(r.title)+'</b><p>'+esc(familyStatus22[r.status])+' · '+r.cost+' крист.</p>'+(r.status==='pending'&&gameMinutes25(r.id)>0?`<label>Дата игры<input id="family-date-${i}" type="date" min="${today}" value="${today}"></label>`:'')+(r.date?'<p>Дата игры: '+esc(r.date)+'</p>':'')+(r.status==='pending'?`<button onclick="resolveFamily22(${i},'approved')">Договорились</button>`:'')+(['pending','approved'].includes(r.status)?`<button onclick="resolveFamily22(${i},'cancelled')">Отменить и вернуть кристаллы</button>`:'')+(r.status==='approved'?`<button onclick="resolveFamily22(${i},'done')">Бонус получен</button>`:'')+'</div>').join('')+'</section>';
};
