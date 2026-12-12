/* Scene controller: independent of the legacy learning and economy engine. */
window.AcademyWorld=(()=>{
 const rooms={home:{name:'Логово',objects:[['study','Книга заданий',10,20,20,45],['food','Столовая',60,16,15,28],['wardrobe','Гардероб',79,15,16,29],['shop','Лавка',75,46,23,36],['nest','Дракон',30,52,39,30]]},study:{name:'Академия',objects:[['main','Книга миссий',16,29,39,57],['games','Портал испытаний',54,29,40,57]]},main:{name:'Книга миссий'},games:{name:'Зал испытаний'},nest:{name:'Гнездо'},food:{name:'Столовая'},wardrobe:{name:'Гардероб'},shop:{name:'Лавка'},console:{name:'Башня времени'},parents:{name:'Родители'}};
 function button(label,fn,cls){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;return b}
 function decorate({view,nav,room,page,go,back,home,render,admin}){
  if(!rooms[room])return;
  view.classList.add('world7');view.dataset.room=room;
  const scene=view.querySelector('.scene62');
  if(scene){scene.querySelectorAll('.hot62').forEach(b=>{b.classList.add('object7');const label=document.createElement('span');label.textContent=b.getAttribute('aria-label');b.append(label)});}
  const hud=document.createElement('div');hud.className='hud7';
  hud.append(button('‹',back,'door7'),button('⌂',home,'door7'));
  const name=document.createElement('strong');name.textContent=rooms[room].name;hud.append(name);
  if(room==='home')hud.append(button('⚙',()=>go('parents'),'door7'));
  if(room==='nest')hud.append(button('Угощение',()=>go('food'),'door7'));
  if(room==='parents'||admin){const exit=nav.querySelector('button[onclick="adminExit62()"]');if(exit)hud.append(exit.cloneNode(true))}
  const pages=[...nav.querySelectorAll('button')].filter(b=>['◀','▶'].includes(b.textContent.trim()));
  if(pages.length){const book=document.createElement('div');book.className='pages7';pages.forEach(b=>book.append(b.cloneNode(true)));const count=nav.querySelector('span');if(count)book.insertBefore(count.cloneNode(true),book.lastChild);hud.append(book)}
  if(admin){const select=nav.querySelector('select');if(select){select.onchange=()=>go(select.value);hud.append(select)}}
  view.append(hud);nav.hidden=true;
 }
 return {rooms,decorate};
})();