const designs24=['Лесной путешественник','Звёздный оракул','Морской хранитель'];
const variantNames24={bed:['Лесная ладья','Лунная крепость','Жемчужная раковина','Медный механизм','Звёздный месяц'],lamp:['Грибной фонарь','Кристалл в подвесе','Лунный светильник'],rug:['Ковёр с медальоном','Звёздный ковёр','Ковёр с волнами'],plant:['Бонсай','Светящиеся цветы','Грибной террариум'],picture:['Карта созвездий','Лист в резной раме','Карта путешествий']};
function slot24(id){return id.split('24_')[0]}
for(const [kind,names] of Object.entries(variantNames24))names.forEach((name,i)=>furniture9[kind+'24_'+i]=[name,kind==='bed'?20:10]);
furniture9.bed[0]='Солнечная мансарда';
const beds29=Object.keys(furniture9).filter(id=>slot24(id)==='bed');
function roomDesign24(){return db.roomDesign24??={theme:-1,owned:{}}}
function chooseRoom24(i){if(!Number.isInteger(i)||i< -1||i>=roomNames24.length)return;const m=roomDesign24();if(i>=0&&!m.owned[i]){if(!spend6('room24-'+i,50))return;m.owned[i]=true}m.theme=i;save();render()}
const roomNames24=['Лесная мастерская','Полярный зал','Звёздная обсерватория','Солнечная мансарда','Лунная крепость','Эльфийская роща','Медная башня','Ледяной дворец','Атлас созвездий'];
// One item per physical zone. Inventory stays intact when an item is replaced.
furniture9.showcase=['Витрина наград',10];
const caseFinish31=[0,1,3,5,0,2,1,4,3,5];
const zones24={showcase:'left',rug:'floor',bed:'large',lamp:'light',plant:'left',picture:'wall',shelf:'left',fountain:'large',ball:'accent',crystals:'accent'};
function layout24(placed,equipped){
 const slots={},active={};
 for(const id of ['shelf','fountain','ball','crystals'])if(equipped[id])slots[zones24[id]]=id;
 for(const [id,on] of Object.entries(placed))if(on&&zones24[slot24(id)])slots[zones24[slot24(id)]]=id;
 for(const id of Object.values(slots))active[id]=true;
 return active;
}
const furnishBefore24=furnish9;
furnish9=function(id){
 const m=room9();if(!furniture9[id])return;
 if(!m.placed[id]){
  if(!m.bought[id]&&m.gems<furniture9[id][1])return show8('room','Пока не хватает кристаллов');
  const zone=zones24[slot24(id)];
  for(const key of Object.keys(m.placed))if(zones24[slot24(key)]===zone)m.placed[key]=false;
  for(const key of ['shelf','fountain','ball','crystals'])if(zones24[key]===zone)db.pet6.equipped[key]=false;
 }
 furnishBefore24(id);
};
const sceneBefore24=scene9;
scene9=function(alive){
 const m=room9(),placed=m.placed,equipped=db.pet6.equipped,sleep=m.sleep,active=layout24(placed,equipped);let html;
 try{
  m.placed={};db.pet6.equipped={...equipped};
  for(const id of ['shelf','fountain','ball','crystals'])db.pet6.equipped[id]=!!active[id];
  for(const id of Object.keys(active))if(furniture9[id])m.placed[slot24(id)]=true;
  if(!m.placed.bed)m.sleep=false;
  html=sceneBefore24(alive);
 }finally{m.placed=placed;db.pet6.equipped=equipped;m.sleep=sleep}
 const theme=focus11==='room24'?cursor11-1:roomDesign24().theme;
 html=html.replace('class="space9 ',`data-room24="${theme}" class="space9 `);
 if(active.showcase){
  const finish=caseFinish31[theme+1]??0;
  html=html.replace('<div class="model8">','<div class="case31" role="img" aria-label="Витрина для будущих наград" style="background-image:url(assets/cases/'+finish+'.webp)"><div class="shelf31"></div></div><div class="model8">');
 }
 const bed=beds29.findIndex(id=>active[id]);
 if(bed>=0)html=html.replace('data-room24=', 'data-bed="'+bed+'" data-room24=');
 for(const id of Object.keys(active))if(slot24(id)!=='bed'&&id.includes('24_')){
  const [kind,index]=id.split('24_'),url='assets/design24/'+kind+'-'+index+'.svg';
  if(kind==='plant')html=html.replace('class="tree9" src="assets/sprites/tree.webp"',`class="tree9" src="${url}"`);
  else html=html.replace(`class="${kind==='lamp'?'lamp':kind}9"`,`class="${kind==='lamp'?'lamp':kind}9 variant24" style="background:transparent url('${url}') center/contain no-repeat"`);
 }
 return html;
};
const furnitureBefore24=furniturePage11;
furniturePage11=function(){
 const rows=Object.entries(furniture9),[id,[name,cost]]=rows[cursor11%rows.length],m=room9(),short=!m.bought[id]&&m.gems<cost;
 return card11(name,id==='showcase'?'Для будущих наград. Отделка меняется вместе с комнатой. Заменяет дерево или полку.':'Один предмет в каждой зоне. Новый вариант заменит прежний; все покупки останутся в шкафу.',m.bought[id]?'Предмет уже твой':cost+' кристаллов',short?"go62('games')":`furnish9('${id}')`,short?'Заработать кристаллы':m.placed[id]?'Убрать в шкаф':m.bought[id]?'Поставить':'Купить и поставить · '+cost+' крист.')+pager11(cursor11,rows.length,"open11('furniture',")+action11(beds29.includes(id)?'Другая кровать':'Кровати',"open11('furniture',"+Object.keys(furniture9).indexOf(beds29[(beds29.indexOf(id)+1)%beds29.length])+")")+(id==='showcase'?'':action11('Витрина наград',"open11('furniture',"+Object.keys(furniture9).indexOf('showcase')+")"))+action11('Отделка комнаты',"open11('room24')");
};
const sleepBefore24=sleep9;
sleep9=function(){const m=room9(),active=layout24(m.placed,db.pet6.equipped);if(!Object.keys(active).some(id=>slot24(id)==='bed')||!age63()||db.pet6.type==null)return;m.sleep=!m.sleep;if(m.sleep)m.rest=today;save();show8(page8==='wear'?'day':page8,m.sleep?'Сладких снов…':'Доброе утро!')};

// Shared anatomical outlines are retained. Construction details are clipped to cloth.
const scarfBefore24=scarf12,vestBefore24=vest12,mantleBefore24=mantle12;
scarf12=function(type,i,id){if(i<10)return scarfBefore24(type,i,id);const n=i-10,{x,y,w,tilt}=fit12[type],p=cloth12[i];const tails=[
 'M10 8L14 17L9 37L15 34L19 39L25 14L27 6Z',
 'M7 6Q14 15 9 23L6 32L14 29L22 35L27 13L31 5Z',
 'M12 7Q5 21 9 36L18 31L24 40L30 29L25 10Z'][n];
 return fabric12(id,p)+`<g data-layer="scarf" transform="translate(${x} ${y}) rotate(${tilt}) scale(${w/36} 1)"><path d="${tails}" fill="url(#${id})" stroke="${p[3]}" stroke-width="1"/><path d="M0 0Q15 7 33 -5L36 5Q17 18 0 10Z" fill="url(#${id})" stroke="${p[3]}"/><path d="M1 7Q16 14 35 2" fill="none" stroke="${p[4]}" stroke-width="1.3"/><path class="detailGlow24" d="${['M14 18L19 22L15 27L11 22Z','M12 17L21 23M21 17L12 23','M15 16Q25 23 14 30Q19 22 15 16Z'][n]}" fill="none" stroke="${p[4]}" stroke-width="1"/></g>`;
};
vest12=function(type,i,id){const base=vestBefore24(type,i,id);if(i<8)return base;const n=i-8,f=vestFit16[type],p=cloth12[[2,1,4,3,6,7,8,9,10,11,12][i]];const art=[
 '<path d="M45 121H57V132H47M65 124H77V134H65" fill="'+p[3]+'" stroke="'+p[4]+'"/><path d="M47 125H54M67 128H73"/>',
 '<path d="M42 126L83 116M43 136L80 126M47 146L75 136M50 110L73 153M61 108L80 142" fill="none" stroke-dasharray="2 1"/>',
 '<path d="M46 121Q61 130 78 117L70 133L64 127L56 138Z" fill="'+p[2]+'"/><path class="detailGlow24" d="M56 134L60 139L56 144L52 139Z" fill="none"/>'
 ][n];return base.replace('</g></g>',`<g clip-path="url(#${id}-cut)" stroke="${p[4]}" stroke-width=".7">${art}</g></g></g>`)};
mantle12=function(type,i,id){if(i<8)return mantleBefore24(type,i,id);const n=i-8,p=cloth12[10+n],shift=[0,0,-1,-3,-1,-1][type],d=[
 'M85 91Q104 90 112 112L143 150L157 159L137 161L122 171L105 157L92 137L77 106Z',
 'M85 91Q105 89 114 114Q131 139 163 156Q154 174 142 164Q133 179 121 166Q105 173 98 151L79 105Z',
 'M86 89Q105 94 113 113L154 148L166 159L145 159L140 175L123 164L110 172L97 149L77 106Z'][n];
 return fabric12(id,p)+`<defs><clipPath id="${id}-edge"><path d="${d}"/></clipPath></defs><g data-layer="mantle" transform="translate(${shift} 0)"><path d="${d}" fill="url(#${id})" stroke="${p[3]}" stroke-width="1.1"/><g clip-path="url(#${id}-edge)"><path d="M89 100Q103 140 146 159M97 103Q114 141 153 157" fill="none" stroke="${p[2]}" stroke-width="2"/><path class="detailGlow24" d="M118 140L124 147L118 154L112 147Z M138 151l3 4l-3 4l-3 -4Z" fill="none" stroke="${p[4]}" stroke-width="1"/></g></g>`;
};
const headBefore24=headwear17;
headwear17=function(type,kind,i,id){let h=headBefore24(type,kind,i,id);if(i<7)return h;
 if(kind==='hat')return h.replace('fill="'+['#ffe4ac','#f2f6d8','#f9dda5'][i-7]+'"','class="detailGlow24" fill="'+['#ffe4ac','#f2f6d8','#f9dda5'][i-7]+'"');
 return h;
};
// Lightweight species-clipped inlays give wings genuinely distinct construction.
const dragonBefore24=dragon8;
dragon8=function(type,wear=true,preview={}){let html=dragonBefore24(type,wear,preview);const w=Object.hasOwn(preview,'wing')?preview.wing:wear?worn8('wing'):null;if(type==null||w==null||w<7)return html;
 const n=w-7,id='wing24-'+(++premiumSerial23),path=shapes8[type][6],color=['#ffe2ab','#d0f0ee','#e0c3f5'][n];
 const art=[
 '<path d="M128 69L141 102L155 84L167 115L183 95M128 69L118 115M141 102L128 122M155 84L148 127"/>',
 '<path d="M126 70Q155 82 182 111M126 70Q142 98 151 130M126 70Q130 97 113 119"/><path d="M134 89L145 96L138 110L129 103Z M158 98L171 106L162 120L152 113Z"/>',
 '<path d="M128 73L145 91L163 83L181 108L160 120L141 110L122 120Z"/><path d="M145 86v10m-5 -5h10M160 115v10m-5 -5h10"/>'
 ][n];return html.replace('</svg>',`<defs><clipPath id="${id}"><path d="${path}"/></clipPath><mask id="${id}-alpha" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><image href="assets/sprites/${types6[type]}.webp" width="200" height="200"/></mask></defs><g data-design24="wing" mask="url(#${id}-alpha)" class="detailGlow24" clip-path="url(#${id})" stroke="${color}" fill="none" stroke-width=".8">${art}</g></svg>`)};
const contentBefore24=content11;
content11=function(){
 if(focus11==='room24'){const i=cursor11-1,m=roomDesign24(),owned=i<0||m.owned[i];return card11(i<0?'Родная мансарда':roomNames24[i],'Меняются отделка стен и пола. Окно, форма комнаты и места предметов сохраняются.',owned?'Отделка доступна':'50 монет',!owned&&balance()<50?"open11('tasks')":`chooseRoom24(${i})`,!owned&&balance()<50?'К полезным делам':m.theme===i?'Выбрано':owned?'Применить':'Купить и применить')+pager11(cursor11,roomNames24.length+1,"open11('room24',")+action11('Мебель',"open11('furniture')")}
 let html=contentBefore24();
 if(focus11==='closet'){const first={cape:10,vest:8,mantle:8,hat:7,wing:7}[kind11],n=cursor11-first,names={cape:['Шарф с застёжкой','Двойной шейный платок','Шарф с листовидными концами'],vest:['Жилет путешественника с карманами','Стёганый жилет','Жилет с накладным воротником'],mantle:['Походный плащ','Плащ с фестонами','Звёздная мантия'],hat:['Корона с лепестками','Башенная корона','Корона с кристальным гребнем'],horn:['Руническая гравировка','Ледяные насечки','Звёздная инкрустация'],wing:['Листовые прожилки','Мозаичные перепонки','Крылья созвездий']};if(n>=0&&n<3)html=html.replace(/(<h1>).*?(<\/h1>)/,'$1'+names[kind11][n]+'$2')}
 return html;
};
const careBefore24=carePage11;
carePage11=function(){const m=room9(),placed=m.placed;try{m.placed={...placed,bed:Object.keys(layout24(placed,db.pet6.equipped)).some(id=>slot24(id)==='bed')};return careBefore24()}finally{m.placed=placed}};
function normalizeRoom24(){const m=room9(),active=layout24(m.placed,db.pet6.equipped);for(const id of Object.keys(m.placed))m.placed[id]=!!active[id];for(const id of ['shelf','fountain','ball','crystals'])db.pet6.equipped[id]=!!active[id]}
const equipBefore24=equipItem7;
equipItem7=function(i){const id=items6[i]?.[0],p=db.pet6;if(p.owned[id]&&!p.equipped[id]&&zones24[id]){const m=room9(),zone=zones24[id];for(const key of Object.keys(m.placed))if(zones24[slot24(key)]===zone)m.placed[key]=false;for(const key of ['shelf','fountain','ball','crystals'])if(key!==id&&zones24[key]===zone)p.equipped[key]=false}equipBefore24(i)};
