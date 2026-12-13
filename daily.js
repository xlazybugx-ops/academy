// One coordinate system for the pet, clothing and wing masks.
const shapes8=[
 [65,40,52,84,86,91,'M89 114 Q121 100 124 69 Q128 48 167 42 L154 56 Q185 56 196 98 L170 122 L144 135 L115 121Z'],
 [64,40,51,83,83,89,'M87 116 Q119 103 123 67 L154 43 L151 57 L195 98 L159 140 L116 120Z'],
 [62,42,50,82,84,92,'M87 119 Q114 104 121 77 L154 57 L147 68 L194 113 L154 138 L110 120Z'],
 [61,41,49,81,87,91,'M87 117 Q119 103 118 68 L139 55 Q191 57 198 98 L165 144 L116 123Z'],
 [62,39,49,82,83,87,'M88 115 Q121 98 123 67 L154 45 L151 56 L199 98 L166 139 L119 120Z'],
 [61,42,48,81,83,88,'M86 115 Q116 99 123 67 L146 54 L152 63 Q197 61 199 106 L164 144 L118 120Z']
];
const gear8={cape:['Шарф','scarf'],hat:['Корона','crown'],horn:['Рога','horns'],wing:['Крылья','wings']};
function worn8(k){
 const p=db.pet6;
 return p.style63?.[k]??(p.equipped[gear8[k][1]]?0:null)
}
function dragon8(type,wear=true,preview={}){
 if(type==null)return '<img class="egg8" alt="Яйцо" src="assets/sprites/egg.webp">';
 const [cx,cy,l,r,y,,wing]=shapes8[type],src='assets/sprites/'+types6[type]+'.webp';
 const m=room9(),outfit=preview.wing!=null?null:preview.outfit??(wear?m.outfit:null),season=themes9[outfit];
 const get=k=>preview[k]??(wear?worn8(k):null),h=get('hat'),s=get('cape'),w=get('wing'),a=get('horn');
 const img=(name,x,y,width,height)=>'<image href="assets/sprites/'+name+'.webp" x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'"/>';
 const fill=type===1||type===4?`<image href="assets/v6/${types6[type]}.webp" width="200" height="200" style="clip-path:path('M30 74 L40 66 L44 46 L72 32 L88 54 L88 74 L75 84 L70 104 L100 121 L106 148 L82 165 L63 154 L42 131 L51 102 L56 85 L32 82 Z')"/>`:'';
 const base='<image href="'+src+'" width="200" height="200"/>';
 const ruby=['#a72137','#65355e','#00756d'][s],shade=['#601528','#371939','#004748'][s];
 return '<svg viewBox="0 -17 200 217" role="img" aria-label="'+typeNames6[type]+' дракон" xmlns="http://www.w3.org/2000/svg">'+fill+base+
 (season?wing9(type,season):w==null?'':'<g style="clip-path:path(\''+wing+'\');filter:hue-rotate('+[125,225,305][w]+'deg) saturate(1.7)">'+base+'</g>')+
 (a==null?'':(h==null?img('horn'+a,cx-38,cy-35,87,51):'<g style="clip-path:inset(0 0 0 50%)" transform="translate('+(cx-75)+' 9)">'+img('horn'+a,55,4,70,42)+'</g>'))+
 (h==null?'':img('hat'+h,cx-29,cy-38,58,42))+
 outfit9(type,outfit,false)+(s==null?'':`<g transform="translate(${l} ${y}) scale(${(r-l)/34} 1)" stroke-linejoin="round">
 <path fill="${shade}" stroke="#461c28" d="M10 7 Q7 21 -3 32 L9 30 L13 35 Q21 21 17 9Z"/>
 <path fill="${ruby}" stroke="${shade}" d="M17 7 Q22 22 13 39 L23 35 L28 39 Q33 20 24 6Z"/>
 <path d="M16 33 L23 30 L28 33 M1 27 L9 25 L14 29" stroke="#ffca64" stroke-width="2" fill="none"/>
 <path fill="${ruby}" stroke="${shade}" stroke-width="1.5" d="M0 -1 Q14 4 33 -4 Q37 0 34 4 L35 7 Q18 18 -2 9 Q-5 5 0 -1Z"/>
 <path d="M1 1 Q15 7 32 -1 M0 8 Q15 14 33 5" fill="none" stroke="#ffd484" stroke-width="1.3"/>
 <path d="M20 2 L25 7 L20 13 L15 7Z" fill="#19bfc1" stroke="#ffce69" stroke-width="2"/>
 </g>`)+(wear&&m.chain?outfit9(type,null,true):'')+(m.sleep&&wear?mask9(type):'')+'</svg>'
}
pet63=function(){return '<div class="dragon63" style="--grow:1">'+dragon8(age63()?db.pet6.type:null)+'</div>'};
let page8='day',slot8='cape',note8='',select8=false;
const btn8=(label,action,cls='')=>`<button class="${cls}" onclick="${action}">${label}</button>`;
function show8(page,msg=''){if(page==='wear'&&room9().sleep){room9().sleep=false;save()}document.querySelector('.list8')?.scrollTo(0,0);if(room62==='wardrobe')room62='home';page8=page;note8=msg;select8=false;render()}
function dress8(k,i){
 let p=db.pet6,id=k+i;
 if(!gear8[k]||![0,1,2].includes(i)||!age63()||p.type==null)return;
 p.style63??={};p.owned63??={};
 let active=worn8(k)===i;
 if(!active&&i&&!p.owned63[id]){
   if(!spend6(id,i*15))return show8('wear','Пока не хватает монет');
   p.owned63[id]=true
 }
 if(k==='wing')room9().outfit=null;room9().sleep=false;p.equipped[gear8[k][1]]=false;p.style63[k]=active?null:i;
 save();show8('wear',active?'Снято':'Готово!')
}
function wardrobe8(){
 let k=slot8;
 return '<h2>Гардероб</h2><div class="tabs8">'+Object.entries(gear8).map(([id,[label]])=>btn8(label,"slot8='"+id+"';show8('wear')",id===k?'on8':'')).join('')+btn8('Наряды',"slot8='looks';show8('wear')",k==='looks'?'on8':'')+'</div>'+(k==='looks'?looks9():
 [0,1,2].map(i=>{
 const active=worn8(k)===i,free=!i||db.pet6.owned63?.[k+i];
 return btn8('<span class="sample8">'+dragon8(db.pet6.type,true,{[k]:i})+'</span>'+(active?'Снять':free?'Надеть':'Купить и надеть · '+i*15+' мон.'),'dress8(\''+k+'\','+i+')',active?'on8 row8':'row8')
 }).join(''))
}
function care8(){
 if(!age63()||db.pet6.type==null)return;
 if(db.pet6.meal8===today)return show8(page8,'Я уже сыт. Спасибо!');
 db.pet6.meal8=today;db.pet6.fed++;save();show8(page8,'Вкусно! Спасибо за завтрак!')
}
function complete8(i){
 const before=balance(),egg=!age63();
 finish6(i);
 document.querySelector('.list8')?.scrollTo(0,0);if(day(today).checks[i])show8('school',(egg?'Я вылупился! ':'')+'+'+(balance()-before)+' мон. за дело')
}
function tasks8(){
 const d=d6(),done=day(today).checks,r=route6.find(t=>!done[t.i]);
 let bar='<div class="steps8">'+route6.map(t=>'<i class="'+(done[t.i]?'filled8':'')+'"></i>').join('')+'</div>';
 if(!r)return bar+'<h2>Все дела на сегодня сделаны!</h2><p>Пора отдохнуть. Завтра начнём новый день.</p>'+btn8('Поиграть',"go62('games')",'on8');
 if(!d.home.length||select8)return (d.home.length?btn8('К урокам',"show8('school')",'on8 row8'):'')+'<h2>Что задали?</h2><div class="tabs8">'+subjects6.map((s,i)=>btn8(s,'select8=true;toggleHome('+i+','+!d.home.includes(i)+')',d.home.includes(i)?'on8':'')).join('')+'</div>'+(d.home.length?btn8('К урокам',"show8('school')",'on8 row8'):'');
 const row=(t,v,action)=>btn8('<b>'+(v?'✓':'')+'</b>'+t,action,'task8 '+(v?'checked8':''));
 return bar+'<h2>'+r.t+'</h2>'+r.s.map((t,j)=>{let v=d.steps[r.i+'-'+j];return row(t,v,'step6('+r.i+','+j+','+!v+')')}).join('')+
 (r.i===1?d.home.map(i=>'<h3>'+subjects6[i]+'</h3>'+(review6[i]||['Сверь работу с заданием']).map((t,j)=>{let v=d.reviews[i+'-'+j];return row(t,v,'reviewToggle('+i+','+j+','+!v+')')}).join('')).join(''):'')+
 (ready6(r)?btn8('Готово · +'+[2,2,3,2,2][r.i]+' мон.','complete8('+r.i+')','on8 row8'):'')+
 btn8('Предметы · '+d.home.length,'select8=true;render()','link8')
}
function daily8(){
 const prev=document.querySelector('.list8'),scroll=prev?.dataset.key===page8+select8?prev.scrollTop:0;
 date=today;
 let p=db.pet6,alive=p.type!=null&&age63()>0,v=document.getElementById('view');
 v.className='daily8';v.dataset.room=room62;v.style.backgroundImage='';document.getElementById('nav').hidden=true;
 const nav=(label,id)=>btn8(label,"show8('"+id+"')",(page8===id||id==='day'&&['school','r0','r1'].includes(page8))?'on8':'');
 let content=p.type==null&&page8!=='more'?'<h2>Выбери дракончика</h2><div class="pick8">'+types6.map((t,i)=>btn8('<img src="assets/sprites/'+t+'.webp">'+typeNames6[i],'pick6('+i+')')).join('')+'</div>':
 page8==='room'?market9():page8==='goals'?quests9():page8==='quarter'?quarterPanel62()+'<p>Комплект выдаётся после подтверждения родителем при любом среднем балле.</p>'+btn8('К нарядам',"slot8='looks';show8('wear')",'row8'):page8==='wear'&&alive?wardrobe8():page8==='more'?'<h2>Ещё</h2>'+btn8('Квесты дня',"show8('goals')",'row8 on8')+btn8('Итоги четверти',"show8('quarter')",'row8')+Object.entries({main:'Дневник',games:'Мини-игры',nest:'Мой дракон',shop:'Лавка',console:'Сокровищница',parents:'Родителям'}).map(([id,t])=>btn8(t,"go62('"+id+"')",'row8')).join(''):page8==='school'?tasks8():page8==='r0'||page8==='r1'?routine8(Number(page8[1])):overview8();
 v.innerHTML='<div class="pet8"><div class="say8" role="status">'+(note8||(room9().sleep?'Сладких снов…':p.type==null?'Кто в яйце?':!alive?'Выполни первое дело, и я вылуплюсь!':p.meal8===today?'Я сыт. Давай поиграем!':'Покорми меня!'))+'</div>'+scene9(alive)+'</div><div class="paper8"><div class="hud7">'+nav('Сегодня','day')+(alive?nav('Одежда','wear'):'')+nav('Комната','room')+nav('Ещё','more')+'<span>'+balance()+' мон. · '+room9().gems+' ♦</span></div><div class="list8">'+content+'</div></div>';
 const list=v.querySelector('.list8');list.dataset.key=page8+select8;list.scrollTop=scroll;
}
const renderOld8=render;
render=function(){
 const v=document.getElementById('view');
 let daily=!admin62&&(room62==='home'||room62==='wardrobe');
 document.body.classList.toggle('simple8',daily);
 if(daily){if(room62==='wardrobe')page8='wear';daily8();dressPage10(v);return}
 v.classList.remove('daily8');renderOld8();dressPage10(v);
 const rotation=document.querySelector('#rotate63');
 if(rotation&&!rotation.querySelector('button'))rotation.insertAdjacentHTML('beforeend',btn8('Вернуться к дракону','home64()'));
};
const homeOld8=home64;
home64=function(){page8='day';select8=false;note8='';homeOld8()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&fmt(new Date())!==today)location.reload()});

const routines8=[['Утро','Заправить кровать','Умыться и почистить зубы','Одеться'],['Вечер','Убрать вещи на место','Приготовить одежду на завтра','Почистить зубы']];
function overview8(){
 const d=day(today),done=route6.filter(t=>d.checks[t.i]).length;
 const block=i=>btn8(routines8[i][0]+' · '+(d.routines8?.[i]?.filter(Boolean).length||0)+' из 3',"show8('r"+i+"')",'row8');
 return '<h2>Мои дела</h2>'+block(0)+btn8('Уроки · '+done+' из '+route6.length,"show8('school')",'row8')+block(1)+btn8('Квесты дня',"show8('goals')",'row8 on8')+'<p>За каждое дело ты получишь монеты. В выходной уроки можно пропустить.</p>'
}
function routine8(i){
 const checks=day(today).routines8?.[i]||[];
 return '<h2>'+routines8[i][0]+'</h2>'+routines8[i].slice(1).map((text,j)=>btn8('<b>'+(checks[j]?'✓':'')+'</b>'+text,'tick8('+i+','+j+')','task8 '+(checks[j]?'checked8':''))).join('')+btn8('Все дела',"show8('day')",'link8')
}
function tick8(i,j){
 if(!routines8[i]?.[j+1]||j<0)return;
 const d=day(today),egg=!age63();
 d.routines8??=[[],[]];
 if(d.routines8[i][j])return;
 d.routines8[i][j]=true;
 const paid=award62('routine:'+today+':'+i+':'+j,0,1);
 note8=(egg?'Я вылупился! ':'')+(paid?'+1 мон.':'');
 update()
}
