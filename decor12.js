// Native SVG filters fix this model's CSS-filter rendering in WebKit.
function colorFilter15(type,skin,id){
 if(!Number.isInteger(Number(skin))||!skins12[skin]?.[1])return '';
 const shift=skins12[skin][1]-[27,213,81,276,225,47][type],saturation=Number(skin)===4?.28:.65,light=Number(skin)===4?1.12:1.04;
 return toneFilter15(id,shift,saturation,light)
}
function toneFilter15(id,shift,saturation,light=1){
 return '<defs><filter id="'+id+'" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="'+shift+'"/><feColorMatrix type="saturate" values="'+saturation+'"/><feComponentTransfer><feFuncR type="linear" slope="'+light+'"/><feFuncG type="linear" slope="'+light+'"/><feFuncB type="linear" slope="'+light+'"/></feComponentTransfer></filter></defs>'
}

// Coordinates are in the same 200-unit model space as the six source sprites.
// Neck profiles follow the lower jaw. Cloth, jewellery and headwear share these anchors.
const fit12=[
 {x:46,y:92,w:36,tilt:-6}, {x:47,y:96,w:36,tilt:-5},
 {x:46,y:95,w:34,tilt:-6}, {x:44,y:101,w:35,tilt:-4},
 {x:45,y:99,w:35,tilt:-6}, {x:44,y:98,w:35,tilt:-6}
];
const cloth12=[
 ['Рубиновый','#ad2844','#e45668','#631e35','#ffe0a2'],
 ['Сливовый','#69416d','#aa75a7','#35233f','#f4ddba'],
 ['Изумрудный','#236e60','#51a68c','#163e3c','#fbe3a2'],
 ['Небесный','#347bab','#83bed9','#26465f','#e9f4ed'],
 ['Медовый','#be873d','#efcd83','#745131','#fff2c6'],
 ['Розовый','#ac607a','#e8a4b3','#623c57','#ffebce'],
 ['Хранитель леса','#346447','#8cb66a','#203c34','#ffe7a0'],
 ['Морской странник','#246b85','#70c6cb','#203c59','#fff0bd'],
 ['Солнечный рыцарь','#b45b32','#f2ac55','#643a31','#fff0b0'],
 ['Лунный чародей','#504b86','#a8a0d4','#292d50','#e4e6fa'],
 ['Рассветный феникс','#9f4155','#f6ad85','#553045','#ffe4ac'],
 ['Полярный страж','#4a7685','#b4e1df','#29434e','#f2f6d8'],
 ['Аметистовый мудрец','#715094','#c5a0de','#3c3157','#f9dda5']
];
const cuts12={
 cape:{count:13,cost:[0,15,30,20,20,25,30,30,35,35,35,40,40]},
 hat:{count:10,cost:[0,15,30,30,30,35,35,35,40,40]},horn:{count:10,cost:[0,15,30,30,30,35,35,35,40,40]},wing:{count:12,cost:[0,15,30,30,30,35,35,35,40,40,40,40]},
 vest:{count:11,cost:[10,20,25,25,30,30,35,35,35,40,40]},mantle:{count:11,cost:[15,20,30,30,30,30,35,35,35,40,40]}
};
gear8.vest=['Жилет','vest12'];gear8.mantle=['Плащ','mantle12'];
const skins12=[
 ['Родная расцветка',null,0],['Мятная дымка',158,25],['Лавандовый аметист',277,25],
 ['Розовое золото',333,25],['Лунное серебро',215,25]
];
let serial12=0;
const headFit17=[ [62,44,-18,1], [61,45,-17,.94], [59,46,-16,.92], [57,48,-20,.94], [59,43,-17,.96], [57,45,-15,.94] ];
const roots30=[[85,45,46,43],[85,44,44,43],[84,44,46,43],[80,48,42,46],[82,42,44,41],[81,43,43,41]];
const horns30=[['Янтарные клыки'], ['Хрустальные пики'], ['Завитки барашка'], ['Лесные ветви'], ['Гребень прилива'], ['Рога феникса'], ['Грозовые стрелы'], ['Рунические бивни'], ['Северная корона'], ['Полумесяцы']];
// Each 224px tile has a two-pixel transparent gutter.
function art35(sheet,i,x,y,w,h){
 return `<svg class="tile35" data-art="${sheet}-${i}" x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${i%4*224+2} ${Math.floor(i/4)*224+2} 220 220" preserveAspectRatio="none" overflow="hidden"><image href="assets/art35/${sheet}.webp?v=36" width="896" height="896"/></svg>`
}
// Neck, chest and shoulder anchors are in the same 200-unit view as the pet.
// The near leg occupies the arch on the right of each waistcoat.
const cut36=[
 [43,99,49,53,48,90,44],[42,99,50,55,47,91,45],
 [42,99,48,53,47,90,44],[40,100,47,54,45,94,44],
 [40,99,47,54,45,89,43],[40,99,47,53,44,90,43]
];
function scarf12(t,i){
 const [,,,,x,y,w]=cut36[t];
 return `<g data-layer="scarf">${art35('scarf',i,x-2,y,w+3,i===12?24:21)}</g>`
}
function vest12(t,i){
 const [x,y,w,h]=cut36[t];
 return `<g data-layer="vest" data-cut="${types6[t]}">${art35('vest',i,x,y,w,h)}</g>`
}
function mantle12(t,i,wing){
 const [,,,,x,y,w]=cut36[t];
 return `<g data-layer="mantle" transform="translate(${x+w-(wing?21:18)} ${y+(wing?8:6)}) rotate(${wing?15:0}) skewX(9)">${art35('mantle',i,0,0,57,62)}</g>`
}
function chain12(t,premium){
 const [,,,,x,y,w]=cut36[t];
 return '<g data-layer="necklace">'+art35(premium==null?'mantle':'scarf',premium==null?11:13+premium,x-6,y+7,w-9,30)+'</g>'
}
const feet36=[
 [[17,161,39,22],[46,163,40,27],[82,164,43,22]],
 [[20,162,39,22],[44,163,40,28],[83,164,44,22]],
 [[19,162,39,22],[43,163,40,26],[80,164,44,22]],
 [[21,164,37,22],[42,167,40,25],[81,168,42,21]],
 [[17,161,40,22],[43,163,41,26],[78,164,43,22]],
 [[18,161,39,22],[42,164,40,26],[82,164,44,22]]
];
function paws44(t,i){
 return '<g data-layer="paws">'+[0,2,1].map(j=>art35('paws',3*i+j,...feet36[t][j])).join('')+'</g>'
}
// Centre, contact line, width and roll in the 200-unit pet view.
const crownFit48=[[68,47,54,5],[67,48,53,5],[65,48,52,6],[63,51,49,5],[65,45,51,5],[63,47,51,5]];
function headwear17(t,kind,i){
 const [x,y,w,roll]=crownFit48[t];
 const h=w*[.68,.59,.58,.55,.56,.64,.62,.51,.66,.56][i];
 return `<g data-layer="hat" style="filter:drop-shadow(0 1px 1px #35143266)" transform="rotate(${roll} ${x} ${y})">${art35('crowns',i,x-w/2,y-h,w,h)}</g>`
}
function horn30(t,i,id,far){
 const [x,y,a,b]=roots30[t],w=[21,29,33,38,33,28,34,38,29,28][i],h=[22,38,28,40,31,34,34,31,37,29][i];
 return `<g data-layer="${far?'horn-back':'horn'}" transform="translate(${far?a:x-2} ${far?b+2:y-1}) scale(${far?.71:1} ${far?.82:1})">${art35('horn',i,-w*.23,4-h,w,h)}</g>`
}
function clearLook30(){
 const p=db.pet6,m=room9();p.style63??={};
 for(const [key,[,item]] of Object.entries(gear8)){p.style63[key]=null;p.equipped[item]=false}
 m.outfit=null;m.chain=false;premium23().worn={};save();open11('home')
}
function palette12(type,skin){
 if(!skins12[skin]?.[1])return '';
 const base=[27,213,81,276,225,47][type],target=skins12[skin][1];
 return 'hue-rotate('+(target-base)+'deg) saturate('+(skin===4?.28:.65)+') brightness('+(skin===4?1.12:1.04)+')'
}
// Wing silhouettes in the same 200-unit coordinate system as the body.
// Width, height and root inset vary with the shape of the trailing edge.
const wings33=[
 ['Янтарное пламя',105,89,10],['Ледяные клинки',104,83,10],
 ['Бабочка фей',103,86,11],['Лесная ветвь',104,84,8],
 ['Морская жемчужина',104,88,11],['Перо феникса',103,87,10],
 ['Грозовые тучи',105,85,9],['Часовой механизм',104,85,8],
 ['Лебединый пух',104,85,7],['Лунная ночь',104,85,8],
 ['Цветок сакуры',103,85,10],['Северное сияние',104,83,7]
];
// Shoulder vertices on the 61 x 61 portrait mesh, in 300-unit coordinates.
const shoulder712=[[135,175],[130,175],[130,175],[120,175],[130,170],[125,175]];
// Local root (fractional), fitted width, source aspect and resting sweep.
const mount712=[
 [.035,.90,94,486/456,6],[.035,.93,94,490/446,8],
 [.035,.89,92,484/466,8],[.035,.93,95,499/440,12],
 [.035,.88,92,481/468,9],[.035,.91,94,491/449,13],
 [.035,.90,95,487/434,12],[.035,.91,95,489/427,9],
 [.035,.89,96,486/421,15],[.035,.89,95,490/422,10],
 [.035,.86,92,486/448,14],[.035,.91,96,493/425,9]
];
function wing33(type,i,uid,skinFilter){
 if(!Number.isInteger(i)||!wings33[i])return '';
 const [u,v,width,aspect,sweep]=mount712[i];
 // Fit the painted tip at maximum downstroke including the visible upper arm.
 const w=width*[.932,.91,.89,.85,.88,.83,.85,.875,.82,.89,.87,.88][i],h=w/aspect;
 const [x,y]=shoulder712[type].map(n=>n*2/3);
 const id=uid+'-socket',tone=skinFilter?' filter="url(#'+skinFilter+')"':'';
 const [shine,mid,shade]=[
  ['#ffd871','#dc601a','#781c18'],['#fffaff','#93c4fa','#3f519b'],
  ['#eef886','#91ad32','#344e20'],['#ebb6ff','#954bda','#451678'],
  ['#f5f0ff','#aea6d4','#48456a'],['#fff6b8','#ffb538','#ae4c10']
 ][type];
 // The scapular attachment stays on the mesh. The distal joint is outside the silhouette.
 return `<g data-layer="wing" data-wing="${i}" transform="translate(${x} ${y}) rotate(${sweep})">
 <defs><linearGradient id="${id}" x1="0" x2=".48" y1="0" y2="1">
 <stop stop-color="${shine}"/><stop offset=".46" stop-color="${mid}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs>
 <path${tone} d="M-7 4Q-7 -4 5 -10L13 -12L16 -6Q9 -5 5 1Q0 7 -7 4" fill="url(#${id})" stroke="${shade}" stroke-width=".7"/>
 <g data-elbow="" transform="translate(11 -9)"><image href="assets/wings/${i}.webp" x="${-w*u}" y="${-h*v}" width="${w}" height="${h}"/></g>
 <g data-shoulder=""${tone}><path d="M-6 1Q-1 -8 8 -11Q14 -13 14 -7Q9 -9 6 -3Q2 3 -6 1" fill="url(#${id})"/>
 <path d="M-3 -1Q0 -7 8 -10M2 -1Q6 -8 10 -7" fill="none" stroke="${shine}" stroke-width=".9" stroke-linecap="round" opacity=".8"/></g>
 </g>`
}
// Back to front. The shop, wardrobe, room and care share this same stack.
const layerOrder44=['aura','horn-back','body','wing','necklace','vest','mantle','scarf','paws','head','halo','sparks'];
dragon8=function(type,wear=true,preview={},effects={}){
 if(type==null)return '<img class="egg8" alt="Яйцо" src="assets/sprites/egg.webp">';
 const uid='cloth12-'+(++serial12),p=room9(),get=k=>Object.hasOwn(preview,k)?preview[k]:wear?worn8(k):null;
 const h=Object.hasOwn(preview,'horn')?null:get('hat'),horn=Object.hasOwn(preview,'hat')?null:get('horn'),s=get('cape'),w=get('wing'),v=get('vest'),c=get('mantle');
 const set=preview.wing!=null||preview.vest!=null?null:Object.hasOwn(preview,'outfit')?preview.outfit:wear?p.outfit:null;
 const skin=Object.hasOwn(preview,'skin')?preview.skin:wear?p.skin12:0;
 const src='assets/sprites/'+types6[type]+'.webp';
 const colorID=uid+'-color',nativeColor=colorFilter15(type,skin,colorID);
 const raw='<image href="'+src+'" width="200" height="200"/>';
 let html='<svg viewBox="0 -17 200 217" role="img" data-model="'+type+'" aria-label="'+typeNames6[type]+' дракон" xmlns="http://www.w3.org/2000/svg">';

 const seasonal=!!themes9[set],wing=wing33(type,seasonal?[5,1,10,0][set]:w,uid,nativeColor&&colorID);
 const layers={
  ...effects,
  'horn-back':h==null&&horn!=null?horn30(type,horn,uid+'-far',true):'',
  wing,
  body:nativeColor+'<g data-layer="body"'+(nativeColor?' filter="url(#'+colorID+')"':'')+'>'+raw+'</g>',
  necklace:effects.necklace||(wear&&p.chain?chain12(type):''),
  vest:seasonal?vest12(type,11+set):v!=null?vest12(type,v):'',
  mantle:c!=null?mantle12(type,c,wing):'',
  scarf:s!=null?scarf12(type,s):'',
  paws:seasonal?paws44(type,set):'',
  head:h!=null?headwear17(type,'hat',h):horn!=null?horn30(type,horn,uid+'-horn',false):'',
  sparks:effects.sparks?.(!!wing)
 };
 html+=layerOrder44.map(k=>layers[k]).join('');
 return html+'</svg>'
};
dress8=function(k,i){
 const spec=cuts12[k],p=db.pet6;
 if(!spec||!Number.isInteger(i)||i<0||i>=spec.count||!age63()||p.type==null)return;
 p.style63??={};p.owned63??={};const id=k+i,active=worn8(k)===i,cost=spec.cost[i];
 if(!active&&cost&&!p.owned63[id]){if(!spend6(id,cost))return show8('wear','Пока не хватает монет');p.owned63[id]=true}
 if(!active&&(k==='hat'||k==='horn')){const other=k==='hat'?'horn':'hat';p.style63[other]=null;p.equipped[gear8[other][1]]=false}
 p.equipped[gear8[k][1]]=false;p.style63[k]=active?null:i;
 if(!active&&(k==='vest'||k==='wing'))room9().outfit=null;
 room9().sleep=false;save();show8('wear',active?'Снято':'Готово!')
};
function skinChoose12(i){
 const m=room9();if(!skins12[i]||db.pet6.type==null||!age63())return;
 m.skins12??={};if(i&&!m.skins12[i]){if(!spend6('skin12-'+i,skins12[i][2]))return show8('wear','Пока не хватает монет');m.skins12[i]=true}
 m.skin12=i;save();show8('wear','Расцветка изменена')
}
const closetBefore12=closetPage11;
closetPage11=function(){
 if(!age63())return closetBefore12();
 if(kind11==='looks')return setsPage11();
 if(kind11==='skin'){
 const i=cursor11%skins12.length,m=room9(),owned=!i||m.skins12?.[i];
 return card11(skins12[i][0],'Это примерка расцветки. Одежда останется прежней.',owned?'Расцветка уже доступна':'Цена '+skins12[i][2]+' монет','skinChoose12('+i+')',m.skin12===i||!m.skin12&&!i?'Выбрано':owned?'Выбрать':'Купить расцветку',preview11(dragon8(db.pet6.type,true,{skin:i})))+pager11(i,skins12.length,"open11('closet',")+action11('Другой вид одежды',"open11('wardrobe-menu')")
 }
 const spec=cuts12[kind11],i=cursor11%spec.count,active=worn8(kind11)===i,cost=spec.cost[i],owned=!cost||db.pet6.owned63?.[kind11+i];
 let name=kind11==='cape'?cloth12[i][0]+' шарф':kind11==='vest'?cloth12[[2,1,4,3,6,7,8,9,10,11,12][i]][0]+' жилет':kind11==='mantle'?['Звёздный','Лесной','Небесный','Рубиновый','Хранитель леса','Морской странник','Солнечный рыцарь','Лунный чародей','Рассветный феникс','Полярный страж','Аметистовый мудрец'][i]+' плащ':gear8[kind11][0]+' · '+(i+1);
 const first={cape:6,vest:4,mantle:4,hat:3,horn:3,wing:3}[kind11];
 if(i>=first)name=['Хранитель леса','Морской странник','Солнечный рыцарь','Лунный чародей','Рассветный феникс','Полярный страж','Аметистовый мудрец'][i-first]+' · '+gear8[kind11][0];
 if(kind11==='horn')name=horns30[i][0];
 return card11(name,'Это примерка. Вещь появится на питомце после нажатия кнопки.',owned?'Вещь уже доступна':'Цена '+cost+' монет',"dress8('"+kind11+"',"+i+')',active?'Снять':owned?'Надеть':'Купить и надеть',preview11(dragon8(db.pet6.type,true,{[kind11]:i})))+pager11(i,spec.count,"open11('closet',")+action11('Другой вид одежды',"open11('wardrobe-menu')")
};
const contentBefore12=content11;
content11=function(){
 if(focus11==='wardrobe-menu')return card11('Что примерим?','Выбери одежду или расцветку.','','','',[
 ['Шарфы',"category11('cape')"],['Жилеты',"category11('vest')"],['Плащи',"category11('mantle')"],['Расцветки дракона',"category11('skin')"],['Украшения',"open11('jewels12')"],['Сезонные наряды',"category11('looks')"]].map(([t,a])=>action11(t,a)).join(''));
 if(focus11==='jewels12')return card11('Украшения','Выбери, что примерить.','','','',[
 ['Снять всё',"clearLook30()"],['Короны',"category11('hat')"],['Рога',"category11('horn')"],['Крылья',"category11('wing')"],['Ожерелье',"open11('necklace')"]].map(([t,a])=>action11(t,a)).join(''));
 return contentBefore12()
};
const setBefore12=set9;
set9=function(i){if(room9().sets[i]&&room9().outfit!==i){db.pet6.style63??={};db.pet6.style63.vest=null;db.pet6.equipped.vest12=false}setBefore12(i)};

const furnitureBefore12=furniturePage11;
furniturePage11=function(){return furnitureBefore12().replace('assets/sprites/lantern.webp','assets/art35/room4.webp')};

