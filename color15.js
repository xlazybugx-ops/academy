function colorState15(){
 const m=room9(),i=Number(m.skin12);
 m.skin12=Number.isInteger(i)&&i>=0&&i<skins12.length?i:0;
 m.skins12??={};if(m.skin12)m.skins12[m.skin12]=true;
 return m
}
function colorCredit15(){return db.purchases.find(p=>p.id===0&&p.status==='owned'&&!p.skinRedeemed15)}
const categoryBefore15=category11;
category11=function(k){if(k==='skin'){kind11=k;open11('closet',colorState15().skin12)}else categoryBefore15(k)};
skinChoose12=function(value){
 const i=Number(value);if(!Number.isInteger(i)||i<0||i>=skins12.length)return;
 if(db.pet6.type==null||!age63()){open11('morning');return}
 const m=colorState15(),credit=colorCredit15();
 if(i&&!m.skins12[i]){
  if(credit)credit.skinRedeemed15=i;
  else if(!spend6('skin12-'+i,skins12[i][2])){kind11='skin';cursor11=i;show8('wear','Не хватает монет для этой расцветки');return}
  m.skins12[i]=true
 }
 m.skin12=i;save();show8('day','Расцветка применена')
};
const closetBefore15=closetPage11;
closetPage11=function(){
 if(kind11!=='skin'||!age63())return closetBefore15();
 const i=((cursor11%skins12.length)+skins12.length)%skins12.length,m=colorState15(),active=m.skin12===i,owned=!i||m.skins12[i],credit=!owned&&colorCredit15(),cost=skins12[i][2],short=!owned&&!credit&&balance()<cost;
 const bonus=owned?'Расцветка уже доступна':credit?'Доступен один оплаченный цвет':short?'Нужно '+cost+' монет. Сейчас у тебя '+balance()+'.':'Стоимость '+cost+' монет';
 const label=active?'Этот цвет выбран':short?'Заработать монеты':owned||credit?'Применить цвет':'Купить и применить';
 const action=short?"open11('tasks')":'skinChoose12('+i+')';
 let html=card11(skins12[i][0],'Листай цвета для примерки. После применения ты увидишь дракона в комнате.',bonus,action,label,preview11(dragon8(db.pet6.type,true,{skin:i})))+pager11(i,skins12.length,"open11('closet',")+action11('Другой вид одежды',"open11('wardrobe-menu')");
 if(active)html=html.replace('class="primary11"','class="primary11" disabled aria-disabled="true"');
 return html
};
// Older links lead to the same picker. Buying the generic item never charges blindly.
const buyBefore15=buy;
buy=function(i){if(i===0){category11('skin');return}return buyBefore15(i)};
const actionBefore15=sceneAction62;
sceneAction62=function(k,r){if(k==='food'&&r==='colors'){category11('skin');return}return actionBefore15(k,r)};
const dressBefore15=dressPage10;
dressPage10=function(v){dressBefore15(v);const b=v.querySelector('[onclick="buy(0)"]');if(b){b.disabled=false;b.textContent=colorCredit15()?'Выбрать оплаченный цвет':'Выбрать расцветку'}};
// The six classic sprite choices must not remain hidden under a custom tint.
color62=function(i){
 if(!Number.isInteger(i)||!types6[i])return;
 const p=db.pet6;if(p.type==null){go62('nest');return}
 p.colors??={};p.colors[p.type]=true;
 if(!p.colors[i]&&i!==p.type){if(!spend6('color-'+i,25)){category11('skin');note8='Не хватает монет';render();return}p.colors[i]=true}
 p.type=i;colorState15().skin12=0;save();show8('day','Применён '+typeNames6[i].toLowerCase()+' окрас')
};
const renderBefore15=render;
render=function(){colorState15();renderBefore15();if(focus11==='home'&&(note8==='Расцветка применена'||note8.startsWith('Применён '))){const notice=document.querySelector('#view .notice11'),pet=document.querySelector('#view .pet8');if(notice&&pet){notice.className='say8';pet.prepend(notice)}}};
