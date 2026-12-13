/* Scene controller: independent of the legacy learning and economy engine. */
window.AcademyWorld=(()=>{
 const rooms={home:{name:'Логово',objects:[['study','Книга заданий',10,20,20,45],['food','Столовая',60,16,15,28],['wardrobe','Гардероб',79,15,16,29],['shop','Лавка',75,46,23,36],['nest','Дракон',30,52,39,30]]},study:{name:'Академия',objects:[['main','Книга миссий',16,29,39,57],['games','Портал испытаний',54,29,40,57]]},main:{name:'Книга миссий'},games:{name:'Зал испытаний'},nest:{name:'Гнездо'},food:{name:'Столовая'},wardrobe:{name:'Гардероб'},shop:{name:'Лавка'},console:{name:'Башня времени'},parents:{name:'Родители'}};
 const motifs={"study":"<path d=\"M5 8Q16 3 24 10Q32 3 43 8V37Q32 32 24 39Q16 32 5 37Z\"/><path d=\"M24 10V39M10 15L19 17M29 17L38 15\"/>","main":"<path d=\"M5 8Q16 3 24 10Q32 3 43 8V37Q32 32 24 39Q16 32 5 37Z\"/><path d=\"M24 10V39M10 15L19 17M29 17L38 15\"/>","games":"<path d=\"M24 3L39 22L24 45L9 22Z M9 22H39M24 3V45\"/>","food":"<path d=\"M5 25Q24 47 43 25Z M8 25H40M16 21Q10 13 19 8M26 21Q20 12 29 5\"/>","wardrobe":"<rect x=\"7\" y=\"5\" width=\"34\" height=\"38\" rx=\"3\"/><path d=\"M24 5V43M19 23H21M27 23H29\"/>","shop":"<path d=\"M5 18L10 6H38L43 18Z M9 18V42H39V18M16 42V27H32V42M5 18Q10 28 15 18Q20 28 25 18Q30 28 35 18Q40 28 43 18\"/>","nest":"<ellipse cx=\"24\" cy=\"27\" rx=\"14\" ry=\"18\"/><path d=\"M12 25L21 20L27 27L35 22\"/>","console":"<circle cx=\"24\" cy=\"24\" r=\"19\"/><path d=\"M24 10V24L34 30\"/>","feed":"<path d=\"M5 25Q24 47 43 25Z M8 25H40M16 21Q10 13 19 8\"/>","treat":"<circle cx=\"18\" cy=\"28\" r=\"10\"/><circle cx=\"32\" cy=\"28\" r=\"10\"/><path d=\"M24 20Q20 7 33 6\"/>","colors":"<circle cx=\"16\" cy=\"17\" r=\"9\"/><circle cx=\"32\" cy=\"17\" r=\"9\"/><circle cx=\"24\" cy=\"32\" r=\"9\"/>","wings":"<path d=\"M24 39Q4 33 4 7Q18 9 24 25Q30 9 44 7Q44 33 24 39Z\"/>","horns":"<path d=\"M12 40Q3 23 10 5Q15 25 23 30M36 40Q45 23 38 5Q33 25 25 30\"/>","accessories":"<path d=\"M6 13L16 25L24 9L32 25L42 13L36 38H12Z\"/>","effects":"<path d=\"M24 3L29 19L45 24L29 29L24 45L19 29L3 24L19 19Z\"/>","toys":"<circle cx=\"24\" cy=\"24\" r=\"18\"/><path d=\"M6 24H42M24 6Q10 24 24 42Q38 24 24 6\"/>","interior":"<path d=\"M5 25L24 7L43 25V42H5Z M19 42V29H29V42\"/>","looks":"<path d=\"M6 13L16 25L24 9L32 25L42 13L36 38H12Z\"/>"};
 function button(label,fn,cls){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;return b}
 function decorate({view,nav,room,page,go,back,home,render,admin}){
  if(!rooms[room])return;
  view.classList.add('world7');view.dataset.room=room;
  const scene=view.querySelector('.scene62');
  if(scene){scene.querySelectorAll('.hot62').forEach(b=>{b.classList.add('object7');const label=document.createElement('span');label.textContent=b.getAttribute('aria-label');const key=(b.getAttribute('onclick')||'').match(/,'([^']+)'\)/)?.[1];if(motifs[key]){const art=document.createElement('i');art.className='objectGlyph7';art.setAttribute('aria-hidden','true');art.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+motifs[key]+'</svg>';b.append(art)}b.append(label)});}
  const hud=document.createElement('div');hud.className='hud7';
  hud.append(button('‹',back,'door7'),button('⌂',home,'door7'));
  const name=document.createElement('strong');name.textContent=rooms[room].name;hud.append(name);
  if(room==='study')hud.append(button('Башня времени',()=>go('console'),'door7'));
  const targets={main:[56,53,'Открыть книгу'],games:[50,61,'Начать испытания'],nest:[24,55,'К гнезду'],console:[80,30,'К часам']};
  const panel=view.querySelector('.panel7');
  if(targets[room] && panel){
    const [x,y,label]=targets[room];
    const toggle=button('',()=>show(!panel.hidden),'door7 panorama7');
    const target=button(label,()=>show(false),'target7');
    target.style.left=x+'%';
    target.style.top=y+'%';
    function show(open){
      panel.hidden=open;
      target.hidden=!open;
      toggle.textContent=open?'Вернуться':'Осмотреть';
      toggle.setAttribute('aria-expanded',String(open));
      if(open)target.focus();else toggle.focus();
    }
    toggle.textContent='Осмотреть';
    toggle.setAttribute('aria-expanded','false');
    target.hidden=true;
    hud.append(toggle);
    toggle.title=rooms[room].name;
    view.append(target);
  }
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