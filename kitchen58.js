// Numbers are persistent pantry IDs. 0–5 groceries, 6–11 recipes, 12 free bread.
function kitchen58(pet,state){
 const names=['Яблоко','Ягоды','Хлопья','Молоко','Мёд','Тыква','Огненный суп','Лесной тарт','Снежное мороженое','Солнечные оладьи','Звёздный пирог','Грозовой пудинг','Булочка'];
 const recipes=[[5,3],[0,2],[1,3],[2,4],[1,2],[3,4]];
 const fav=[5,1,0,2,3,4][pet.type],special=[6,8,7,10,11,9][pet.type];
 const src=i=>i===12?'assets/care/2.webp':'assets/kitchen/'+i+'.webp';
 const liked=i=>i===fav||i===special;
 const value=i=>[20,22,18,24,16,30,70,70,70,70,70,70,28][i]+(liked(i)?(i>=6?15:8):0);
 const period=()=>{const h=new Date().getHours();return h<6?0:h<12?1:h<18?2:3};
 const label=()=>['Ночь','Завтрак','Обед','Ужин'][period()];
 const next=()=>['в 6:00','в 12:00','в 18:00','завтра в 6:00'][period()];
 const data=pet.kitchen58??={stock:[1,1,1,1,1,1,0,0,0,0,0,0,1],day:today,slot:period(),
  level:pet.meal8===today?100:25+20*Math.min(state.bites||0,2),played:!!state.play};
 function sync(){
  const slot=period();
  if(data.day!==today||slot>data.slot){
   const morning=data.day!==today;
   // Overnight the last meal lasts until breakfast. Missed meals never stack penalties.
   if(slot!==0||data.slot!==3||!morning||data.day!==shift(today,-1))data.level=Math.max(25,data.level-60);
   if(morning)data.played=false;
   data.slot=slot;data.day=today;
   for(const i of [0,1,12])data.stock[i]=Math.max(1,data.stock[i]);
  }
  if(state.play&&!data.played){data.level=Math.max(15,data.level-10);data.played=true}
  return data.level
 }
 sync();save();
 const full=()=>sync()>=85;
 const image=i=>'<img draggable="false" alt="" src="'+src(i)+'">';
 const title=i=>(liked(i)?'♥ ':'')+names[i];
 function eat(i){
  if(!currentDay26()||full()||!data.stock[i])return false;
  data.stock[i]--;data.level=Math.min(100,data.level+value(i));state.bites=(state.bites||0)+1;
  if(full()&&pet.meal8!==today){pet.meal8=today;pet.fed=(pet.fed||0)+1}
  save();return true
 }
 function meter(){
  const n=sync();
  return '<div class="meter58"><strong>'+label()+' · Сытость '+n+'%</strong><meter min="0" max="100" low="40" high="85" optimum="100" value="'+n+'" aria-label="Сытость"></meter><span>'+(full()?'Снова '+next():'Ещё '+(85-n)+'%')+'</span></div>'
 }
 const root=document.createElement('div');
 root.className='kitchen58';
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
 let stop=()=>{},recipe=special;
 function clear(){if(root.parentElement)for(const e of root.parentElement.querySelectorAll('[data-hidden58]')){e.inert=false;delete e.dataset.hidden58}stop();stop=()=>{};root.remove()}
 function screen(v,heading,back,body){
  clear();
  root.dataset.scene=heading==='Лавка'?'shop':body.includes('bowl58')?'mix':body.includes('timing58')?'finish':heading==='Готово!'?'ready':'book';
  root.setAttribute('aria-label',heading);
  root.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();back()}};
  root.innerHTML='<div class="top58"><button>‹ Назад</button><strong>'+heading+'</strong><span><img src="coin37.svg" alt="Монеты">'+(admin62?'∞':balance())+'</span></div>'+body;
  for(const e of v.children)if(!e.inert){e.inert=true;e.dataset.hidden58=''} v.append(root);root.querySelector('button').onclick=back;
  root.querySelector('button').focus({preventScroll:true})
 }
 function shop(v,back,msg='♥ Любимое даёт больше сытости'){
  sync();
  screen(v,'Лавка',back,'<div class="shop58">'+[fav,...[0,1,2,3,4,5].filter(i=>i!==fav)].map(i=>
   '<button data-buy="'+i+'">'+image(i)+'<b>'+title(i)+'</b><small>'+('+'+value(i)+'%')+' · Есть '+data.stock[i]+'</small><span>2 шт. за 1 <img src="coin37.svg" alt="монету"></span></button>').join('')+'</div><p role="status">'+msg+'</p>');
  root.querySelector('p').setAttribute('role','status');
  for(const b of root.querySelectorAll('[data-buy]'))b.onclick=()=>{
   if(!currentDay26())return;
   const i=+b.dataset.buy;
   if(!spend6('food',1)){root.querySelector('p').textContent='Нужна монетка. За дела дают монеты!';return}
   data.stock[i]+=2;save();shop(v,back,names[i]+' × 2 уже в запасах!');root.querySelector('[data-buy="'+i+'"]').focus({preventScroll:true})
  }
 }
 function cook(v,back,serve){
  const pair=recipes[recipe-6],ready=()=>pair.every(i=>data.stock[i]>0);
  const titleBar=()=>'<div class="label58">'+title(recipe)+' · +'+value(recipe)+'%</div>';
  function book(){
   screen(v,'Кухня',back,titleBar()+'<div class="pages58"><button aria-label="Предыдущий рецепт">‹</button>'+image(recipe)+'<button aria-label="Следующий рецепт">›</button></div><div class="needs58">'+pair.map(i=>'<span>'+image(i)+names[i]+' '+(data.stock[i]?'✓':'× 0')+'</span>').join('')+'</div><button class="go58">'+(ready()?'Готовить':'В лавку')+'</button>');
   root.querySelectorAll('.pages58 button').forEach((b,j)=>b.onclick=()=>{recipe=6+(recipe-6+(j?1:5))%6;cook(v,back,serve)});
   root.querySelector('.go58').onclick=()=>ready()?mix():shop(v,book)
  }
  function mix(){
   screen(v,'Кухня',book,'<p role="status">1 / 3 · Добавь продукты в миску</p><div class="needs58">'+pair.map(i=>'<button aria-label="'+names[i]+'">'+image(i)+names[i]+'</button>').join('')+'</div><button class="bowl58" aria-label="Размешать"><img draggable="false" alt="" src="assets/kitchen/bowl.webp"><i></i></button><progress max="1" value="0" aria-label="Замешивание"></progress>');
   const bowl=root.querySelector('.bowl58'),status=root.querySelector('p'),bar=root.querySelector('progress');
   let added=0,last=null,turn=0,rotation=0;
   for(const btn of root.querySelectorAll('.needs58 button'))btn.onclick=()=>{
    btn.disabled=true;added++;bowl.append(btn.querySelector('img'));
    if(added===2){status.textContent='2 / 3 · Помешай по кругу три раза';bowl.classList.add('mixing58');bowl.focus({preventScroll:true})}
   };
   function stir(angle){
    if(added!==2)return;
    turn+=Math.abs(angle);rotation+=angle;bar.value=Math.min(1,turn/(6*Math.PI));
    bowl.style.setProperty('--spin',rotation+'rad');
    if(turn>=6*Math.PI){added=3;finish()}
   }
   const angle=e=>{const r=bowl.getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height*.4,e.clientX-r.x-r.width/2)};
   bowl.onpointerdown=e=>{if(added===2&&e.isPrimary){bowl.setPointerCapture(e.pointerId);last=angle(e)}};
   bowl.onpointermove=e=>{
    if(last===null||!bowl.hasPointerCapture(e.pointerId))return;
    const a=angle(e),diff=a-last;last=a;
    stir(Math.max(-.65,Math.min(.65,Math.atan2(Math.sin(diff),Math.cos(diff)))))
   };
   bowl.onlostpointercapture=bowl.onpointercancel=bowl.onpointerup=()=>last=null;
   bowl.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stir(e.key==='ArrowLeft'?-Math.PI/2:Math.PI/2)}};
   bowl.onclick=e=>{if(!e.detail)stir(Math.PI/2)}
  }
  function finish(){
   const action=['Сними с огня','Достань из печи','Останови заморозку','Переверни оладьи','Достань из печи','Остуди пудинг'][recipe-6];
   screen(v,'Кухня',book,'<p role="status">3 / 3 · '+action+' в зелёной зоне</p><div class="platter58">'+image(recipe)+'</div><div class="timing58"><i></i></div><button class="go58">'+action+'</button>');
   const marker=root.querySelector('.timing58 i'),start=performance.now();
   let pos=0,frame;
   function tick(t){
    if(!marker.isConnected)return;
    pos=Math.abs(((t-start)/1800)%2-1);
    marker.style.left=pos*100+'%';frame=requestAnimationFrame(tick)
   }
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){pos=.5;marker.style.left='50%'}
   else tick(start);
   stop=()=>cancelAnimationFrame(frame);
   const btn=root.querySelector('.go58');
   btn.onclick=()=>{
    if(pos<.31||pos>.69){root.querySelector('p').textContent='Лови зелёную полоску! Ещё разок.';return}
    if(!currentDay26())return;sync();if(!ready())return;
    btn.disabled=true;
    for(const i of pair)data.stock[i]--;
    data.stock[recipe]++;save();sound62.play('ready');
    screen(v,'Готово!',back,titleBar()+'<div class="platter58">'+image(recipe)+'</div><button class="go58">'+(full()?'В запасы':'Угостить дракона')+'</button>');
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)root.querySelector('.platter58 img')?.animate([{transform:'translateY(14px) rotate(-6deg)',opacity:.35},{transform:'translateY(-4px) rotate(2deg)',offset:.7},{transform:'none',opacity:1}],{duration:420});
    root.querySelector('.go58').onclick=()=>full()?back():serve(recipe)
   }
  }
  book()
 }
 return {names,src,liked,title,image,value,fav,special,data,full,eat,meter,shop,cook,clear,next,sync}
}
