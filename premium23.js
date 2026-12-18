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
 const uid='premium23-'+(++premiumSerial23);let front='',back='';
 for(const [slot,n] of Object.entries(equipped)){
  const color=premiumThemes23[n%3]?.[1];if(!color)continue;
  const id=uid+'-'+slot,glow=`<defs><filter id="${id}" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="1.3"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  let art='';
  if(slot==='0')art='<ellipse cx="99" cy="178" rx="60" ry="10" fill="none" stroke-width="1.4"/><ellipse cx="99" cy="178" rx="49" ry="7" fill="none" stroke-width=".6" stroke-dasharray="3 7"/>';
  if(slot==='0'&&n%3===1)art='<path d="M39 178L72 170L109 180L142 170L159 180L121 186L72 184Z" fill="none" stroke-width="1"/><g fill="'+color+'"><circle cx="39" cy="178" r="1.7"/><circle cx="72" cy="170" r="1.7"/><circle cx="109" cy="180" r="1.7"/><circle cx="142" cy="170" r="1.7"/></g>';
  if(slot==='0'&&n%3===2)art='<path d="M99 181Q40 161 43 179Q60 193 99 181Q67 157 84 166Q99 164 99 181Q112 159 126 168Q139 173 99 181Q155 161 157 179Q135 193 99 181Z" fill="none" stroke-width="1"/>';
  if(slot==='1'){const {x,y}=fit12[type];art=`<path d="M${x} ${y+6}Q${x+16} ${y+34} ${x+35} ${y+3}" fill="none" stroke-width="1.4"/><path d="M${x+16} ${y+23}l4 6l-4 6l-4 -6Z" fill="${color}" stroke="#fff6d5" stroke-width=".7"/>`}
  if(slot==='1'&&n%3!==0){const {x,y}=fit12[type];art=art.slice(0,art.indexOf('<path d="M'+(x+16)))+(n%3===1?`<path d="M${x+19} ${y+24}q-10 2 -7 10q5 5 10 0q-8 1 -3 -10Z" fill="${color}" stroke="#fff6d5" stroke-width=".6"/>`:`<path d="M${x+14} ${y+27}l4 -6l4 6l-4 9Z M${x+20} ${y+29}l3 -4l3 4l-3 6Z" fill="none" stroke-width="1"/>`)}
  if(slot==='2'){const [x,y]=headFit17[type];art=`<ellipse cx="${x+7}" cy="${Math.max(-5,y-46)}" rx="26" ry="5" fill="none" stroke-width="1.2" stroke-dasharray="${n%3===0?'3 2':n%3===1?'14 3':'1 3'}"/>`}
  if(slot==='2'&&n%3!==0){const [x,y]=headFit17[type],cy=Math.max(-4,y-45);art=n%3===1?`<ellipse cx="${x+7}" cy="${cy}" rx="25" ry="4" fill="none" stroke-width=".7"/><path d="M${x-12} ${cy-4}L${x+28} ${cy+4}M${x+3} ${cy-7}L${x+11} ${cy+7}" fill="none" stroke-width=".8"/>`:`<path d="M${x-17} ${cy}Q${x-6} ${cy-9} ${x+7} ${cy}Q${x+20} ${cy-9} ${x+32} ${cy}Q${x+20} ${cy+8} ${x+7} ${cy}Q${x-6} ${cy+8} ${x-17} ${cy}Z" fill="none" stroke-width="1"/>`}
  if(slot==='3'){
   const wing=html.match(/data-layer="wing"[^>]*>(<image[^>]+>)/);
   const points=wing?[[132,80],[152,92],[145,67],[120,98],[153,55]]:[[90,137],[106,150],[99,128],[115,158],[90,155]];
   art=(wing?`<defs><mask id="${id}-alpha" mask-type="alpha">${wing[1]}</mask></defs><g mask="url(#${id}-alpha)">`:'<g>')+points.map(([x,y],j)=>`<path class="spark23 spark23-${j%3}" d="${n%3===0?`M${x-2} ${y}h4M${x} ${y-2}v4`:n%3===1?`M${x-2} ${y-2}l4 4M${x+2} ${y-2}l-4 4M${x} ${y-3}v6`:`M${x-4} ${y+2}l5 -3l-1 3Z`}" fill="none" stroke-width=".8"/>`).join('')+'</g>';
  }
  const layer=glow+`<g data-premium="${slot}" class="glow23" stroke="${color}" filter="url(#${id})">${art}</g>`;
  if(slot==='0')back+=layer;else front+=layer;
 }
 html=html.replace(/(<svg\b[^>]*>)/,'$1'+back);return html.replace('</svg>',front+'</svg>');
};
const contentBefore23=content11;
content11=function(){
 if(focus11==='premium'){
  const i=cursor11%12,slot=Math.floor(i/3),[theme,,cost]=premiumThemes23[i%3],p=premium23(),active=p.worn[slot]===i,owned=p.owned[i];
  return card11(theme+' · '+premiumKinds23[slot],'Особое украшение с мягким свечением. Одновременно до двух эффектов. Третий заменит один из активных; покупка сохранится.',owned?'Уже твоё':cost+' монет',balance()<cost&&!owned?"open11('tasks')":`premiumEquip23(${i})`,active?'Снять':owned?'Надеть':balance()<cost?'К полезным делам':'Купить и надеть',preview11(dragon8(db.pet6.type,true,{premium:i})))+pager11(i,12,"open11('premium',")+action11('Другие украшения',"open11('jewels12')");
 }
 let html=contentBefore23();if(['jewels12','wardrobe-menu'].includes(focus11))html+=action11('Особые украшения ✦',"open11('premium')");return html;
};
