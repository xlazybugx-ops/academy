(()=>{
 const prior=daily8;
 daily8=function(){
  if(focus11!=='care'||db.pet6.type==null||!age63()||room9().sleep)return prior();
  focus11='home';
  try{prior()}finally{focus11='care'}
  const v=document.getElementById('view'),pet=db.pet6,model=v.querySelector('.model8'),list=v.querySelector('.list8');
  v.dataset.page='care';
  v.querySelector('.hud7 button').hidden=false;
  const dressed=model.innerHTML,src=i=>'assets/care/'+i+'.webp';
  const state=pet.care40?.day===today?pet.care40:(pet.care40={day:today,bites:0});
  const full=()=>pet.meal8===today;
  const favorite=(Number(today.slice(-2))+pet.type)%3;
  const names=['Яблоко','Ягоды','Булочка','Губка','Душ','Полотенце','Ласка','Мяч','Сон'];
  const hint=document.createElement('div');
  hint.className='hint40';hint.role='status';v.append(hint);
  let mode,step,selected,ball;
  function button(i,label,action,aria=label){
   const b=document.createElement('button');
   b.setAttribute('aria-label',aria);
   if(i!=null)b.innerHTML='<img draggable="false" alt="" src="'+src(i)+'">';
   b.append(label);b.onclick=action;list.append(b);return b
  }
  function stage(next,msg){
   model.classList.remove('foam40');
   if(mode==='bath')model.innerHTML=dressed;
   mode=next;step=0;selected=null;ball?.remove();
   list.replaceChildren();list.className='list8 tools40';hint.textContent=msg;
   model.setAttribute('aria-label','Погладить дракончика');
   if(next!=='main')button(null,'‹ Назад',()=>main());
  }
  function main(msg){
   stage('main',msg||(!full()?'Угости меня!':!state.clean?'Давай купаться!':'Погладь меня или поиграем!'));
   button(0,full()?'Сыт ✓':'Еда',()=>full()?open11('quests',1):food(),full()?'Сыт · квесты':'Покормить');
   button(4,state.clean?'Чист ✓':'Душ',bath);
   button(6,state.love?'Ласка ✓':'Ласка',()=>stage('love','Проведи пальцем по мне или коснись трижды'));
   button(7,state.play?'Мяч ✓':'Мяч',play);
   const active=layout24(room9().placed,pet.equipped),bed=beds29.some(id=>active[id]);
   button(8,'Сон',()=>bed?sleep9():open11('furniture',1),bed?'Уложить спать':'Выбрать кроватку');
  }
  function effect(i){
   const fx=document.createElement('div');fx.className='fx40 item'+i;
   fx.innerHTML='<img src="'+src(i)+'" alt="">'+Array.from({length:7},(_,k)=>'<i style="--k:'+k+'"></i>').join('');
   model.append(fx);setTimeout(()=>fx.remove(),850);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    model.animate([{scale:'1'},{scale:i===6?'1.05':'1.04 .94',offset:.45},{scale:'1'}],{duration:380});
  }
  function apply(i){
   if(mode==='eat'&&!full()&&i<3){
    state.bites++;effect(i);
    if(state.bites>=3){
     pet.meal8=today;pet.fed++;save();
     main('Спасибо, я сыт! Нажми «Сыт ✓», чтобы открыть квест.');return
    }
    save();hint.textContent=(i===favorite?'Моё любимое! ':'Ням! ')+state.bites+' из 3 · Выбери ещё';
   }else if(mode==='bath'&&i===3+step){
    step++;
    if(step===3){state.clean=true;save();main('Чисто и тепло! Спасибо!')}
    else bathTool();
    effect(i);
   }else if(mode==='love'||mode==='main'){
    if(mode==='main')stage('love','');
    if(++step===3){state.love=true;save();main('Мур-р-р! Как приятно!')}
    else hint.textContent='Ещё немного! '+step+' из 3';
    effect(6)
   }
  }
  model.onclick=()=>{if(selected!==null||mode==='love'||mode==='main')apply(selected)};
  model.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();model.click()}};
  let start;
  model.onpointerdown=e=>{start=e.clientX;model.setPointerCapture(e.pointerId)};
  model.onpointermove=e=>{
   if(e.buttons&&mode==='love'&&Math.abs(start-e.clientX)>35&&step<2){start=e.clientX;apply(6)}
  };
  function tool(i){
   let dragged=false;
   const b=button(i,names[i],event=>{
    if(dragged&&event.detail)return;
    selected=i;
    list.querySelectorAll('button').forEach(x=>x.classList.toggle('chosen40',x===b));
    hint.textContent=names[i]+' · Теперь коснись дракончика';
    model.setAttribute('aria-label','Применить · '+names[i])
   });
   b.onpointerdown=e=>{
    if(!e.isPrimary)return;dragged=false;
    b.setPointerCapture(e.pointerId);
    const ghost=new Image();ghost.src=src(i);ghost.className='ghost40';
    b.onpointermove=a=>{
     if(!ghost.isConnected&&Math.hypot(a.clientX-e.clientX,a.clientY-e.clientY)<8)return;
     v.append(ghost);ghost.style.left=a.clientX+'px';ghost.style.top=a.clientY+'px'
    };
    b.onlostpointercapture=()=>{ghost.remove();b.onpointermove=null};
    b.onpointerup=a=>{
     const r=model.getBoundingClientRect();
     if(ghost.isConnected&&a.clientX>=r.left&&a.clientX<=r.right&&a.clientY>=r.top&&a.clientY<=r.bottom){
      b.click();apply(i);
      dragged=true;
     }
    }
   }
  }
  function food(){
   stage('eat','Перетащи еду ко мне или нажми на неё · '+state.bites+' из 3');
   [0,1,2].forEach(tool)
  }
  function bath(){
   stage('bath','');model.innerHTML=dragon8(pet.type,false,{skin:room9().skin12});bathTool()
  }
  function bathTool(){
   while(list.children.length>1)list.lastChild.remove();
   selected=3+step;tool(selected);
   model.setAttribute('aria-label',names[selected]);
   model.classList.toggle('foam40',step===1);
   hint.textContent=['Намыль меня губкой','Смой пену душем','Вытри меня полотенцем'][step]+' · Коснись меня';
  }
  function play(){
   model.querySelectorAll('.fx40').forEach(x=>x.remove());
   stage('play','Лови мяч! Коснись его три раза');
   ball=document.createElement('button');ball.className='ball40';ball.setAttribute('aria-label','Поймать мяч');
   v.append(ball);
   ball.onclick=()=>{
    if(++step===3){state.play=true;save();main('Три ловких броска!');effect(6);return}
    hint.textContent='Поймано '+step+' из 3';
    ball.style.left=step===1?'78%':'46%';ball.style.top=step===1?'57%':'46%';
   }
  }
  main()
 }
})();
