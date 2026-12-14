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
 ['Розовый','#ac607a','#e8a4b3','#623c57','#ffebce']
];
const cuts12={
 cape:{count:6,cost:[0,15,30,20,20,25]},
 hat:{count:3,cost:[0,15,30]},horn:{count:3,cost:[0,15,30]},wing:{count:3,cost:[0,15,30]},
 vest:{count:4,cost:[10,20,25,25]},mantle:{count:4,cost:[15,20,30,30]}
};
gear8.vest=['Жилет','vest12'];gear8.mantle=['Плащ','mantle12'];
const skins12=[
 ['Родная расцветка',null,0],['Мятная дымка',158,25],['Лавандовый аметист',277,25],
 ['Розовое золото',333,25],['Лунное серебро',215,25]
];
let serial12=0;
function fabric12(id,p){
 return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="${p[3]}"/><stop offset=".22" stop-color="${p[1]}"/><stop offset=".48" stop-color="${p[2]}"/><stop offset=".75" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[3]}"/></linearGradient><pattern id="${id}-knit" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0L2 2L4 0M0 4L2 2L4 4" fill="none" stroke="${p[4]}" stroke-opacity=".2" stroke-width=".45"/></pattern></defs>`
}
function scarf12(type,i,id){
 const {x,y,w,tilt}=fit12[type],p=cloth12[i%cloth12.length];
 return fabric12(id,p)+`<g data-layer="scarf" data-fit="${type}" transform="translate(${x} ${y}) rotate(${tilt}) scale(${w/36} 1)" stroke-linejoin="round">
 <path d="M10 8 Q15 15 9 30 L7 37 Q12 34 15 39 L21 32 Q25 18 19 10Z" fill="${p[3]}" stroke="${p[3]}" stroke-width="1"/>
 <path d="M21 8 Q30 17 25 33 L23 43 Q30 38 34 41 L37 32 Q39 16 28 7Z" fill="url(#${id})" stroke="${p[3]}" stroke-width="1.1"/>
 <path d="M21 8 Q30 17 25 33 L23 43 Q30 38 34 41 L37 32 Q39 16 28 7Z" fill="url(#${id}-knit)"/>
 <path d="M10 32L13 34M13 30L17 32M27 35L33 33M26 38L32 36" stroke="${p[4]}" stroke-opacity=".85" stroke-width="1.2"/>
 <path d="M0 0 Q13 5 31 -6 Q36 -8 37 -2 L38 3 Q21 17 1 11 Q-3 8 0 0Z" fill="url(#${id})" stroke="${p[3]}" stroke-width="1"/>
 <path d="M0 0 Q13 5 31 -6 Q36 -8 37 -2 L38 3 Q21 17 1 11 Q-3 8 0 0Z" fill="url(#${id}-knit)"/>
 <path d="M1 2 Q17 8 34 -4" stroke="${p[2]}" fill="none" stroke-width="1.3"/>
 <path d="M2 9 Q17 14 35 2" stroke="${p[3]}" fill="none" stroke-width="1.6"/>
 <path d="M21 5 Q26 1 30 5 L30 12 Q26 15 22 12Z" fill="${p[1]}" stroke="${p[3]}" stroke-width=".8"/>
 <path d="M23 7L28 10" stroke="${p[2]}" stroke-width="1.1"/>
 </g>`
}
function vest12(type,i,id){
 const p=cloth12[[2,1,4,3][i]],{x,y}=fit12[type],dy=y-95;
 return fabric12(id,p)+`<g data-layer="vest" transform="translate(${x-46} ${dy})" stroke-linejoin="round">
 <path d="M48 99 Q65 111 82 92 L86 109 Q99 119 95 132 L81 143 Q57 146 43 128 L49 113Z" fill="url(#${id})" stroke="${p[3]}" stroke-width="1.2"/>
 <path d="M48 99 Q65 111 82 92 L86 109 Q99 119 95 132 L81 143 Q57 146 43 128 L49 113Z" fill="url(#${id}-knit)"/>
 <path d="M49 101 Q60 111 66 111 L75 103 L81 96 M66 111L66 140 M46 127Q62 142 81 140" fill="none" stroke="${p[4]}" stroke-width="2"/>
 <path d="M51 111Q62 119 55 131" fill="none" stroke="${p[3]}" stroke-width="2"/>
 <circle cx="70" cy="116" r="1.5" fill="${p[4]}"/><circle cx="70" cy="126" r="1.5" fill="${p[4]}"/>
 </g>`
}
function mantle12(type,i,id){
 const p=cloth12[[1,2,3,0][i]],shift=[0,0,-1,-3,-1,-1][type];
 return fabric12(id,p)+`<g data-layer="mantle" transform="translate(${shift} 0)"><path d="M86 89 Q103 91 113 113 Q128 145 164 160 Q144 177 116 167 Q99 158 89 136 L77 105Z" fill="url(#${id})" stroke="${p[3]}" stroke-width="1.2"/><path d="M105 107Q112 148 144 162M115 122Q125 152 156 161" fill="none" stroke="${p[2]}" stroke-opacity=".65" stroke-width="2"/><path d="M111 163 Q140 174 158 160" fill="none" stroke="${p[4]}" stroke-width="2"/></g>`
}
function chain12(type){
 const {x,y}=fit12[type];
 return `<g data-layer="necklace" transform="translate(${x} ${y})"><path d="M0 6 Q7 27 16 25 Q28 22 36 2" stroke="#704322" stroke-width="3.4" fill="none"/><path d="M0 6 Q7 27 16 25 Q28 22 36 2" stroke="#f7d67e" stroke-width="2.2" stroke-dasharray="2 1" fill="none"/><path d="M16 23L21 29L16 36L11 29Z" fill="#47bac5" stroke="#ffe2a0" stroke-width="1.6"/></g>`
}
function palette12(type,skin){
 if(!skins12[skin]?.[1])return '';
 const base=[27,213,81,276,225,47][type],target=skins12[skin][1];
 return 'hue-rotate('+(target-base)+'deg) saturate('+(skin===4?.28:.65)+') brightness('+(skin===4?1.12:1.04)+')'
}
dragon8=function(type,wear=true,preview={}){
 if(type==null)return '<img class="egg8" alt="Яйцо" src="assets/sprites/egg.webp">';
 const uid='cloth12-'+(++serial12),p=room9(),get=k=>Object.hasOwn(preview,k)?preview[k]:wear?worn8(k):null;
 const h=get('hat'),horn=get('horn'),s=get('cape'),w=get('wing'),v=get('vest'),c=get('mantle');
 const set=preview.wing!=null||preview.vest!=null?null:Object.hasOwn(preview,'outfit')?preview.outfit:wear?p.outfit:null;
 const skin=Object.hasOwn(preview,'skin')?preview.skin:wear?p.skin12:0;
 const [cx,cy,,,,,wing]=shapes8[type],src='assets/sprites/'+types6[type]+'.webp';
 const colorID=uid+'-color',nativeColor=colorFilter15(type,skin,colorID);
 const raw='<image href="'+src+'" width="200" height="200"/>';
 const patch=type===1||type===4?`<image href="assets/v6/${types6[type]}.webp" width="200" height="200" style="clip-path:path('M30 74 L40 66 L44 46 L72 32 L88 54 L88 74 L75 84 L70 104 L100 121 L106 148 L82 165 L63 154 L42 131 L51 102 L56 85 L32 82 Z')"/>`:'';
 let html='<svg viewBox="0 -17 200 217" role="img" data-model="'+type+'" aria-label="'+typeNames6[type]+' дракон" xmlns="http://www.w3.org/2000/svg">';

 html+=nativeColor+'<g data-layer="body"'+(nativeColor?' filter="url(#'+colorID+')"':'')+'>'+patch+raw+'</g>';
 if(c!=null)html+=mantle12(type,c,uid+'-mantle');
 if(themes9[set])html+=wing9(type,themes9[set]);
 else if(w!=null){const wingID=uid+'-wing';html+=toneFilter15(wingID,[125,225,305][w],1.7)+'<g data-layer="wing" filter="url(#'+wingID+')" style="clip-path:path(\''+wing+'\')">'+raw+'</g>'}
 if(c!=null&&w==null&&!themes9[set])html+='<g data-layer="wing-front" '+(nativeColor?'filter="url(#'+colorID+')" ':'')+'style="clip-path:path(\''+wing+'\')">'+raw+'</g>';
 if(themes9[set])html+=outfit9(type,set,false);
 else if(v!=null)html+=vest12(type,v,uid+'-vest');
 if(wear&&p.chain)html+=chain12(type);
 if(s!=null)html+=scarf12(type,s,uid+'-scarf');
 if(h!=null)html+='<image data-layer="hat" href="assets/sprites/hat'+h+'.webp" x="'+(cx-29)+'" y="'+(cy-38)+'" width="58" height="42"/>';
 else if(horn!=null)html+='<image data-layer="horn" href="assets/sprites/horn'+horn+'.webp" x="'+(cx-38)+'" y="'+(cy-35)+'" width="87" height="51"/>';
 if(p.sleep&&wear&&room62==='home'&&focus11==='home')html+='<g data-layer="sleep-mask">'+mask9(type)+'</g>';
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
 const name=kind11==='cape'?cloth12[i][0]+' шарф':kind11==='vest'?cloth12[[2,1,4,3][i]][0]+' жилет':kind11==='mantle'?['Звёздный','Лесной','Небесный','Рубиновый'][i]+' плащ':gear8[kind11][0]+' · '+(i+1);
 return card11(name,'Это примерка. Вещь появится на питомце после нажатия кнопки.',owned?'Вещь уже доступна':'Цена '+cost+' монет',"dress8('"+kind11+"',"+i+')',active?'Снять':owned?'Надеть':'Купить и надеть',preview11(dragon8(db.pet6.type,true,{[kind11]:i})))+pager11(i,spec.count,"open11('closet',")+action11('Другой вид одежды',"open11('wardrobe-menu')")
};
const contentBefore12=content11;
content11=function(){
 if(focus11==='wardrobe-menu')return card11('Что примерим?','Выбери одежду или расцветку.','','','',[
 ['Шарфы',"category11('cape')"],['Жилеты',"category11('vest')"],['Плащи',"category11('mantle')"],['Расцветки дракона',"category11('skin')"],['Украшения',"open11('jewels12')"],['Сезонные наряды',"category11('looks')"]].map(([t,a])=>action11(t,a)).join(''));
 if(focus11==='jewels12')return card11('Украшения','Выбери, что примерить.','','','',[
 ['Короны',"category11('hat')"],['Рога',"category11('horn')"],['Крылья',"category11('wing')"],['Ожерелье',"open11('necklace')"]].map(([t,a])=>action11(t,a)).join(''));
 return contentBefore12()
};
const setBefore12=set9;
set9=function(i){if(room9().sets[i]&&room9().outfit!==i){db.pet6.style63??={};db.pet6.style63.vest=null;db.pet6.equipped.vest12=false}setBefore12(i)};

const furnitureBefore12=furniturePage11;
furniturePage11=function(){return furnitureBefore12().replace('assets/sprites/lantern.webp','assets/props/wall-lantern.svg')};

const wingBefore12=wing9;
wing9=function(type,theme){const id='wingfabric12-'+(++serial12);return fabric12(id,[theme[0],theme[1],theme[2],theme[1],theme[3]])+wingBefore12(type,theme).replaceAll('fill="'+theme[2]+'"','fill="url(#'+id+')"')};
