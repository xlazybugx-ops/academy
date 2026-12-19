// Only selection lives here. No catalogue cursor is written to the profile.
const roomGroups32={bed:'Кровати',rug:'Ковры',lamp:'Светильники',picture:'Картины',plant:'Растения',showcase:'Витрина',extra:'Другой декор',finish:'Отделка комнаты',bath:'Ванны для душа',court:'Площадки',orb:'Мячи'};
const petGroups32={cape:'Шарфы',vest:'Жилеты',mantle:'Плащи',hat:'Короны',horn:'Рога',wing:'Крылья',skin:'Расцветки',chain:'Ожерелье',premium:'Особые украшения',looks:'Сезонные наряды'};
let shelf32=null;
function gearName32(k,i){
 if(k==='wing')return wings33[i][0];
 if(k==='hat')return ['Рубиновая корона','Ледяная диадема','Аметистовая тиара','Хранитель леса','Морской странник','Солнечный рыцарь','Лунный чародей','Венок из роз','Башенная корона','Венец из кристаллов'][i];
 if(k==='horn')return horns30[i][0];
 const names={cape:['Шарф с застёжкой','Двойной шейный платок','Шарф с листьями'],vest:['Жилет с карманами','Стёганый жилет','Жилет с воротником'],mantle:['Походный плащ','Плащ с фестонами','Звёздная мантия'],};
 const start={cape:6,vest:4,mantle:4}[k];
 if(i>=start+4)return names[k][i-start-4];
 if(i>=start)return cloth12[i-start+6][0];
 if(k==='cape')return cloth12[i][0]+' шарф';
 if(k==='vest')return cloth12[[2,1,4,3][i]][0]+' жилет';
 if(k==='mantle')return ['Звёздный','Лесной','Небесный','Рубиновый'][i]+' плащ';
 return gear8[k][0]+' · '+['Золото','Лёд','Аметист'][i]
}
function catalog32(room){
 const p=db.pet6,m=room9(),rows=[];
 function add(k,i,name,price,owned,on,currency='coin'){
  rows.push({k,i,key:k+'-'+i,name,price,owned:!!owned,on:!!on,currency});
 }
 if(room){
  for(const [id,[name,price]] of Object.entries(furniture9))add(slot24(id),id,name,price,m.bought[id],m.placed[id],'gem');
  for(const [id,name,price] of items6)if(['shelf','fountain','ball','crystals'].includes(id))add('extra',id,name,price,p.owned[id],p.equipped[id]);
  if(age63())for(const [k,items] of Object.entries(sports54))items.forEach(([name,price],i)=>{if(i)add(k,i,name,price,m.sports54?.[k+'-'+i],selected54(k)===i)});
  if(age63())baths46.forEach(([name,price],i)=>{if(i)add('bath',i,name,price,m.baths46?.[i],m.tub46===i,'gem')});
  const d=roomDesign24();
  roomNames24.forEach((name,i)=>add('finish',i,name,50,d.owned[i],d.theme===i));
 }else{
  for(const [k,spec] of Object.entries(cuts12))spec.cost.forEach((cost,i)=>{
   const on=worn8(k)===i;
   add(k,i,gearName32(k,i),cost,p.owned63?.[k+i]||on||(!i&&p.owned[gear8[k][1]]),on)
  });
  skins12.forEach(([name,,price],i)=>{if(i)add('skin',i,name,price,m.skins12?.[i],m.skin12===i)});
  add('chain',0,'Золотое ожерелье',5,m.jewel,m.chain,'gem');
  const pr=db.premium23;
  premiumKinds23.forEach((kind,slot)=>premiumThemes23.forEach(([name,,price],j)=>{
   const i=slot*3+j;add('premium',i,kind+' · '+name,price,pr?.owned[i],pr?.worn[slot]===i)
  }));
  themes9.forEach(([name],i)=>{if(m.sets[i])add('looks',i,name,0,true,m.outfit===i)});
 }
 return rows
}
function pickShelf32(group,key){
 const s=shelf32,all=catalog32(s.room),available=all.filter(x=>x.owned!==s.shop&&(s.shop||(!sports54[x.k]&&x.k!=='bath')));
 const first=available.find(x=>x.key===key)||available.find(x=>!s.shop&&x.k===group&&x.on)||available.find(x=>x.k===group)||available.find(x=>!s.shop&&x.on)||available[0];
 s.group=first?.k;s.key=first?.key;s.receipt=null;
}
function current32(){
 const s=shelf32;
 return catalog32(s.room).find(x=>x.key===s.key&&x.owned!==s.shop)
}
const openBefore32=open11;
open11=function(page,n=0){
 shelf32=null;
 const room=page==='furniture'||page==='room24';
 if((room||['wardrobe-menu','closet','jewels12','premium','necklace'].includes(page))&&db.pet6.type!=null){
  const k=page==='room24'?'finish':page==='closet'?kind11:page==='premium'?'premium':page==='necklace'?'chain':room&&n===1?'bed':null;
  shelf32={room,shop:false};
  if(k&&k!=='looks'&&!catalog32(room).some(x=>x.k===k&&x.owned))shelf32.shop=true;
  pickShelf32(k);
  page=room?'furniture':'wardrobe-menu';n=0
 }
 openBefore32(page,n)
};
function tab32(shop){
 const s=shelf32;if(!active32()||s.shop===shop)return;
 const key=s.receipt?.key||s.key;
 s.shop=shop;pickShelf32(s.group,key);render()
}
function group32(k){pickShelf32(k);render()}
function turn32(step){
 const s=shelf32,rows=catalog32(s.room).filter(x=>x.k===s.group&&x.owned!==s.shop);
 if(!rows.length)return;
 const i=rows.findIndex(x=>x.key===s.key);
 pickShelf32(s.group,rows[(i+step+rows.length)%rows.length].key);render()
}
function credit32(x){return x.k==='skin'&&colorCredit15()}
function blocked32(x){
 if(admin62||!x.price||credit32(x))return '';
 if(purchases26()>=2)return 'Уже две покупки за неделю. Новые — с понедельника.';
 const gems=x.currency==='gem',missing=x.price-(gems?room9().gems:balance());
 return missing>0?'Не хватает '+missing+(gems?' ♦':' мон.'):''
}
function buy32(key){
 if(!active32()||!shelf32.shop||(!shelf32.room&&!age63()))return;
 const x=current32();if(!x||x.key!==key||blocked32(x))return;
 const {k,i,price}=x,m=room9(),p=db.pet6,credit=credit32(x);
 if(!admin62){
 if(credit)credit.skinRedeemed15=i;
 else if(x.currency==='gem'){
  m.gems-=price;economy26().purchases.push({id:k==='bath'?'bath-'+i:k==='chain'?'necklace':i,date:today})
 }else if(price&&!spend6(k==='extra'?i:k+'-'+i,price))return;
 }
 own41(x);
 shelf32.receipt=x;save();render()
}
function own41({k,i},room=shelf32.room){
 const m=room9(),p=db.pet6;
 if(sports54[k])(m.sports54??={})[k+'-'+i]=true;
 else if(k==='bath')(m.baths46??={})[i]=true;
 else if(k==='finish')roomDesign24().owned[i]=true;
 else if(k==='extra')p.owned[i]=true;
 else if(room)m.bought[i]=true;
 else if(k==='premium')premium23().owned[i]=true;
 else if(k==='skin')(m.skins12??={})[i]=true;
 else if(k==='chain')m.jewel=true;
 else (p.owned63??={})[k+i]=true;
}
// Apply a selection only to the supplied appearance. Store previews use a copy.
function place32(x,p,d,pr,remove){
 const {k,i}=x,m=p.room9;
 if(k==='bath')return;
 if(k==='finish'){d.theme=remove?-1:i;return}
 if(k==='extra'||furniture9[i]){
  const zone=zones24[slot24(i)];
  for(const id in m.placed)if(zones24[slot24(id)]===zone)m.placed[id]=false;
  for(const id of ['shelf','fountain','ball','crystals'])if(zones24[id]===zone)p.equipped[id]=false;
  if(zone==='large')m.sleep=false;
  (k==='extra'?p.equipped:m.placed)[i]=!remove;
  for(const [legacy,id] of Object.entries(previous9))if(zones24[id]===zone)p.equipped[legacy]=!remove&&id===i;
  return
 }
 const set=(slot,value)=>{(p.style63??={})[slot]=value;p.equipped[gear8[slot][1]]=false};
 if(k==='skin')m.skin12=remove?0:i;
 else if(k==='chain'){m.chain=!remove;if(!remove)delete pr.worn[1]}
 else if(k==='looks'){m.outfit=remove?null:i;if(!remove){set('vest',null);set('wing',null)}}
 else if(k==='premium'){
  const slot=Math.floor(i/3);
  delete pr.worn[slot];
  if(!remove){
   if(slot===1)m.chain=false;
   if(Object.keys(pr.worn).length>=2)delete pr.worn[Object.keys(pr.worn)[0]];
   pr.worn[slot]=i
  }
 }else{
  if(!remove&&(k==='hat'||k==='horn'))set(k==='hat'?'horn':'hat',null);
  if(!remove&&(k==='vest'||k==='wing'))m.outfit=null;
  set(k,remove?null:i)
 }
}
function use32(key){
 if(!active32()||shelf32.shop||(!shelf32.room&&!age63()))return;
 const x=current32();if(!x||key!==x.key||!x.owned)return;
 place32(x,db.pet6,roomDesign24(),premium23(),x.on);
 save();render()
}
function scene32(){
 const s=shelf32,x=current32(),pet=db.pet6,d=db.roomDesign24,pr=db.premium23;
 if(s.shop&&sports54[(s.receipt||x)?.k])return preview54(s.receipt||x);
 if(s.shop&&x?.k==='bath')return {scene:'<div class="space9 spa46"><div class="model8">'+tub46(x.i)+'</div></div>'};
 const projected=structuredClone(pet),finish={...d},effects={...pr,worn:{...pr?.worn}};
 projected.room9.sleep=false;
 if(s.shop&&x)place32(x,projected,finish,effects,false);
 try{
  db.pet6=projected;db.roomDesign24=finish;db.premium23=effects;
  const scene=scene9(age63()>0);
  let nightScene;
  if(x?.k==='bed'&&(s.shop||x.on)&&age63()>0){projected.room9.sleep=true;nightScene=scene9(true)}
  return {scene,nightScene}
 }finally{db.pet6=pet;db.roomDesign24=d;db.premium23=pr}
}
function active32(){
 return shelf32&&focus11===(shelf32.room?'furniture':'wardrobe-menu')&&db.pet6.type!=null
}
// Older entry points must not revive the combined buy-and-equip controls.
const showBefore32=show8,goBefore32=go62;
show8=function(page,msg=''){
 if(page==='room'||page==='wear')return open11(page==='room'?'furniture':'wardrobe-menu');
 shelf32=null;return showBefore32(page,msg)
};
go62=function(target){
 if(target==='wardrobe'||target==='shop'){
  open11('wardrobe-menu');
  if(target==='shop'&&active32())tab32(true);
  return
 }
 shelf32=null;return goBefore32(target)
};
const contentBefore32=content11;
content11=function(){
 if(!active32())return contentBefore32();
 const s=shelf32,own=s.room?'Моя комната':'Примерочная',groups=s.room?roomGroups32:petGroups32;
 const button=(label,action,cls='')=>'<button type="button" class="'+cls+'" onclick="'+action+'">'+label+'</button>';
 const tabs='<div class="tabs32">'+[own,'Магазин'].map((name,i)=>'<button aria-pressed="'+(s.shop===!!i)+'" onclick="tab32('+!!i+')">'+name+'</button>').join('')+'</div>';
 const pane=html=>'<section class="collection32">'+tabs+html+'</section>';
 if(!s.room&&!age63())return pane('<p>Сначала помоги дракону вылупиться.</p>'+button('К первому делу',"open11('morning')",'main32'));
 if(sports54[s.receipt?.k])return pane('<strong>'+s.receipt.name+' теперь у тебя!</strong>'+button('Выбрать для игры',"play54('"+s.receipt.k+"',"+s.receipt.i+")",'main32')+button('Продолжить покупки','group32(shelf32.group)'));
 if(s.receipt?.k==='bath')return pane('<strong>'+esc(s.receipt.name)+' теперь у тебя!</strong><p>Ванна появится только во время купания.</p>'+button('Выбрать для душа','openBath46('+s.receipt.i+')','main32'));
 if(s.receipt)return pane('<div class="empty32" role="status"><strong>'+esc(s.receipt.name)+' теперь у тебя!</strong><p>'+(s.room?'Открой свои вещи, чтобы изменить комнату.':'Примерь обновку на драконе.')+'</p></div>'+button(s.room?'К своим вещам':'В примерочную','tab32(false)','main32')+button('Продолжить покупки','group32(shelf32.group)'));
 const available=catalog32(s.room).filter(row=>row.owned!==s.shop&&(s.shop||(!sports54[row.k]&&row.k!=='bath')));
 if(!available.length){
  const title=s.shop?'Всё уже у тебя!':s.room?'В комнате пока пусто':'Пока нет нарядов';
  const help=s.shop?'Здесь появятся новые вещи.':s.room?'Выбери мебель в магазине. Купленные вещи появятся здесь.':'В магазине есть бесплатные вещи. Забери первую и надень её здесь.';
  return pane('<div class="empty32"><strong>'+title+'</strong><p>'+help+'</p></div>'+button(s.shop?own:'В магазин','tab32('+!s.shop+')','main32'))
 }
 const rows=available.filter(row=>row.k===s.group),i=rows.findIndex(row=>row.key===s.key),x=rows[i];
 if(!x){pickShelf32();return content11()}
 const selector='<select aria-label="Категория" onchange="group32(this.value)">'+Object.entries(groups).filter(([k])=>available.some(r=>r.k===k)).map(([k,name])=>'<option value="'+k+'" '+(k===s.group?'selected':'')+'>'+name+'</option>').join('')+'</select>';
 const arrow=(direction,label)=>rows.length<2?'<span></span>':'<button aria-label="'+label+'" onclick="turn32('+direction+')">'+(direction===1?'›':'‹')+'</button>';
 const item='<div class="pick32">'+arrow(-1,'Предыдущий вариант')+'<div aria-live="polite"><strong>'+esc(x.name)+'</strong>'+(rows.length>1?'<small>'+(i+1)+' из '+rows.length+'</small>':'')+'</div>'+arrow(1,'Следующий вариант')+'</div>';
 let action,info;
 if(s.shop){
  const block=blocked32(x),price=x.price+(x.currency==='gem'?' ♦':' мон.');
  info=block||(x.k==='showcase'?'Вместо растения или полки. Отделка под цвет комнаты.':s.room?'Покупка попадёт в «Мою комнату».':'Покупка попадёт в примерочную.');
  const label=admin62?'Взять бесплатно':credit32(x)?'Забрать оплаченный цвет':!x.price?'Забрать бесплатно':'Купить за '+price;
  action=block?'<button disabled>'+label+'</button>':button(label,"buy32('"+x.key+"')",'main32');
 }else{
  const fixed=['finish','skin'].includes(x.k);
  const label=fixed?(x.on?'Вернуть исходный вид':'Применить'):s.room?(x.on?'Убрать':'Поставить'):(x.on?'Снять':'Надеть');
  info=x.on?(s.room?'Уже в комнате':'Сейчас на драконе'):(s.room?'В твоей коллекции':'В твоём гардеробе');
  action=button(label,"use32('"+x.key+"')",'main32');
  if(!s.room&&available.some(r=>r.on&&r.k!=='skin'))action+=button('Снять всё','clearLook30()','reset32');
 }
 if(sports54[x.k]){info=blocked32(x)||'Только для игры с мячом. Выбор в «Заботе».';action+=button('Вернуться к игре','play54()')}
 if(x.k==='bath'){
  info=blocked32(x)||'Только для душа. Место в комнате не занимает.';
  action+=button('Вернуться в душ','openBath46()')
 }
 return pane(selector+item+'<div class="status32" role="status">'+info+'</div>'+action)
};
// Some early saves only recorded the equipped variant, especially free gifts.
// Keep it available after the first removal or replacement.
function restoreCollection32(){
 const p=db.pet6,m=room9();
 for(const k of Object.keys(cuts12)){
  const i=worn8(k);
  if(Number.isInteger(i)&&i>=0&&i<cuts12[k].count)(p.owned63??={})[k+i]=true
 }
 for(const [id,on] of Object.entries(m.placed))if(on&&furniture9[id])m.bought[id]=true;
 if(m.chain)m.jewel=true;
 const d=roomDesign24();if(d.theme>=0)d.owned[d.theme]=true;
 for(const i of Object.values(db.premium23?.worn||{}))db.premium23.owned[i]=true
}
