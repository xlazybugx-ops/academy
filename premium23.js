const premiumKinds23=['Аура','Амулет','Нимб','Волшебные искры'];
const premiumThemes23=[['Солнечный','#ffd276',40],['Лунный','#bce9fa',45],['Аметистовый','#d5a5fa',50]];
function premium23(){return db.premium23??={owned:{},worn:{}}}
function premiumEquip23(i){if(!Number.isInteger(i)||i<0||i>=12||!age63())return;const p=premium23(),slot=Math.floor(i/3),cost=premiumThemes23[i%3][2];if(p.worn[slot]===i){delete p.worn[slot]}else{if(!p.owned[i]){if(!spend6('premium23-'+i,cost))return; p.owned[i]=true}if(p.worn[slot]==null&&Object.keys(p.worn).length>=2)delete p.worn[Object.keys(p.worn)[0]];p.worn[slot]=i}save();render()}
let premiumSerial23=0;
const dragonBefore23=dragon8;
dragon8=function(type,wear=true,preview={}){
 const equipped={...(wear?premium23().worn:{})};
 if(Number.isInteger(preview.premium)){const slot=Math.floor(preview.premium/3);delete equipped[slot];equipped[slot]=preview.premium}
 while(Object.keys(equipped).length>2){const keep=Number.isInteger(preview.premium)?String(Math.floor(preview.premium/3)):null;delete equipped[Object.keys(equipped).find(k=>k!==keep)]}
 const m=room9(),chain=m.chain;let html;
 try{if(equipped[1]!=null)m.chain=false;html=dragonBefore23(type,wear,preview)}finally{m.chain=chain}
 if(type==null)return html;
 let front='',back='';
 for(const [slot,n] of Object.entries(equipped)){
  const i=n%3,[x,y]=headFit17[type];
  let art='';
  if(slot==='0')art=art35('head',13+i,25,160,135,36);
  if(slot==='1')art=chain12(type,i);
  if(slot==='2')art=art35('head',10+i,x-28,-16,60,21);
  if(slot==='3'){
   const points=html.includes('data-layer="wing"')?[[133,77],[151,60],[121,99]]:[[94,133],[107,149],[96,154]];
   art=points.map(([a,b],j)=>`<g class="spark23 spark23-${j}">${art35('horn',10+i,a-5,b-5,10,10)}</g>`).join('')
  }
  const layer=`<g data-premium="${slot}" class="glow23">${art}</g>`;
  if(slot==='0')back+=layer;else front+=layer;
 }
 return html.replace(/(<svg\b[^>]*>)/,'$1'+back).replace(/<\/svg>$/,front+'</svg>');
};
const contentBefore23=content11;
content11=function(){
 if(focus11==='premium'){
  const i=cursor11%12,slot=Math.floor(i/3),[theme,,cost]=premiumThemes23[i%3],p=premium23(),active=p.worn[slot]===i,owned=p.owned[i];
  return card11(theme+' · '+premiumKinds23[slot],'Особое украшение с мягким свечением. Одновременно до двух эффектов. Третий заменит один из активных; покупка сохранится.',owned?'Уже твоё':cost+' монет',balance()<cost&&!owned?"open11('tasks')":`premiumEquip23(${i})`,active?'Снять':owned?'Надеть':balance()<cost?'К полезным делам':'Купить и надеть',preview11(dragon8(db.pet6.type,true,{premium:i})))+pager11(i,12,"open11('premium',")+action11('Другие украшения',"open11('jewels12')");
 }
 let html=contentBefore23();if(['jewels12','wardrobe-menu'].includes(focus11))html+=action11('Особые украшения ✦',"open11('premium')");return html;
};
