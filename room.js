const previous9={rug:'rug',tree:'plant',lantern:'lamp',nest:'bed'};
const furniture9={rug:['Ковёр',5],bed:['Кроватка',10],lamp:['Светильник',5],plant:['Деревце',10],picture:['Картина',15]};
const themes9=[
 ['Осенний лес','#a64325','#f09033','#ffe3a1','◆',12],
 ['Зимняя сказка','#245794','#52bfef','#e9fcff','❄',183],
 ['Весенний сад','#277465','#58c891','#ffebac','✿',110],
 ['Летнее солнце','#883573','#ef7596','#ffed82','☀',318]
];
function room9(){
 let p=db.pet6;
 if(!p.room9){
   p.room9={gems:0,won:0,bought:{},placed:{},sets:{},prizes:{}};
   for(const [old,id] of Object.entries(previous9)){
    if(p.owned[old])p.room9.bought[id]=true;
    if(p.equipped[old])p.room9.placed[id]=true
   }
 }
 const m=p.room9;
 for(const [key,entry] of Object.entries(journal62().entries)){
   if(!/^quarter:\d{4}:[1-4]$/.test(key))continue;
   const q=Number(key.slice(-1)),month=Number((db.dates63?.[q-1]||dates63[q-1]).slice(5,7));
   const season=month===12||month<=2?1:month<=5?2:month<=8?3:0;
   entry.season9??=season;
   m.sets[entry.season9]=true
 }
 return m
}
function furnish9(id){
 const m=room9(),row=furniture9[id];if(!row)return;
 if(!m.bought[id]){
  if(m.gems<row[1])return show8('room','Сыграй в мини-игру за 5 кристаллов');
  m.gems-=row[1];m.bought[id]=true
 }
 m.placed[id]=!m.placed[id];
 const old=Object.keys(previous9).find(k=>previous9[k]===id);
 if(old){db.pet6.owned[old]=true;db.pet6.equipped[old]=m.placed[id]}
 if((id==='bed'||id.startsWith('bed24_'))&&!m.placed[id])m.sleep=false;
 save();show8('room',m.placed[id]?'Теперь уютнее!':'Убрано в шкаф')
}
function sleep9(){
 let m=room9();if(!m.placed.bed||!age63()||db.pet6.type==null)return;
 m.sleep=!m.sleep;if(m.sleep)m.rest=today;
 save();show8(page8==='wear'?'day':page8,m.sleep?'Сладких снов…':'Доброе утро!')
}
function market9(){
 let m=room9();
 return '<h2>Моя комната</h2>'+btn8('Мини-игры · +5 кристаллов',"go62('games')",'row8 on8')+
 Object.entries(furniture9).map(([id,[label,cost]])=>btn8('<img alt="" src="'+(id==='picture'?'assets/rooms/world7-main.webp':'assets/sprites/'+({lamp:'lantern',plant:'tree'}[id]||id)+'.webp')+'"><span>'+label+'</span><strong>'+(m.placed[id]?'Убрать':m.bought[id]?'Поставить':'Купить · '+cost+' ♦')+'</strong>',"furnish9('"+id+"')",'row8 buy9')).join('')
}
// Render the night pose independently of the wardrobe and its preview.
function sleeping34(type){
 return `<img class="sleep34" src="assets/sleep/${type}.webp" alt="${typeNames6[type]} дракон спит под одеялом">`
}
function scene9(alive){
 const m=room9(),p=m.placed,asleep=alive&&m.sleep;
 return `<div class="space9 ${asleep?'night9':''}">
 <div class="floor9"></div><div class="window9"><i></i></div>
 ${p.picture?'<div class="picture9">✦</div>':''}
 ${p.lamp?'<div class="lamp9"></div>':''}
 ${p.plant?'<img class="tree9" src="assets/sprites/tree.webp" alt="Деревце">':''}
 ${p.rug?'<div class="rug9"><i>✦　✧　✦</i></div>':''}
 ${p.bed?`<div class="bed9"><div></div><i></i></div>`:''}
 ${['shelf','crystals','fountain','ball'].map(id=>db.pet6.equipped[id]?'<img class="extra10 '+id+'10" src="assets/sprites/'+id+'.webp" alt="">':'').join('')}
 <div class="model8">${asleep?sleeping34(db.pet6.type):dragon8(alive?db.pet6.type:null)}</div>
 ${asleep?'<div class="quilt9">✦　☾　✦</div><b class="zzz9">z Z</b>':''}</div>
 <div class="actions9">${alive&&!asleep?btn8(db.pet6.meal8===today?'Сыт ✓':'Покормить','care8()','meal8'):''}
 ${alive&&p.bed?btn8(asleep?'Разбудить':'Спать','sleep9()','meal8'):''}</div>`
}
function goals9(){
 let m=room9(),d=day(today);
 return [['Утренний ритуал','Заверши три утренних дела',d.routines8?.[0]?.filter(Boolean).length===3],
 ['Заботливый друг','Покорми дракончика',db.pet6.meal8===today],
 ['Знаток','Закончи все пять этапов уроков',route6.every(r=>d.checks[r.i])],
 ['Сладкие сны','Уложи дракона в кроватку',m.rest===today]]
}
function prize9(i,afterSave){
 const m=room9(),key=today+'-'+i;
 if(!goals9()[i]?.[2]||m.prizes[key])return;
 if(date!==today)return;const n=grant26('quest:'+i,5);m.prizes[key]=true;save();if(afterSave)return afterSave();show8('goals',n?'+'+n+' кристаллов!':'Квест выполнен. Лимит наград уже достигнут.')
}
function quests9(){
 const m=room9();
 return '<h2>Квесты дня</h2>'+goals9().map(([name,task,ok],i)=>'<div class="quest9"><b>'+name+'</b><br>'+task+(m.prizes[today+'-'+i]?'<p>✓ Награда получена</p>':ok?btn8('Забрать 5 ♦','prize9('+i+')','row8 on8'):' · 5 ♦')+'</div>').join('')+btn8('Обставить комнату',"show8('room')",'row8')
}
function set9(i){
 const m=room9();if(!m.sets[i])return;
 m.outfit=m.outfit===i?null:i;m.sleep=false;save();show8('wear')
}
function necklace9(){
 const m=room9();
 if(!m.jewel){
  if(m.gems<5)return show8('wear','Нужно 5 кристаллов');
  m.gems-=5;m.jewel=true
 }
 m.chain=!m.chain;m.sleep=false;save();show8('wear')
}
function looks9(){
 let m=room9();
 return btn8('Ожерелье · '+(m.chain?'Снять':m.jewel?'Надеть':'Купить за 5 ♦'),'necklace9()','row8')+
 '<h2>Сезонные наряды</h2><p>После подтверждения четверти родителем откроется комплект по сезону её окончания. Внутри курточка, носочки и крылья.</p>'+
 themes9.map(([title],i)=>btn8('<span class="sample8">'+dragon8(db.pet6.type,true,{outfit:i})+'</span>'+title+' · '+(!m.sets[i]?'Закрыто':m.outfit===i?'Снять':'Надеть'),m.sets[i]?'set9('+i+')':"show8('quarter')",'row8')).join('')+btn8('Итоги четверти',"show8('quarter')",'row8')
}
let fabric10=0;
function outfit9(type,i,chain){
 const [,,l,r]=shapes8[type],y=typeof fit12==='undefined'?shapes8[type][4]:fit12[type].y,theme=themes9[i];
 let layer='';
 if(theme){
 const [,dark,light,trim,mark]=theme;
 const gid="silk"+(++fabric10);
 const feet=[[[34,174],[64,179],[96,174]],[[36,174],[64,179],[95,174]],[[34,174],[62,178],[95,175]],[[35,174],[61,180],[92,175]],[[34,174],[61,179],[95,175]],[[35,174],[63,179],[94,175]]][type];
 layer=`<defs><linearGradient id="${gid}" x2="95%" y2="35%"><stop stop-color="${dark}"/><stop offset=".34" stop-color="${light}"/><stop offset=".64" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><g stroke-linejoin="round" stroke="${dark}" stroke-width="1.5">
 <path fill="${dark}" d="M${l} ${y} L${r} ${y-3} Q85 108 105 115 L97 134 L82 131 L78 149 Q58 152 39 127 L44 111Z"/>
 <path fill="url(#${gid})" d="M${l} ${y} Q60 111 60 139 L77 146 L83 120 L92 110 L${r} ${y-3}Z"/>
 <path fill="none" stroke="${trim}" stroke-width="4" d="M40 126 Q56 148 78 147 M48 96 Q63 104 82 92"/>
 <text x="68" y="126" font-size="16" stroke="none" text-anchor="middle" fill="${trim}">${mark}</text>
 ${feet.map(([x,y])=>`<g transform="translate(${x} ${y})"><path fill="url(#${gid})" d="M-5 -14 L11 -13 L9 6 Q-21 11 -15 1 L-6 -5Z"/><path stroke="${trim}" stroke-width="5" d="M-6 -12L12 -11 M-12 0L-10 6"/></g>`).join('')}
 </g>`
 }
 if(chain)layer+=`<path d="M${l} ${y+4} Q56 121 66 117 Q80 110 ${r} ${y+2}" stroke="#82441c" stroke-width="4" fill="none"/><path d="M${l} ${y+4} Q56 121 66 117 Q80 110 ${r} ${y+2}" stroke="#ffdf73" stroke-width="3" stroke-dasharray="3 1" fill="none"/><path d="M66 114l6 6-6 10-6-10Z" fill="#26bec7" stroke="#ffe998" stroke-width="2"/>`;
 return layer
}
function mask9(type){
 const x=[65,63,64,61,62,61][type],y=[69,69,69,69,67,68][type];
 return `<g transform="translate(${x} ${y})"><path d="M-31 -5 Q-16 -9 29 -15" fill="none" stroke="#483865" stroke-width="5"/><path d="M-35 -11 Q-27 -17 -19 -8 Q-1 -17 14 -11 Q24 -3 13 8 Q0 16 -14 4 L-21 2 Q-32 6 -35 -11Z" fill="#53477a" stroke="#ffdda0" stroke-width="1.5"/><path d="M-31 -6 Q-28 -1 -25 -5 M-8 0 Q0 7 8 -2" stroke="#fff1d2" fill="none" stroke-width="2.5"/></g>`
}
function wing9(type,season){
 const [x,y]=[[126,66],[126,68],[125,74],[121,65],[125,66],[127,69]][type];
 const [,dark,light,trim,mark]=season;
 return `<g transform="translate(${x} ${y})" stroke-linejoin="round"><path d="M-35 47 Q-5 37 -4 5 Q-1 -9 24 -13 L15 -5 Q58 -2 69 37 Q49 23 43 57 Q27 38 19 63 Q8 45 -14 47Z" fill="${dark}" stroke="${trim}" stroke-width="1.6"/>
 <path d="M-16 39 Q0 29 1 4 Q12 18 15 50 Q5 41 -16 39 M6 2 Q31 15 41 46 Q31 36 21 51 Q17 19 6 2 M15 0 Q46 2 62 29 Q50 23 45 39 Q39 18 15 0" fill="${light}"/>
 <path d="M-27 44 Q-4 35 -2 6 Q0 -5 16 -8" fill="none" stroke="${trim}" stroke-width="3"/><text x="27" y="33" fill="${trim}" font-size="13" text-anchor="middle">${mark}</text></g>`
}
