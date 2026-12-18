const baths46=[['Дубовая купель',0],['Морская ракушка',10],['Пруд с кувшинками',15],['Ледяной дворец',20],['Драконья корона',25]];
function tub46(i){
 const img='<img draggable="false" alt="" src="assets/bath/'+i+'.webp">';
 return '<div class="tub46" data-tub="'+i+'">'+img+dragon8(db.pet6.type,false,{skin:room9().skin12})+img+'</div>'
}
function openBath46(i){
 const m=room9();
 if(baths46[i]&&(!i||m.baths46?.[i])){m.tub46=i;save()}
 if(m.sleep)return open11('care');
 open11('care');document.querySelector('.careDock49 .shower46')?.click()
}
(()=>{
 const lines49={
  hungry:["Животик урчит. Угостишь?","Чую яблочки! Давай перекусим?","У меня в животе целый оркестр!","Что у нас сегодня вкусного?","Можно мне кусочек?","Проголодался! Заглянем в «Еду»?","Хочу подкрепить свой огонёк!","Ур-р-р… Это мой животик!","Пора перекусить. Чем угостишь?","Я уже облизываюсь!"],
  full:["Спасибо, я уже сыт!","Даже ягодка не поместится!","Ох, животик полный. Поиграем?","Я наелся. Погладишь меня?","Прибережём на завтра, ладно?","Спасибо! Мой животик доволен.","Фух, ещё кусочек — и я шарик!","Я сыт по самые ушки!","Сейчас не хочу, спасибо!","Вкусно пахнет, но я уже сыт.","Я наелся. Может, лучше в мяч?","Оставим на потом. Я сыт!"],
  fed:["Спасибо! Как же вкусно!","Наелся. Слышишь, как я мурчу?","М-м-м! Вот теперь я сыт!","Спасибо за угощение!","Ух, сколько сил! Я наелся.","Мой огонёк снова яркий!","Вот это обед! Спасибо!","Сыт и счастлив. А ты?","Животик больше не урчит!","Последний кусочек был чудесный!"],
  bite:["Хрум!","Ням-ням!","М-м-м!","Как вкусно!","Ух ты!","Вот это вкус!","Ам!","Прямо в ротик!","Ещё кусочек?","Угощай ещё!"],
  fav:["Моё любимое!","Вот это сюрприз!","Ой, обожаю!","Лучшее лакомство!","Как раз об этом и мечтал!","Вкуснее не бывает!","Ура, моя вкусняшка!","Люблю такое!","Аж хвост завилял!","От восторга искры летят!"],
  wash:["Давай купаться!","Хочу устроить пенную бурю!","Пора помыть чешуйки!","Искупаемся? Я люблю пену!","Кажется, хвост запылился!","Хочу под тёплый душ!","Сделаем мне шапку из пены?","Пора смыть пыль с лапок!","Где моя губка? Пора мыться!","Буль-буль! Пойдём в ванну?"],
  clean:["Чисто и тепло! Спасибо!","Чешуйки блестят!","Фух, сухой до кончика хвоста!","Я пахну мылом и счастьем!","Какая мягкая у нас с тобой губка!","Ни одной пылинки!","Теперь я сверкаю!","Ух, как свежо!","Даже лапки сияют!","Спасибо! Обожаю тёплое полотенце."],
  idle:["Погладь меня или поиграем!","Сыграем в мяч?","Почешешь за ушком?","А я уже соскучился!","Чем займёмся вместе?","Хочешь услышать, как я мурчу?","Мне с тобой хорошо!","Хвостик просит поиграть!","Погладишь меня по спинке?","Я готов ловить мяч!"],
  love:["Мур-р-р! Как приятно!","Ой, щекотно!","Вот тут, за ушком!","От ласки я прямо таю!","Как тепло у тебя под ладошкой!","Слышишь? Это я мурчу.","Обнимаю тебя хвостиком!","Кажется, я замурчал как котёнок!","У меня мурашки по чешуйкам!","Спасибо, мне так уютно!"],
  win:["Три попадания! Дай пять!","Все три! Ура!","Три попадания! Мы справились!","Есть третье! Мы команда!","Третий мяч в цели!","Три попадания! Ещё партию?","Три! У меня аж искры из носа!","Ура, поймали все три!","Три попадания! Вот это игра!","Три! Хлопнем лапками!"],
  miss:["Почти!","Ещё чуть-чуть!","Мячик шустрый!","Попробуем ещё!","Ух, пролетел!","Чуть мимо!","Лови момент!","Мяч ускакал!","Не спеши!","Я за тебя болею!"],
  hit:["Попадание!","Есть!","Точно в цель!","Ура, поймали!","Отличный бросок!","Вот так!","Прямо в точку!","Ловко!","Получилось!","Здорово!"],
  bed:["Мне нужна кроватка.","Негде свернуться клубочком.","Где моя кроватка?","Хочу спать в кроватке.","Поставим мне кроватку?","Зеваю… А кроватки пока нет.","Хвостику нужна кроватка.","Мечтаю о мягкой кроватке.","Давай найдём кроватку!","Спать бы… Нужна кроватка!"]
 };
 const decks49={};
 function line(key){
  const deck=decks49[key]??={left:[]};
  if(!deck.left.length){
   deck.left=[...lines49[key]];
   for(let i=deck.left.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck.left[i],deck.left[j]]=[deck.left[j],deck.left[i]]
   }
   if(deck.left.at(-1)===deck.last)deck.left.reverse()
  }
  return deck.last=deck.left.pop()
 }
 const prior=daily8;
 let dispose=()=>{};
 daily8=function(){
  dispose();dispose=()=>{};
  if(focus11!=='care'||db.pet6.type==null||!age63()||room9().sleep)return prior();
  focus11='home';
  try{prior()}finally{focus11='care'}
  const v=document.getElementById('view'),pet=db.pet6,model=v.querySelector('.model8'),list=v.querySelector('.list8');
  v.dataset.page='care';
  const home=v.querySelector('.hud7 button');
  home.hidden=false;
  home.nextElementSibling.after(home);
  const dressed=model.innerHTML,src=i=>'assets/care/'+i+'.webp';
  const state=pet.care40?.day===today?pet.care40:(pet.care40={day:today,bites:0});
  const full=()=>pet.meal8===today;
  const favorite=(Number(today.slice(-2))+pet.type)%3;
  const names=['Яблоко','Ягоды','Булочка','Губка','Душ','Полотенце','Ласка','Мяч','Сон'];
  const hint=document.createElement('div');
  hint.className='hint40';hint.role='status';v.append(hint);
  const space=model.closest('.space9');
  space.replaceChildren(model);space.removeAttribute('data-bed');
  let mode,step,selected,ignoreRelease=false,cleanup=()=>{};
  dispose=()=>cleanup();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function button(i,label,action,aria=label){
   const b=document.createElement('button');
   b.setAttribute('aria-label',aria);
   if(i!=null)b.innerHTML='<img draggable="false" alt="" src="'+src(i)+'">';
   b.append(label);b.onclick=action;(list.querySelector('.dock27')||list).append(b);return b
  }
  function stage(next,msg){
   cleanup();cleanup=()=>{};
   model.innerHTML=dressed;
   space.dataset.activity=next;
   space.classList.toggle('spa46',next==='bath');
   v.querySelectorAll('.ghost40,.arena46').forEach(e=>e.remove());
   hint.replaceChildren();
   mode=next;step=0;selected=null;
   list.replaceChildren();list.className=next==='main'?'list8':'list8 tools40';
   if(next==='main')list.innerHTML='<div class="dock27 careDock49"></div>';hint.textContent=msg;
   model.setAttribute('aria-label','Погладить дракончика');
   if(next!=='main')button(null,'‹ Назад',()=>main());
  }
  function main(msg){
   stage('main',msg||(line(!full()?'hungry':!state.clean?'wash':'idle')));
   button(0,full()?'Сыт':'Еда',()=>full()?hint.textContent=line('full'):food(),full()?'Сыт':'Покормить');
   button(4,'Душ',bath,'Душ').className='shower46';
   button(6,'Ласка',()=>stage('love','Проведи пальцем по мне или коснись трижды'));
   button(7,'Мяч',play,'Мяч');
   const active=layout24(room9().placed,pet.equipped),bed=beds29.some(id=>active[id]);
   const sleep=button(8,'Уложить спать',()=>{
    if(bed)return sleep9();
    hint.textContent=line('bed');
    sleep.lastChild.textContent='Выбрать кроватку ›';
    sleep.setAttribute('aria-label','Выбрать кроватку');
    sleep.onclick=()=>open11('furniture',1)
   });
   sleep.className='next27 sleep49';list.prepend(sleep);
   const icons=list.querySelectorAll('.careDock49 button');
   [full(),state.clean,state.love,state.play].forEach((done,i)=>{
    if(done){icons[i].classList.add('done49');icons[i].setAttribute('aria-description','Готово')}
   })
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
     main(line('fed'));return
    }
    save();hint.textContent=line(i===favorite?'fav':'bite')+' '+state.bites+' из 3 · Выбери ещё';
   }else if(mode==='love'||mode==='main'){
    if(mode==='main')stage('love','');
    if(++step===3){state.love=true;save();main(line('love'))}
    else hint.textContent='Ещё немного! '+step+' из 3';
    effect(6)
   }
  }
  model.onclick=e=>{if(mode==='bath'||(ignoreRelease&&e.detail))return;if(selected!==null||mode==='love'||mode==='main')apply(selected)};
  model.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();model.click()}};
  let start;
  model.onpointerdown=e=>{ignoreRelease=mode==='bath';if(ignoreRelease)return;start=e.clientX;model.setPointerCapture(e.pointerId)};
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
    b.onpointercancel=()=>ghost.remove();
    b.onpointerup=a=>{
     const r=model.getBoundingClientRect();
     if(ghost.isConnected&&a.clientX>=r.left&&a.clientX<=r.right&&a.clientY>=r.top&&a.clientY<=r.bottom){
      ghost.remove();b.click();apply(i);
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
   stage('bath','');
   const m=room9(),owned=baths46.map((_,i)=>i).filter(i=>!i||m.baths46?.[i]);
   let tub=owned.includes(m.tub46)?m.tub46:0;
   let time=0,last=0,pointer=null,anchor,foam,toolImage,drops;
   const duration=[2400,2200,2000];
   const progress=document.createElement('progress');progress.max=1;progress.setAttribute('aria-label','Готовность');
   const title=document.createElement('span');hint.append(title,progress);
   const use=button(3,'Губка',()=>model.focus({preventScroll:true}));
   use.style.touchAction='none';use.style.userSelect='none';
   const change=button(null,'',()=>{
    tub=owned[(owned.indexOf(tub)+1)%owned.length];m.tub46=tub;save();
    model.querySelector('.tub46').outerHTML=tub46(tub);
    change.textContent='↻ '+baths46[tub][0]
   });
   change.textContent='↻ '+baths46[tub][0];change.hidden=owned.length<2;
   change.setAttribute('aria-label','Сменить ванну');
   if(owned.length<5)button(null,'Ванны',()=>{
    stop();open11('furniture');shelf32.shop=true;pickShelf32('bath');render()
   },'Магазин ванн');
   model.innerHTML=tub46(tub)+'<div class="suds46"></div><div class="rain46"></div>';
   foam=model.querySelector('.suds46');drops=model.querySelector('.rain46');
   for(let j=0;j<28;j++){
    const dot=document.createElement('i');
    dot.style.cssText='left:'+(23+(j*17)%45)+'%;top:'+(51+(j*j*3+j*5)%17)+'%;width:'+(8+j%6)+'%';
    foam.append(dot)
   }
   function show(){
    const t=time/duration[step];progress.value=t;
    const total=Math.round(28*(step===0?t:step===1?1-t:0));
    [...foam.children].forEach((el,j)=>el.hidden=j>=total);
    drops.style.opacity=step===2?1-t:0;
    if(toolImage&&anchor){
     toolImage.style.left=anchor.x*100+'%';
     toolImage.style.top=anchor.y*100+'%'
    }
   }
   function guide(){
    const name=names[3+step];
    use.innerHTML='<img alt="" src="'+src(3+step)+'">'+name;
    use.setAttribute('aria-label',name);
    model.setAttribute('aria-label',name+' · води пальцем или стрелками');
    title.textContent=(step+1)+'/3 · '+['Намыль меня губкой','Смой пену душем','Вытри меня полотенцем'][step]+'. Води пальцем по мне!';
    show()
   }
   function hideTool(){
    toolImage?.remove();toolImage=null;anchor=null;last=0;
    model.classList.remove('rinsing46')
   }
   function stop(){
    pointer=null;hideTool()
   }
   function point(e){
    const r=model.getBoundingClientRect();
    return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}
   }
   function drawAt(p){
    if(!toolImage){
     toolImage=document.createElement('div');toolImage.className='brush46';
     toolImage.innerHTML='<img alt="" src="'+src(3+step)+'">';
     if(step===1){model.classList.add('rinsing46');toolImage.append(document.createElement('i'))}
     model.append(toolImage)
    }
    anchor=p;show()
   }
   function stroke(p,stamp){
    if(!model.isConnected||document.hidden||mode!=='bath'){stop();return}
    if(p.x<.08||p.x>.94||p.y<.14||p.y>.79){hideTool();return}
    // Credit only intervals between successive strokes. A pause cannot be banked.
    if(anchor){
     const dt=stamp-last,distance=Math.hypot(p.x-anchor.x,p.y-anchor.y);
     if(distance<.002)return;
     if(dt>0&&dt<=100)time+=Math.min(dt,distance*4500)
    }
    last=stamp;drawAt(p);
    if(time>=duration[step]){
     stop();time=0;
     if(++step===3){state.clean=true;save();main(line('clean'))}
     else guide()
    }
   }
   function down(e){
    if(!e.isPrimary||e.button!==0||pointer!==null)return;
    stop();pointer=e.pointerId;ignoreRelease=true;
    e.currentTarget.setPointerCapture(pointer);
    stroke(point(e),e.timeStamp)
   }
   function move(e){if(pointer===e.pointerId)stroke(point(e),e.timeStamp)}
   function end(e){if(pointer===e.pointerId)stop()}
   function key(e){
    const delta={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];
    if(!delta||pointer!==null)return;
    e.preventDefault();
    const p=anchor||{x:.47,y:.5};
    stroke({x:Math.max(.18,Math.min(.82,p.x+delta[0])),y:Math.max(.23,Math.min(.71,p.y+delta[1]))},e.timeStamp)
   }
   const events={pointerdown:down,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end,keydown:key};
   const controller=new AbortController(),opts={signal:controller.signal};
   for(const node of [model,use]){
    for(const [k,f] of Object.entries(events))node.addEventListener(k,f,opts);
    node.addEventListener('blur',()=>{if(pointer===null)hideTool()},opts)
   }
   window.addEventListener('blur',stop,opts);
   document.addEventListener('visibilitychange',stop,opts);
   cleanup=()=>{controller.abort();stop()};
   guide()
  }
  function play(){
   stage('play','');
   const arena=document.createElement('div');arena.className='arena46';
   arena.innerHTML='<div class="hoop46"></div><div class="lane46"></div><button class="shot46" aria-label="Бросить мяч"></button>';
   space.append(arena);
   const ball=arena.querySelector('button'),lane=arena.querySelector('.lane46');
   const shoot=button(null,'Бросить',throwBall);
   let pos=-1,dir=1,frame,prev=performance.now(),flight=0,count=0,tries=0,hit=false;
   const say=msg=>hint.textContent=msg+' · '+count+'/3';
   say(reduced?'Стрелками поставь мяч в зелёную зону и брось':'Когда мяч в зелёной зоне, нажми «Бросить»');
   model.setAttribute('aria-label','Дракон болеет за тебя');
   function draw(){
    const x=50+pos*38;
    ball.style.left=x+'%';lane.classList.toggle('ready46',Math.abs(pos)<=.29);
    ball.style.top='80%';
   }
   function throwBall(){
    if(flight||mode!=='play')return;
    tries++;flight=performance.now();hit=Math.abs(pos)<=.29;
    shoot.disabled=true;ball.disabled=true;
   }
   ball.onclick=throwBall;
   if(reduced){
    for(const delta of [-1,1])button(null,delta<0?'←':'→',()=>{if(!flight){pos=Math.max(-1,Math.min(1,pos+delta*.25));draw()}},delta<0?'Влево':'Вправо');
    pos=-.75
   }
   function tick(now){
    if(mode!=='play'||!arena.isConnected)return;
    const dt=Math.min(40,now-prev);prev=now;
    if(flight){
     const t=Math.min(1,(now-flight)/(reduced?150:680));
     if(!reduced){
      ball.style.top=(80-57*t-29*Math.sin(Math.PI*t))+'%';
      const landing=hit?50:50+Math.sign(pos)*Math.max(23,Math.abs(pos)*38);
      ball.style.left=((50+pos*38)*(1-t)+landing*t)+'%'
     }
     if(t>=1){
      flight=0;ball.disabled=shoot.disabled=false;
      if(hit){
       count++;effect(6);
       if(count===3){state.play=true;save();main(line('win')+' Бросков: '+tries);return}
       say(line('hit')+' Ещё раз')
      }else say(line('miss')+' Целься в зелёную зону');
      dir=tries%2?-1:1;pos=-dir*(reduced?.75:1);draw()
     }
    }else if(!reduced&&!document.hidden){
     pos+=dir*dt/(1250-count*175);
     if(Math.abs(pos)>=1){pos=Math.sign(pos);dir*=-1}
     draw()
    }
    frame=requestAnimationFrame(tick)
   }
   cleanup=()=>{cancelAnimationFrame(frame);arena.remove()};
   draw();frame=requestAnimationFrame(tick)
  }
  main()
 }
})();
