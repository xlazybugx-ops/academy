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
 hat:{count:10,cost:[0,15,30,30,30,35,35,35,40,40]},horn:{count:10,cost:[0,15,30,30,30,35,35,35,40,40]},wing:{count:10,cost:[0,15,30,30,30,35,35,35,40,40]},
 vest:{count:11,cost:[10,20,25,25,30,30,35,35,35,40,40]},mantle:{count:11,cost:[15,20,30,30,30,30,35,35,35,40,40]}
};
gear8.vest=['Жилет','vest12'];gear8.mantle=['Плащ','mantle12'];
const skins12=[
 ['Родная расцветка',null,0],['Мятная дымка',158,25],['Лавандовый аметист',277,25],
 ['Розовое золото',333,25],['Лунное серебро',215,25]
];
let serial12=0;
function fabric12(id,p){
 return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="${p[3]}"/><stop offset=".22" stop-color="${p[1]}"/><stop offset=".48" stop-color="${p[2]}"/><stop offset=".75" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[3]}"/></linearGradient><pattern id="${id}-knit" width="4" height="4" patternUnits="userSpaceOnUse"><path d="${cloth12.indexOf(p)<6?'M0 0L2 2L4 0M0 4L2 2L4 4':['M2 0Q5 2 2 4Q-1 2 2 0Z','M0 2Q1 0 2 2T4 2','M2 0L2 4M0 2L4 2M.5 .5L3.5 3.5','M3 0Q0 2 3 4Q1 2 3 0Z','M0 4L2 0L4 4M1 3H3','M0 0L4 4M4 0L0 4M2 0V4','M2 0L4 2L2 4L0 2Z'][cloth12.indexOf(p)-6]}" fill="none" stroke="${p[4]}" stroke-opacity=".2" stroke-width=".45"/></pattern></defs>`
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
// Traced in the 200×200 sprite coordinate system. The concave right edge
// follows the near foreleg; the upper edge leaves the wing root uncovered.
const vestFit16=[
 {body:'M49 103 Q56 110 64 115 Q73 108 80 101 L83 110 L90 117 L86 122 Q78 118 74 132 L68 149 L63 154 Q48 144 44 126 Q42 116 49 103Z',neck:'M49 103 Q56 110 64 115 Q73 108 80 101',arm:'M86 122 Q78 118 74 132 L68 149',hem:'M45 130 Q49 143 63 150 L66 147',seam:'M64 115 Q59 132 63 152',buttons:[[63,125],[62,136]]},
 {body:'M48 105 Q55 111 62 116 Q70 110 78 103 L81 112 L87 119 L83 124 Q76 121 72 135 L66 151 L62 155 Q49 147 45 131 Q42 118 48 105Z',neck:'M48 105 Q55 111 62 116 Q70 110 78 103',arm:'M83 124 Q76 121 72 135 L66 151',hem:'M46 133 Q50 147 62 151 L64 149',seam:'M62 116 Q58 135 62 153',buttons:[[61,126],[60,138]]},
 {body:'M49 104 Q55 112 62 117 Q70 111 78 103 L81 113 L88 121 L84 126 Q77 122 73 135 L67 150 L63 155 Q48 145 45 130 Q42 117 49 104Z',neck:'M49 104 Q55 112 62 117 Q70 111 78 103',arm:'M84 126 Q77 122 73 135 L67 150',hem:'M46 132 Q51 146 63 151 L65 148',seam:'M62 117 Q58 135 63 153',buttons:[[61,127],[61,138]]},
 {body:'M47 108 Q53 116 60 121 Q68 115 76 107 L79 116 L86 124 L82 129 Q75 125 71 138 L65 151 L61 155 Q47 146 43 131 Q40 119 47 108Z',neck:'M47 108 Q53 116 60 121 Q68 115 76 107',arm:'M82 129 Q75 125 71 138 L65 151',hem:'M44 133 Q49 146 61 151 L63 149',seam:'M60 121 Q56 136 61 153',buttons:[[59,130],[59,140]]},
 {body:'M48 102 Q54 110 61 116 Q69 109 77 101 L80 111 L87 120 L83 125 Q76 122 72 135 L66 150 L62 154 Q48 145 44 129 Q41 115 48 102Z',neck:'M48 102 Q54 110 61 116 Q69 109 77 101',arm:'M83 125 Q76 122 72 135 L66 150',hem:'M45 131 Q50 145 62 150 L64 147',seam:'M61 116 Q57 134 62 152',buttons:[[60,126],[60,137]]},
 {body:'M47 104 Q54 112 61 118 Q69 112 77 104 L80 114 L87 122 L83 127 Q76 123 72 136 L66 151 L62 156 Q47 147 43 131 Q40 118 47 104Z',neck:'M47 104 Q54 112 61 118 Q69 112 77 104',arm:'M83 127 Q76 123 72 136 L66 151',hem:'M44 133 Q49 147 62 152 L64 149',seam:'M61 118 Q57 136 62 154',buttons:[[60,128],[60,139]]}
];
function vest12(type,i,id){
 const p=cloth12[[2,1,4,3,6,7,8,9,10,11,12][i]],f=vestFit16[type];
 return fabric12(id,p)+`<defs><clipPath id="${id}-cut"><path d="${f.body}"/></clipPath></defs>
 <g data-layer="vest" data-cut="${types6[type]}" stroke-linejoin="round">
 <path d="${f.body}" fill="url(#${id})" stroke="${p[3]}" stroke-width="1"/>
 <g clip-path="url(#${id}-cut)">
 <path d="${f.body}" fill="url(#${id}-knit)"/>
 <path d="${f.seam}" fill="none" stroke="${p[3]}" stroke-width="2.6"/>
 <path d="${f.neck} ${f.hem}" fill="none" stroke="${p[4]}" stroke-width="2.2"/>
 <path d="${f.arm}" fill="none" stroke="${p[4]}" stroke-width="2.6"/>
 <path d="${f.seam}" fill="none" stroke="${p[2]}" stroke-width="1"/>
 ${f.buttons.map(([x,y])=>`<circle cx="${x+2.5}" cy="${y}" r="1.3" fill="${p[4]}" stroke="${p[3]}" stroke-width=".45"/>`).join('')}
 </g></g>`
}
// Head anchors follow the forehead rather than the transparent asset canvas.
const headFit17=[ [62,44,-18,1], [61,45,-17,.94], [59,46,-16,.92], [57,48,-20,.94], [59,43,-17,.96], [57,45,-15,.94] ];
function headwear17(type,kind,i,id){
 const [x,y,a,z]=headFit17[type],gold=['#e8b94f','#a8dcec','#d9a1d9','#8cb66a','#70c6cb','#f2ac55','#a8a0d4','#f6ad85','#b4e1df','#c5a0de'][i],dark=['#805127','#426b93','#704577','#203c34','#203c59','#643a31','#292d50','#553045','#29434e','#3c3157'][i],gem=['#d84d65','#459ecb','#8862bd','#ffe7a0','#fff0bd','#fff0b0','#e4e6fa','#ffe4ac','#f2f6d8','#f9dda5'][i];
 let crest=i<3?'M-21 0 L-24 -17 L-13 -10 L-8 -24 L0 -13 L10 -25 L15 -10 L25 -18 L21 0 Q0 8 -21 0Z':['M-21 0L-23 -13Q-13 -25 -7 -12L0 -23L7 -12Q17 -25 24 -13L21 0Q0 8 -21 0Z','M-21 0L-23 -12Q-15 -4 -10 -18Q0 -6 10 -18Q16 -4 24 -12L21 0Q0 8 -21 0Z','M-21 0L-23 -17L-12 -12L0 -27L12 -12L24 -17L21 0Q0 8 -21 0Z','M-21 0L-23 -10L-12 -17L-5 -10L0 -24L5 -10L13 -17L24 -10L21 0Q0 8 -21 0Z'][((i-3)%4)];
 if(i>=7)crest=['M-21 0L-23 -14L-15 -9L-9 -21L0 -14L9 -21L15 -9L24 -14L21 0Q0 8 -21 0Z','M-21 0L-21 -12L-14 -12L-14 -21L-5 -21L-5 -12L5 -12L5 -21L14 -21L14 -12L23 -12L21 0Q0 8 -21 0Z','M-21 0L-24 -8L-14 -17L-5 -8L0 -26L5 -8L14 -17L24 -8L21 0Q0 8 -21 0Z'][i-7];
 const placement=`translate(${x} ${y}) rotate(${a}) scale(${z})`;
 if(kind==='hat')return `<g data-layer="hat" transform="${placement}" stroke="${dark}" stroke-linejoin="round"><defs><linearGradient id="${id}"><stop stop-color="${dark}"/><stop offset=".45" stop-color="${gold}"/><stop offset=".65" stop-color="#fff0c2"/><stop offset="1" stop-color="${gold}"/></linearGradient></defs><path d="${crest}" fill="url(#${id})" stroke-width="1.2"/><path d="M-21 -3 Q0 4 21 -3 L21 2 Q0 9 -21 2Z" fill="${gold}" stroke-width="1"/><path d="M0 -10 L5 -4 L0 2 L-5 -4Z" fill="${gem}" stroke="#fff0c2"/><path d="M-17 -2L-15 0M15 -2L17 -1" stroke="#fff0c2" stroke-width="2"/></g>`;
 return nativeHorns20(type,i,id)
}
// Decorate the horns already painted into each species, preserving their
// perspective, attachment, texture and occlusion by the head scales.
const hornContours20=[
 'M88 43Q104 44 117 32Q132 25 141 10Q141 32 126 43Q112 53 96 53Z M54 33L60 17L64 25L62 36Z',
 'M92 37L119 9L111 30L101 41Z M49 38L59 19L63 21L57 39Z',
 'M88 43Q111 31 130 34L140 15L141 32L157 27L158 33L143 39L130 40L108 50Z M56 35L65 23L73 15L77 17L73 28L64 40Z',
 'M103 35Q115 24 116 6Q126 25 120 39L112 47Z M60 26Q68 17 89 15L94 7L92 20L72 30Z',
 'M104 37L129 9L124 28L112 43Z M73 25L98 5L94 17L83 31Z',
 'M92 41Q119 33 130 14Q131 35 112 46L102 49Z M54 33Q66 20 76 9L74 23L63 38Z'
];
function nativeHorns20(type,i,id){
 const shift=[0,170,255,90,160,20,245,325,160,260][i],saturation=[.8,.4,.65,.65,.65,1,.45,.65,.3,.6][i];
 return toneFilter15(id+'-tone',shift,saturation,1.04)+`<defs><clipPath id="${id}-shape"><path d="${hornContours20[type]}"/></clipPath></defs><g data-layer="horn" clip-path="url(#${id}-shape)"><image href="assets/sprites/${types6[type]}.webp" width="200" height="200" filter="url(#${id}-tone)"/></g>`
}
function mantle12(type,i,id){
 const p=cloth12[[1,2,3,0,6,7,8,9,10,11,12][i]],shift=[0,0,-1,-3,-1,-1][type];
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
 const h=Object.hasOwn(preview,'horn')?null:get('hat'),horn=Object.hasOwn(preview,'hat')?null:get('horn'),s=get('cape'),w=get('wing'),v=get('vest'),c=get('mantle');
 const set=preview.wing!=null||preview.vest!=null?null:Object.hasOwn(preview,'outfit')?preview.outfit:wear?p.outfit:null;
 const skin=Object.hasOwn(preview,'skin')?preview.skin:wear?p.skin12:0;
 const [cx,cy,,,,,wing]=shapes8[type],src='assets/sprites/'+types6[type]+'.webp';
 const colorID=uid+'-color',nativeColor=colorFilter15(type,skin,colorID);
 const raw='<image href="'+src+'" width="200" height="200"/>';
 const patch=type===1||type===4?`<image href="assets/v6/${types6[type]}.webp" width="200" height="200" style="clip-path:path('M30 74 L40 66 L44 46 L72 32 L88 54 L88 74 L75 84 L70 104 L100 121 L106 148 L82 165 L63 154 L42 131 L51 102 L56 85 L32 82 Z')"/>`:'';
 let html='<svg viewBox="0 -17 200 217" role="img" data-model="'+type+'" aria-label="'+typeNames6[type]+' дракон" xmlns="http://www.w3.org/2000/svg">';

 html+=nativeColor+'<g data-layer="body"'+(nativeColor?' filter="url(#'+colorID+')"':'')+'>'+patch+raw+'</g>';
 if(c!=null)html+=mantle12(type,c,uid+'-mantle');
 // Use the source wing silhouette for ordinary and seasonal wings alike.
 // Native SVG clipping also keeps the overlay stable in WebKit.
 const wingClip=uid+'-wing-cut';
 html+='<defs><clipPath id="'+wingClip+'"><path d="'+wing+'"/></clipPath></defs>';
 if(themes9[set]||w!=null){
  const wingID=uid+'-wing',shift=themes9[set]?[40,205,100,280][set]-[27,213,81,276,225,47][type]:(w<3?[125,225,305][w]:[115,185,40,265,330,180,270][w-3]-[27,213,81,276,225,47][type]);
  html+=toneFilter15(wingID,shift,1.25)+'<g data-layer="wing" clip-path="url(#'+wingClip+')"><g filter="url(#'+wingID+')">'+raw+'</g></g>'
 }else if(c!=null)html+='<g data-layer="wing-front" '+(nativeColor?'filter="url(#'+colorID+')" ':'')+'clip-path="url(#'+wingClip+')">'+raw+'</g>';
 if(themes9[set])html+=outfit9(type,set,false);
 else if(v!=null)html+=vest12(type,v,uid+'-vest');
 if(wear&&p.chain)html+=chain12(type);
 if(s!=null)html+=scarf12(type,s,uid+'-scarf');
 if(h!=null)html+=headwear17(type,'hat',h,uid+'-crown');
 else if(horn!=null)html+=headwear17(type,'horn',horn,uid+'-horn');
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
 let name=kind11==='cape'?cloth12[i][0]+' шарф':kind11==='vest'?cloth12[[2,1,4,3,6,7,8,9,10,11,12][i]][0]+' жилет':kind11==='mantle'?['Звёздный','Лесной','Небесный','Рубиновый','Хранитель леса','Морской странник','Солнечный рыцарь','Лунный чародей','Рассветный феникс','Полярный страж','Аметистовый мудрец'][i]+' плащ':gear8[kind11][0]+' · '+(i+1);
 const first={cape:6,vest:4,mantle:4,hat:3,horn:3,wing:3}[kind11];
 if(i>=first)name=['Хранитель леса','Морской странник','Солнечный рыцарь','Лунный чародей','Рассветный феникс','Полярный страж','Аметистовый мудрец'][i-first]+' · '+gear8[kind11][0];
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
