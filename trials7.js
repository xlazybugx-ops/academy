window.Trials7=(()=>{
 const names=['Память дракона','Цепочка кристаллов','Лабиринт','Найди лишнее','Башня чисел','Рунное слово','Магические пары','Светлячки'];
 const covers=['memory','gem','maze','find','numbers','rune','pairs','glow'];
 const hints=['Открой две одинаковые картинки. Найди все четыре пары.','Выбери число, которое продолжает ряд.','Веди дракона к флажку. Нажимай соседние клетки без камней.','Найди картинку, которая отличается от остальных.','Реши пример и выбери ответ.','Собери слово по подсказке. Нажимай буквы по порядку.','Соедини два связанных предмета. Найди три пары.','Запомни огоньки и повтори их порядок.'];
 const labels={dragon:'Дракон',gem:'Кристалл',apple:'Яблоко',moon:'Луна',star:'Звезда',rock:'Камень',flag:'Финиш',bee:'Пчела',honey:'Мёд',cow:'Корова',milk:'Молоко',tree:'Дерево',back:'Закрытая карта',empty:'Свободная клетка',red:'Красная звезда',blue:'Синий кристалл',green:'Зелёное дерево',yellow:'Жёлтая луна'};
 const colors=['red','blue','green','yellow'];
 let g=null,timer=0,serial=0;
 const shuffle=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),rand=n=>Math.floor(Math.random()*n);
 const img=(name,cls='')=>'<img class="'+cls+'" alt="" draggable="false" src="assets/games/'+name+'.svg">';
 function cancel(){clearTimeout(timer);timer=0}
 function start(i){
  if(!Number.isInteger(i)||i<0||i>=names.length)return;
  cancel();g={i,serial:++serial,done:false,msg:'',picked:[],matched:[],phase:'input',flash:-1};
  let a=2+rand(7),b=2+rand(7);
  if(i===0)g.cards=shuffle(['dragon','gem','apple','moon','dragon','gem','apple','moon']);
  if(i===1){g.q=[a,a+b,a+2*b].join(' · ')+' · ?';g.answer=a+3*b;g.options=shuffle([g.answer,g.answer+1,g.answer-1,g.answer+b])}
  if(i===2){g.pos=0;g.walls=[1,5,9,10]}
  if(i===3){g.answer=rand(12);g.options=Array.from({length:12},(_,j)=>j===g.answer?'moon':'star')}
  if(i===4){g.q=a+' × '+b+' = ?';g.answer=a*b;g.options=shuffle([a*b,a*b+a,a*b-a,a*b+1])}
  if(i===5){g.word=['ДРАКОН','ШКОЛА','КНИГА','ЗВЕЗДА'][rand(4)];g.cards=shuffle([...g.word]);g.q=({'ДРАКОН':'Крылатый сказочный герой','ШКОЛА':'Место, где учатся','КНИГА':'Её читают','ЗВЕЗДА':'Сияет ночью'}[g.word])}
  if(i===6){g.cards=shuffle(['bee','honey','cow','milk','tree','apple']);g.pairs=[['bee','honey'],['cow','milk'],['tree','apple']]}
  if(i===7){g.seq=Array.from({length:4},()=>rand(4));g.phase='ready'}
  mount()
 }
 function root(){const r=document.getElementById('trial13');return r&&g&&Number(r.dataset.serial)===g.serial?r:null}
 function mount(){
  if(room62!=='games'){go62('games');return}
  const panel=document.querySelector('#view .panel7');
  if(panel){panel.innerHTML=draw();panel.scrollTop=0;paint()}
  else render()
 }
 function count(){return g.i===2?16:g.i===7?4:(g.cards||g.options).length}
 function face(j){
  const i=g.i;
  if(i===0)return g.matched.includes(j)||g.picked.includes(j)?g.cards[j]:'back';
  if(i===6)return g.cards[j];
  if(i===2)return j===g.pos?'dragon':g.walls.includes(j)?'rock':j===15?'flag':'empty';
  if(i===5)return g.cards[j];
  if(i===7)return colors[j];
  return g.options[j]
 }
 function faceHtml(v){
  if(v==='dragon')return '<img class="dragon-token13" alt="" draggable="false" src="assets/sprites/'+(types6[db.pet6.type]||'forest')+'.webp">'+(g&&g.i===0?'<small>Дракон</small>':'');
  if(v==='back')return '<img class="back13" alt="" draggable="false" src="assets/games/card-back.webp">';
  if(v==='empty')return '<span class="path13" aria-hidden="true">·</span>';
  if(labels[v])return img(v)+(g&&[0,6].includes(g.i)?'<small>'+labels[v]+'</small>':'');
  return '<span class="number13">'+v+'</span>'
 }
 function cell(j){const v=face(j);return '<button type="button" class="cell13" data-cell="'+j+'" data-face="'+v+'" aria-label="'+(labels[v]||v)+'" onclick="Trials7.choose('+j+')"><span class="face13">'+faceHtml(v)+'</span><span class="check13" aria-hidden="true">✓</span></button>'}
 function draw(){
  if(!g)return '<section class="trialHall7 hall13"><h2>Выбери испытание</h2><p>За каждую победу — 5 кристаллов.</p><div class="trialGrid7">'+names.map((n,i)=>'<button type="button" onclick="Trials7.start('+i+')">'+img(covers[i])+'<span>'+n+'</span></button>').join('')+'</div></section>';
  Promise.resolve().then(paint);
  const slots=g.i===5?g.word.length:g.i===7?4:0;
  return '<section id="trial13" class="trialHall7 game13 game-'+g.i+'" data-serial="'+g.serial+'"><header class="gamehead13"><h2>'+names[g.i]+'</h2><span class="prize13" role="img" aria-label="Награда за победу — 5 кристаллов">'+img('gem')+'5 за победу</span></header><p class="hint13">'+hints[g.i]+'</p><div class="play13"><div class="challenge13"><p class="question13">'+(g.q||'')+'</p>'+(slots?'<div class="slots13" aria-label="'+(g.i===5?'Собранное слово':'Прогресс последовательности')+'">'+Array.from({length:slots},(_,j)=>'<span data-slot="'+j+'">·</span>').join('')+'</div>':'')+'<div class="progress13" role="status" aria-live="polite"></div></div><div class="trialCells7 board13" style="--cols:'+([0,2,3].includes(g.i)?4:g.i===6?3:g.i===5?3:2)+'">'+Array.from({length:count()},(_,j)=>cell(j)).join('')+'</div></div><footer class="foot13"><p class="message13" role="status" aria-live="polite"></p><div class="buttons13"><button class="aux13" onclick="Trials7.exit()">К играм</button>'+(g.i===5?'<button class="undo13" onclick="Trials7.undo()">Убрать букву</button>':'')+(g.i===7?'<button class="watch13" onclick="Trials7.watch()">Показать порядок</button>':'')+'<button class="again13" hidden onclick="Trials7.start('+g.i+')">Играть ещё</button></div></footer></section>'
 }
 function progress(){
  if(g.done)return 'Испытание пройдено';
  if(g.i===0||g.i===6)return 'Пары: '+g.matched.length/2+' из '+g.cards.length/2;
  if(g.i===7)return g.phase==='ready'?'Нажми «Показать порядок»':g.phase==='watch'?'Смотри на огоньки':'Повтори: '+g.picked.length+' из 4';
  if(g.i===5)return 'Буквы: '+g.picked.length+' из '+g.word.length;
  if(g.i===2)return 'К флажку по соседним клеткам.';
  return 'Выбери один ответ'
 }
 function paint(){
  const r=root();if(!r)return;
  r.classList.toggle('won13',g.done);
  const grid=r.querySelector('.board13');grid.setAttribute('aria-busy',String(!!g.lock));
  r.querySelectorAll('[data-cell]').forEach((el,j)=>{
   const v=face(j);
   if(el.dataset.face!==String(v)){el.querySelector('.face13').innerHTML=faceHtml(v);el.dataset.face=v}
   const picked=g.picked.includes(j),matched=g.matched.includes(j);
   const canMove=g.i===2&&!g.walls.includes(j)&&Math.abs(j%4-g.pos%4)+Math.abs(Math.floor(j/4)-Math.floor(g.pos/4))===1;
   el.classList.toggle('selected13',picked);el.classList.toggle('matched13',matched);el.classList.toggle('backcell13',v==='back');el.classList.toggle('wall13',v==='rock');el.classList.toggle('step13',canMove&&!g.done);el.classList.toggle('lit13',g.i===7&&g.flash===j);el.classList.toggle('used13',g.i===5&&picked);
   const blocked=g.done||!!g.lock||matched||(g.i===5&&picked)||(g.i===7&&g.phase!=='input')||(g.i===2&&!canMove);
   el.setAttribute('aria-disabled',String(blocked));
   el.setAttribute('aria-label',(labels[v]||v)+(matched?' · пара найдена':g.i===2&&canMove?' · можно перейти':''));
  });
  r.querySelectorAll('[data-slot]').forEach((el,j)=>{
   const text=g.i===5?(g.picked[j]!=null?g.cards[g.picked[j]]:'·'):(j<g.picked.length?'✓':'·');
   if(el.textContent!==text)el.textContent=text;el.classList.toggle('filled13',g.picked[j]!=null)
  });
  const status=r.querySelector('.progress13'),msg=r.querySelector('.message13');
  if(status.textContent!==progress())status.textContent=progress();
  if(msg.textContent!==g.msg)msg.textContent=g.msg;
  r.querySelector('.again13').hidden=!g.done;
  const watchButton=r.querySelector('.watch13');if(watchButton){watchButton.hidden=g.done;watchButton.disabled=g.phase==='watch';watchButton.textContent=g.phase==='ready'?'Показать порядок':'Показать ещё раз'}
  const undoButton=r.querySelector('.undo13');if(undoButton){undoButton.hidden=g.done;undoButton.disabled=!g.picked.length}
  const wallet=document.querySelector('.wallet10 [aria-label="Кристаллы"]');if(wallet){const last=wallet.lastChild;if(last?.nodeType===3)last.nodeValue=String(room9().gems)}
 }
 function win(){if(!g||g.done)return;g.done=true;g.msg=awardTrial7();cancel();paint()}
 function later(fn,ms){const id=g.serial;cancel();timer=setTimeout(()=>{if(g&&g.serial===id){timer=0;fn()}},ms)}
 function choose(j){
  if(!Number.isInteger(j)||!g||j<0||j>=count()||g.done||g.lock)return;
  const i=g.i;g.msg='';
  if([1,3,4].includes(i)){if((i===3?j:g.options[j])===g.answer)win();else{g.msg='Попробуй другой вариант.';paint()}return}
  if(i===0||i===6){
   if(g.picked.includes(j)||g.matched.includes(j))return;
   g.picked.push(j);
   if(g.picked.length===2){const [a,b]=g.picked,ok=i===0?g.cards[a]===g.cards[b]:g.pairs.some(p=>p.includes(g.cards[a])&&p.includes(g.cards[b]));
    if(ok){g.matched.push(...g.picked);g.picked=[];g.msg='Пара найдена!';if(g.matched.length===g.cards.length){win();return}}
    else{g.lock=true;g.msg='Картинки не совпали. Попробуй ещё.';later(()=>{g.picked=[];g.lock=false;paint()},900)}
   }paint();return
  }
  if(i===2){const p=g.pos;if(g.walls.includes(j)||Math.abs(j%4-p%4)+Math.abs(Math.floor(j/4)-Math.floor(p/4))!==1)return;g.pos=j;if(j===15)win();else paint();return}
  if(i===5){if(g.picked.includes(j))return;const prefix=g.picked.map(k=>g.cards[k]).join('')+g.cards[j];if(!g.word.startsWith(prefix)){g.msg='Проверь подсказку. Попробуй другую букву.';paint();return}g.picked.push(j);if(prefix===g.word)win();else paint();return}
  if(i===7&&g.phase==='input'){if(j===g.seq[g.picked.length]){g.picked.push(j);if(g.picked.length===g.seq.length){win();return}}else{g.picked=[];g.msg='Начни сначала или посмотри порядок ещё раз.'}paint()}
 }
 function undo(){if(g?.i!==5||g.done||!g.picked.length)return;g.picked.pop();g.msg='';paint()}
 function watch(){
  if(g?.i!==7||g.done||g.phase==='watch')return;
  cancel();g.picked=[];g.phase='watch';g.msg='';let step=0;
  const next=()=>{
   if(document.hidden||room62!=='games'){g.phase='ready';g.flash=-1;paint();return}
   if(step===g.seq.length){g.phase='input';g.flash=-1;paint();return}
   g.flash=g.seq[step++];paint();later(()=>{g.flash=-1;paint();later(next,220)},650)
  };next()
 }
 function exit(){cancel();g=null;const panel=room62==='games'?document.querySelector('#view .panel7'):null;if(panel){panel.innerHTML=draw();panel.scrollTop=0}else render()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&g?.i===7&&g.phase==='watch'){cancel();g.phase='ready';g.flash=-1;g.msg='Нажми «Показать порядок», когда вернёшься.';paint()}});
 return {start,choose,draw,exit,undo,watch,active:()=>g!==null};
})();
