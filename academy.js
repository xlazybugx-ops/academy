// Shared visual language for the day planner and secondary rooms.
const emblems10={
 day:'M12 2L22 7V17L12 22L2 17V7Z M7 12L11 16L17 8',
 wear:'M8 3Q12 10 16 3L22 7L19 12L17 11V21H7V11L5 12L2 7Z',
 room:'M2 11L12 2L22 11 M5 9V21H19V9 M10 21V14H14V21',
 more:'M3 5H21M3 12H21M3 19H21',
 coin:'M12 2A10 10 0 1 1 11.99 2 M12 6L16 12L12 18L8 12Z',
 gem:'M2 9L7 3H17L22 9L12 22Z M2 9H22 M12 22L8 9L12 3L16 9Z',
 sun:'M12 6A6 6 0 1 1 11.99 6 M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
 moon:'M18 17A10 10 0 0 1 7 3A10 10 0 1 0 21 16Z M16 3V9M13 6H19',
 book:'M2 4Q8 2 12 6Q16 2 22 4V20Q16 18 12 22Q8 18 2 20Z M12 6V22',
 star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z'
};
function icon10(k){
 return '<svg aria-hidden="true" class="mark10 '+k+'10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+emblems10[k]+'"/></svg>'
}
function money10(){
 return '<span class="wallet10"><span aria-label="Монеты">'+'<img class="mark10 coin10" width="18" height="18" alt="" src="coin37.svg">'+balance()+'</span><span aria-label="Кристаллы">'+'<img class="mark10 gem10" width="18" height="18" alt="" src="gem37.svg">'+room9().gems+'</span></span>'
}
function dressPage10(v){
 const hud=v.querySelector('.hud7');
 const stat=hud.querySelector('.stat7')||hud.querySelector(':scope > span:last-child');
 if(stat&&!admin62)stat.outerHTML=money10();
 for(const button of v.querySelectorAll('.hud7 button,.list8 > .row8')){
   const k={'Сегодня':'day','Одежда':'wear','Комната':'room','Ещё':'more','Утро':'sun','Уроки':'book','Вечер':'moon','Квесты дня':'star','Дневник':'book','Итоги четверти':'star','Родителям':'day'}[button.textContent.split(' · ')[0]];
   if(k)button.insertAdjacentHTML('afterbegin',icon10(k));
   if(button.textContent==='‹')button.setAttribute('aria-label','Назад');
   if(button.textContent==='⌂')button.setAttribute('aria-label','Домой')
 }
 if(!v.classList.contains('world7'))return;
 const art={food:'attic',study:'world7-main',parents:'world7-main',shop:'world7-console'};
 if(art[room62]&&!admin62){
   v.style.backgroundImage='url(assets/rooms/'+art[room62]+'.webp)';
   v.querySelector('.scene62')?.remove();
   let w=v.querySelector('.panel7');
   if(!w){w=document.createElement('div');w.className='fit63 panel7 artPanel7';v.append(w)}
   if(room62==='study')w.innerHTML='<section class="study10"><h2>Академия</h2>'+btn8(icon10('book')+'Дневник',"go62('main')")+btn8(icon10('star')+'Мини-игры',"go62('games')")+'</section>';
   if(room62==='food'&&!panel7)w.innerHTML='<section class="food10"><div class="preview63">'+pet63()+'</div><div><h2>Столовая</h2>'+btn8('Покормить','care10()')+btn8('Ягоды · 2 монеты','feed6(true)')+btn8('Сменить окрас',"sceneAction62('food','colors')")+'</div></section>';
   if(room62==='shop'&&!panel7)w.innerHTML=inspected7===null?Inventory7.draw(items6,db.pet6,balance(),'shop','',categories62):Inventory7.detail(items6[inspected7],inspected7,db.pet6,balance())
 }
 if(room62==='nest'){
  v.querySelector('.location-art')?.closest('section')?.remove();
  const box=v.querySelector('.preview63');
  if(box)box.parentNode.classList.add('profile10')
 }
}
function care10(){
 if(db.pet6.type==null||!age63()){go62('nest');return}
 home64();care8()
}
