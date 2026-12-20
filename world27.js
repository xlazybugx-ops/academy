const daily27=daily8;
daily8=function(){
 daily27();
 const v=document.getElementById('view'),list=v.querySelector('.list8');
 if(!list)return;
 v.dataset.page=focus11;
 if(v.matches('.home11')){
 const d=day(today),left=r=>routines8[r].slice(1).find((_,j)=>!d.routines8?.[r]?.[j]);
 const morning=left(0),lesson=(!isWeekend25(today)||d.v6?.home?.length)&&route6.find(r=>!d.checks[r.i]),evening=left(1);
 const next=morning?'morning':lesson?'lesson':evening?'evening':'quests';
 const title=morning||(lesson&&date===today?lessonTitle38():lesson?.t)||evening||'Все дела готовы! К квестам';
 const items=[['berries','Забота','care'],['crown','Одежда','wardrobe-menu'],['nest','Комната','furniture'],['crystals','Бонусы','family']];
 const notice=list.querySelector('.notice11');
 list.innerHTML='<button class="next27" aria-description="Продолжить дела" onclick="open11(\''+next+'\')"><small>'+(morning?'Утро':lesson?'Учёба':evening?'Вечер':'Готово')+' · '+today.slice(8)+'.'+today.slice(5,7)+'</small>'+esc(title)+' ›</button><div class="dock27">'+items.map(([art,name,page])=>'<button onclick="open11(\''+page+'\')"><img alt="" src="assets/v6/'+art+'.webp">'+name+'</button>').join('')+'</div>';
 if(notice)list.prepend(notice);
 const model=v.querySelector('.model8');
 model.role='button';model.tabIndex=0;model.setAttribute('aria-label','Позаботиться о драконе');model.onclick=()=>open11(age63()?'care':'morning');model.onkeydown=e=>{if(['Enter',' '].includes(e.key))model.click()};
 v.querySelector('.hud7 button').hidden=true;
 }
 if(v.matches('.fittingView21')){
 const hint=v.querySelector('.fittingHint21');if(hint)hint.textContent=active32()?(shelf32.shop&&!shelf32.receipt&&current32()?'Предпросмотр':shelf32.room?'Моя комната':'Мой дракон'):['jewels12','wardrobe-menu'].includes(focus11)?'Моя комната':'Примерка';
 const pager=list.querySelector('.pager11'),title=list.querySelector('h1');
 if(pager&&title){pager.querySelector('span').replaceChildren(title);list.prepend(pager)}
 }
 if(focus11==='menu')sound62.menu(v.querySelector('.hud7'));
 if(focus11==='menu'||focus11==='tasks'){
 const card=list.querySelector('.card11');
 if(card){card.classList.add('tiles27');const icons=focus11==='menu'?['book','ball','crown','nest','chest-gold','lantern']:['book','lantern','star','nest'];
 card.querySelectorAll('button').forEach((b,i)=>{const a=icons[i];if(a)b.insertAdjacentHTML('afterbegin','<img alt="" src="'+(a==='book'?'assets/games/card-back.webp':'assets/v6/'+a+'.webp')+'">')})}
 }
};
