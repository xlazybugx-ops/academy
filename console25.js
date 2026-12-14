function gameMinutes25(id){return id==='console'?15:id==='minecraft'?30:0}
function isWeekend25(k){return /^\d{4}-\d{2}-\d{2}$/.test(k)&&[0,6].includes(new Date(k+'T12:00:00').getDay())}
function idealReady25(m){return shift(m,4)<=today&&Array.from({length:5},(_,i)=>db.days[shift(m,i)]).every(d=>d&&route6.every(r=>d.checks?.[r.i])&&[0,1].every(r=>d.routines8?.[r]?.filter(Boolean).length===3))}
function idealWeek25(m){return !!db.weeks[m]?.ideal25&&idealReady25(m)}
function consoleCap25(k){return isWeekend25(k)?idealWeek25(monday(k))?90:60:Math.min(90,Math.max(0,Number(db.settings.weekday)||0))}
baseFor=function(k){return isWeekend25(k)?Math.min(60,Math.max(0,Number(db.settings.base)||0)):consoleCap25(k)};
allowed=function(k){return Math.min(consoleCap25(k),baseFor(k)+Math.max(0,Number(playDay(k).extra)||0))};
const buyTimeBefore25=buyTime;
buyTime=function(k){if(!isWeekend25(k)||k<today||monday(k)!==monday(today)||allowed(k)+15>consoleCap25(k)||balance()<db.settings.rate)return;db.purchases.push({id:'time',cost:db.settings.rate,week:monday(today),status:'owned',date:k});playDay(k).extra+=15;update()};
function idealConfirm25(m,on){if(!parent||m!==monday(date)||on&&!idealReady25(m))return;week(m).ideal25=!!on;save();render()}
const parentBefore25=parentView;
parentView=function(){let html=parentBefore25();if(!parent)return html;const m=monday(date),ready=idealReady25(m);html=html.replace(/(<input id="limit"[^>]*value=")[^"]*(")/,(_,a,b)=>a+'90'+b).replace(/(<input id="base"[^>]*value=")[^"]*(")/,(_,a,b)=>a+Math.min(60,db.settings.base)+b);html=html.replace('<input id="limit"','<input readonly id="limit"').replace('Лимит дня, мин','Предел идеального выходного, мин');return html+'<section><h2>Общий лимит консоли</h2><p>Суббота 60 минут + воскресенье 60 минут = 120 минут. При идеальной неделе — по 90 минут, всего 180. Базовое время и все покупки за монеты и кристаллы входят в этот общий предел. Переноса неиспользованных минут между днями нет.</p><p>Идеальная неделя: с понедельника по пятницу завершены все пять учебных этапов, три утренних и три вечерних дела ежедневно. Оценки не влияют. Подтверждение доступно с пятницы.</p><label><input type="checkbox" '+(idealWeek25(m)?'checked':'')+' '+(!ready?'disabled':'')+' onchange="idealConfirm25(\''+m+'\',this.checked)">Подтвердить идеальную неделю '+m+'</label><p>'+ (ready?'Все дела выполнены. Подтвердите результат вместе.':'Пока выполнены не все условия.')+'</p><p>База выходного остаётся вашим бесплатным временем (до 60 минут); дополнительные минуты покупаются в пределах общего лимита. Старые записи не удаляются, но доступное время ограничено новым пределом.</p></section>'};
const settingsBefore25=settingsSave;
settingsSave=function(){if(!parent)return;const limit=document.getElementById('limit'),base=document.getElementById('base');if(Number(base?.value)>60)return alert('Базовое время выходного не больше 60 минут');if(limit)limit.value=90;settingsBefore25()};
function initConsole25(){db.settings.limit=90;db.settings.base=Math.min(60,Math.max(0,Number(db.settings.base)||0))}
const contentBefore25=content11;
content11=function(){
 if(focus11==='console25'){
  const m=monday(today),i=cursor11%2,k=shift(m,5+i),cap=consoleCap25(k),used=playDay(k).used||0;
  return card11((i?'Воскресенье':'Суббота')+' · '+k,'Базовое и купленное время считаются вместе. Неиспользованные минуты на другой день не переносятся.',`Доступно ${allowed(k)} из ${cap} мин · использовано ${used} · осталось ${Math.max(0,allowed(k)-used)}` ,"open11('family',0)",'Выбрать бонус консоли')+pager11(i,2,"open11('console25',")+'<p class="how11">Общий предел выходных: '+(idealWeek25(m)?'180 минут (90 + 90). Идеальная неделя подтверждена.':'120 минут (60 + 60). При идеальной неделе — 180 минут.')+'</p>';
 }
 let html=contentBefore25();if(['menu','family'].includes(focus11))html+=action11('Моё время на консоли',"open11('console25')");return html;
};

const economyBefore25=economyWeek;
economyWeek=function(m){return economyBefore25(m).replace(/<button([^>]*onclick="buyTime\('([^']+)'\)"[^>]*)>/g,(all,attrs,k)=>allowed(k)+15>consoleCap25(k)&&!attrs.includes('disabled')?'<button disabled'+attrs+'>':all).replace(/Дневной предел \d+ мин\./,'Общий предел выходного '+consoleCap25(shift(m,5))+' мин; двух выходных '+(consoleCap25(shift(m,5))+consoleCap25(shift(m,6)))+' мин.')};
