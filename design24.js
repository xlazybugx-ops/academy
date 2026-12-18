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
 for(const id of Object.keys(active)){
  const kind=slot24(id),base={picture:0,lamp:4,plant:8,rug:12}[kind];
  if(base==null)continue;
  const index=id===kind?base:base+1+Number(id.split('24_')[1]);
  const url='assets/art35/room'+index+'.webp';
  if(kind==='plant')html=html.replace('class="tree9" src="assets/sprites/tree.webp"',`class="tree9" src="${url}"`);
  else html=html.replace(`class="${kind}9"`,`class="${kind}9" style="background-image:url('${url}')"`);
 }
 return html;
};
const furnitureBefore24=furniturePage11;
furniturePage11=function(){
 const rows=Object.entries(furniture9),[id,[name,cost]]=rows[cursor11%rows.length],m=room9(),short=!m.bought[id]&&m.gems<cost;
 return card11(name,id==='showcase'?'Для будущих наград. Отделка меняется вместе с комнатой. Заменяет дерево или полку.':'Один предмет в каждой зоне. Новый вариант заменит прежний; все покупки останутся в шкафу.',m.bought[id]?'Предмет уже твой':cost+' кристаллов',short?"go62('games')":`furnish9('${id}')`,short?'Заработать кристаллы':m.placed[id]?'Убрать в шкаф':m.bought[id]?'Поставить':'Купить и поставить · '+cost+' крист.')+pager11(cursor11,rows.length,"open11('furniture',")+action11(beds29.includes(id)?'Другая кровать':'Кровати',"open11('furniture',"+Object.keys(furniture9).indexOf(beds29[(beds29.indexOf(id)+1)%beds29.length])+")")+(id==='showcase'?'':action11('Витрина наград',"open11('furniture',"+Object.keys(furniture9).indexOf('showcase')+")"))+action11('Отделка комнаты',"open11('room24')");
};
const sleepBefore24=sleep9;
sleep9=function(){const m=room9(),active=layout24(m.placed,db.pet6.equipped);if(!Object.keys(active).some(id=>slot24(id)==='bed')||!age63()||db.pet6.type==null)return;m.sleep=!m.sleep;if(m.sleep)m.rest=today;save();show8('day',m.sleep?'Сладких снов…':'Доброе утро!')};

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
