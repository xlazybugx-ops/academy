(()=>{
 const prior=render,age=age63,results=results39,wallet=money10;
 let all=false,section='',scroll=0;
 age63=()=>admin62?Math.max(1,age()):age();
 results39=function(){
  const data=results();
  if(admin62&&all)for(const h of data.hits)if(!h.length)h.push('Тест');
  return data
 };
 money10=()=>admin62?'<button class="exit41 wallet10" onclick="adminExit62()" aria-label="Выйти из теста">Тест <img class="coin10" src="coin37.svg" alt=""><img class="gem10" src="gem37.svg" alt=""> ∞ ×</button>':wallet();
 function reset(){
  stack7.length=0;panel7=false;tab=0;date=today;parent=false;
  section='';scroll=0;open11('home')
 }
 adminEnter62=function(unlock=true){
  if(!parent||admin62)return;
  real62=db;db=JSON.parse(JSON.stringify(real62));admin62=true;all=unlock;
  const p=db.pet6,m=room9();
  p.type??=0;m.sleep=false;
  if(all){
   themes9.forEach((_,i)=>m.sets[i]=true);
   for(const room of [true,false])for(const x of catalog32(room))if(!x.owned)own41(x,room);
  }
  reset()
 };
 adminExit62=function(){
  if(!admin62)return;
  if(Trials7.active())Trials7.exit();
  db=real62;real62=null;admin62=false;all=false;reset()
 };
 function parents(v){
  const sections=[...v.querySelectorAll('.panel7 > section')];
  const title=s=>s.querySelector('h2')?.textContent||'';
  const page=document.createElement('main');page.className='page41';
  const nav=document.createElement('div');nav.className='nav41';
  function button(label,fn,cls=''){
   const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',label);b.className=cls;b.onclick=fn;return b
  }
  const go=name=>{section=name;scroll=0;render()};
  nav.append(button(section?'‹ Назад':'‹ В игру',()=>section?go(''):reset()));
  const heading=document.createElement('strong');heading.textContent=admin62?'Тестовый режим':'Родителям';
  nav.append(heading);
  if(admin62)nav.append(button('Выйти из теста',adminExit62,'exit41'));
  if(!parent){
   section='';page.append(...sections);
   const pin=page.querySelector('#pin');
   pin.setAttribute('aria-label','PIN');pin.onkeydown=e=>{if(e.key==='Enter')unlockParent()};
  }else{
   const options=sections.filter(s=>title(s)!=='Тестирование'&&!(admin62&&s.querySelector('input[type=file]')));
   const chosen=options.find(s=>title(s)===section);
   if(chosen)page.append(chosen);
   else{
    section='';
    const card=document.createElement('section');card.className='test41';
    card.innerHTML='<img alt="" src="assets/v6/chest-gold.webp"><h2>Тестирование</h2><p>Временная копия игры. При выходе или обновлении страницы все пробные изменения исчезнут.</p>';
    if(!admin62){
     card.append(button('Открыть всё',()=>adminEnter62(true),'gold41'),button('Проверить покупки',()=>adminEnter62(false)));
     card.insertAdjacentHTML('beforeend','<small>Откройте сразу все вещи и кубки или берите товары по одному без монет и кристаллов.</small>')
    }else{
     card.append(button('Вернуться к проверке',reset,'gold41'));
    }
    page.append(card);
    for(const s of options){
     const label=title(s);
     page.append(button(label,()=>go(label),'row41'))
    }
   }
  }
  v.className='world7 parents41';v.style.backgroundImage='';v.replaceChildren(nav,page);
  page.scrollTop=scroll;page.onscroll=()=>{if(page.isConnected)scroll=page.scrollTop}
 }
 render=function(){
  const v=document.getElementById('view');
  v.classList.remove('parents41');
  if(room62!=='parents'){section='';scroll=0;if(admin62)parent=false}
  prior();
  if(room62==='parents'){parents(v);return}
  if(!admin62)return;
  v.querySelectorAll('.admin62,.stat7').forEach(e=>e.remove());
  if(!v.querySelector('.exit41')){
   const exit=v.querySelector('.hud7 [onclick="adminExit62()"]');
   if(exit){exit.classList.add('exit41');exit.textContent='Тест · выход'}
   else v.querySelector('.hud7')?.insertAdjacentHTML('beforeend',money10())
  }
  const note=v.querySelector('.hall13 > p,.bonus-game11');
  if(note)note.textContent='Тест · пробные награды не сохраняются'
 }
})();
