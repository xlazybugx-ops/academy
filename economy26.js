function currentDay26(){if(fmt(new Date())===today)return true;save();location.reload();return false}
function economy26(){return db.economy26??={receipts:{},plans:{},purchases:[],activities:['film','board']}}
function plan26(){const e=economy26(),m=monday(today);if(!e.plans[m]){
 const f=family22(),ids=e.activities.filter(id=>!gameMinutes25(id)&&f.config[id]?.enabled).slice(0,2);for(const [id] of familyCatalog22)if(ids.length<2&&!gameMinutes25(id)&&f.config[id]?.enabled&&!ids.includes(id))ids.push(id);
 e.plans[m]={base:Math.min(60,baseFor(shift(m,5))),rate:f.config.console?.cost||15,games:[['console',1],['minecraft',2]].filter(([id])=>f.config[id]?.enabled).map(([id,units])=>({units,cost:f.config[id].cost})),activities:ids.map(id=>({id,cost:f.config[id].cost})),created:today};
 }return e.plans[m]}
function gemCap26(){const p=plan26(),limit=idealWeek25(monday(today))?90:60,units=Math.floor(Math.max(0,limit-p.base)/15),dp=Array(units+1).fill(0);for(let n=1;n<=units;n++)for(const g of p.games||[{units:1,cost:p.rate}])if(g.units<=n)dp[n]=Math.max(dp[n],dp[n-g.units]+g.cost);return dp[units]*2+p.activities.reduce((s,x)=>s+x.cost,0)}
function used26(asset,dayOnly=false){return Object.values(economy26().receipts).filter(r=>r.asset===asset&&(dayOnly?r.date===today:monday(r.date)===monday(today))).reduce((s,r)=>s+r.amount,0)}
function limit26(asset,dayOnly=false){return asset==='gems'?(dayOnly?20:gemCap26()):asset==='coins'?(dayOnly?5:25):(dayOnly?10:50)}
function remaining26(asset){if(admin62&&asset!=='xp')return Infinity;return Math.max(0,Math.min(limit26(asset,true)-used26(asset,true),limit26(asset)-used26(asset)))}
function record26(source,asset,amount){if(!currentDay26())return null;const e=economy26(),key=today+':'+asset+':'+source;if(e.receipts[key])return null;const actual=Math.max(0,Math.min(amount,remaining26(asset)));e.receipts[key]={source,asset,amount:actual,date:today};return actual}
function grant26(source,amount){if(date!==today)return 0;const actual=record26(source,'gems',amount);if(actual==null)return 0;room9().gems+=actual;collect37("gem",actual);return actual}
const awardBefore26=award62;
award62=function(id,x,c,t=0){const stamped=id.match(/\d{4}-\d{2}-\d{2}/)?.[0];if(stamped&&stamped!==today)return false;if(journal62().entries[id])return false;
 const coins=record26(id,'coins',Math.max(0,c))??0,xp=record26(id,'xp',Math.max(0,x))??0;const ok=awardBefore26(id,xp,coins,t);if(ok)collect37("coin",coins);return ok};
function usefulToday26(){const d=db.days[today];return !!(d?.checks?.some(Boolean)||d?.routines8?.some(a=>a.some(Boolean)))}
awardTrial7=function(){const m=room9();m.won++;if(admin62){m.gems+=5;collect37('gem',5);return '+5 кристаллов · тест'}if(!usefulToday26()||date!==today){save();return 'Тренировка завершена. Кристаллы доступны после полезного дела сегодня.'}const n=grant26('game',5);save();return n?'+'+n+' кристаллов!':'Тренировка завершена. Награда за игру уже получена или достигнут лимит.'};
questDone11=function(i){const before=room9().gems;prize9(i);const n=room9().gems-before;if(n>0)win11('Квест выполнен!','+'+n+' кристаллов','quests')};
// Archived dates can be viewed, but their child task state cannot be rewritten.
for(const name of ['toggleHome','step6','reviewToggle','finish6','tick8']){const before=window[name];window[name]=function(...args){if(date!==today||!currentDay26())return;const coins=balance();const value=before(...args);if(name==='tick8'){const n=balance()-coins;note8=n?'+'+n+' мон.':'Дело отмечено. Лимит монет на сегодня уже достигнут.';render()}return value}}
const spendBefore26=spend6;
function purchases26(){return economy26().purchases.filter(p=>monday(p.date)===monday(today)).length}
spend6=function(id,cost){const item=id!=='food';if(admin62)return true;if(item&&purchases26()>=2){note8='На этой неделе уже получены две новые вещи. Следующая покупка — на следующей неделе.';return false}if(!spendBefore26(id,cost))return false;if(item)economy26().purchases.push({id,date:today});return true};
const furnishBefore26=furnish9;
furnish9=function(id){const m=room9(),fresh=!m.bought[id];if(fresh&&purchases26()>=2)return show8('room','Две новые вещи за неделю уже получены. Купленные вещи можно переставлять бесплатно.');furnishBefore26(id);if(fresh&&m.bought[id]){economy26().purchases.push({id,date:today});save()}};
const requestBefore26=requestFamily22;
requestFamily22=function(id){if(!admin62&&!gameMinutes25(id)){
 const requests=family22().requests.filter(r=>!gameMinutes25(r.id)&&r.status!=='cancelled'&&(r.week26||monday(fmt(new Date(r.created))))===monday(today));
 if(requests.length>=2){note8='На этой неделе уже выбраны два семейных бонуса.';render();return}
 }const n=family22().requests.length;requestBefore26(id);if(family22().requests.length>n){family22().requests.at(-1).week26=monday(today);save()}};
const resolveBefore26=resolveFamily22;
resolveFamily22=function(i,status){const r=family22().requests[i];if(status==='approved'&&r&&gameMinutes25(r.id)){const k=document.getElementById('family-date-'+i)?.value;if(!k||monday(k)!==monday(today))return alert('Игровой бонус выбирается на выходные текущей недели')}resolveBefore26(i,status)};
function savePlan26(){if(!parent)return;const a=document.getElementById('plan26-a').value,b=document.getElementById('plan26-b').value;if(a===b)return alert('Выберите две разные активности');economy26().activities=[a,b];save();render()}
const parentBefore26=parentView;
parentView=function(){let h=parentBefore26();if(!parent)return h;const e=economy26(),items=familyCatalog22.filter(([id])=>!gameMinutes25(id));return h+'<section><h2>План семейных наград</h2><p>Две активности для расчёта недельного бюджета. Новый выбор и новые цены действуют со следующей недели; начатый план фиксируется. Идеальная неделя увеличивает только часть бюджета на консоль.</p>'+['a','b'].map((k,i)=>'<label>Активность '+(i+1)+'<select id="plan26-'+k+'">'+items.map(([id,n])=>'<option value="'+id+'" '+(e.activities[i]===id?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>').join('')+'<button onclick="savePlan26()">Сохранить следующий недельный план</button><p>Начислено кристаллов за неделю '+used26('gems')+' / '+gemCap26()+'. Монет '+used26('coins')+' / 25. Новых вещей '+purchases26()+' / 2.</p></section>'};
const contentBefore26=content11;
content11=function(){let h=contentBefore26().replace('За мини-игру +5.','За первую победу дня после полезного дела — до 5 кристаллов.').replace('Награда +5 кристаллов','Награда до 5 кристаллов в пределах лимита');if(!admin62&&['family','quests'].includes(focus11))h+='<details><summary style="padding:12px;cursor:pointer">Сколько ещё можно получить?</summary><p class="bonus11">Сегодня ещё: '+remaining26('gems')+' ♦ и '+remaining26('coins')+' мон. За неделю: '+used26('gems')+' / '+gemCap26()+' ♦. Новые вещи: '+purchases26()+' / 2 за неделю.</p></details>';return h};
function initEconomy26(){const e=economy26();if(e.migrated)return;
 const add=(date,source,asset,amount)=>{if(!date||monday(date)!==monday(today))return;e.receipts[date+':'+asset+':'+source]={date,source,asset,amount}};
 for(const [id,r] of Object.entries(journal62().entries)){const d=id.match(/\d{4}-\d{2}-\d{2}/)?.[0];if(d){add(d,id,'coins',r.coins||0);add(d,id,'xp',r.xp||0)}}
 for(const key of Object.keys(family22().skills))add(key.slice(0,10),'skill:'+key,'gems',2);
 for(const key of Object.keys(room9().prizes))add(key.slice(0,10),'quest:'+key.slice(11),'gems',5);
 for(const p of db.purchases)if(typeof p.id==='string'&&p.id.startsWith('v6-')&&p.id!=='v6-food'&&p.status!=='rejected'&&p.week===monday(today))e.purchases.push({id:p.id,date:p.date||p.week});
 e.migrated=true;plan26();
}
const necklaceBefore26=necklace9;
necklace9=function(){const m=room9(),fresh=!m.jewel;if(fresh&&purchases26()>=2){note8='Две новые вещи на этой неделе уже получены.';render();return}necklaceBefore26();if(fresh&&m.jewel){economy26().purchases.push({id:'necklace',date:today});save()}};
const buyBefore26=buy;
buy=function(i){if(goods[i]?.[2]==='real'){open11('family');return}buyBefore26(i)};

document.addEventListener('visibilitychange',()=>{if(!document.hidden)currentDay26()});setInterval(currentDay26,60000);
