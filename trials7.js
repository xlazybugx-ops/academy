window.Trials7=(()=>{
 const names=['Память дракона','Цепочка кристаллов','Хранитель ключа','Мастерская правил','Башня чисел','Рунное слово','Рунные весы','Светлячки'];
 const covers=['memory','gem','key14','star','numbers','rune','weights14','glow'];
 const hints=['Открой две одинаковые картинки. Найди все четыре пары.','Выбери число, которое продолжает ряд.','Найди ключ, собери руны и доберись до двери.','Проверь правило и выбери одну карту, которая его нарушает.','Реши пример и выбери ответ.','Собери слово по подсказке. Нажимай буквы по порядку.','Вычисли вес фигур по подсказкам. Реши три задачи.','Запомни огоньки и повтори их порядок.'];
 const labels={dragon:'Дракон',gem:'Кристалл',apple:'Яблоко',moon:'Луна',star:'Звезда',rock:'Камень',flag:'Финиш',bee:'Пчела',honey:'Мёд',cow:'Корова',milk:'Молоко',tree:'Дерево',back:'Закрытая карта',empty:'Свободная клетка',red:'Красная звезда',blue:'Синий кристалл',green:'Зелёное дерево',yellow:'Жёлтая луна',key14:'Ключ',door14:'Запертая дверь',relic14:'Руна'};
 const colors=['butterfly','gem','tree','moon'];
 Object.assign(labels,{butterfly:'Бабочка',glow:'Светлячок'});
 const levels43=[
  ['4 пары','6 пар','8 пар'],['Один шаг','Два шага по очереди','Растущий шаг'],
  ['Ключ без лимита ходов','Ключ и руна','Две руны','Три руны · 1 запасной ход','Четыре руны · точно по плану'],
  ['Сложение','Разница','Два условия','Сумма и разница','Удвоение и разница'],
  ['Умножение','Два действия','Скобки и деление'],['Простое слово','Одна лишняя буква','Две лишние буквы'],
  ['Две подсказки','Сумма весов','Три подсказки','Найди разницу','Три пары фигур'],
  ['4 огонька','6 огоньков','5 в обратном порядке']
 ];
 const words43=[
  [['ДРАКОН','Крылатый сказочный герой'],['ШКОЛА','Место, где учатся'],['КНИГА','Её читают'],['ЗВЕЗДА','Сияет ночью']],
  [['КОМПАС','Показывает север'],['ФОНАРЬ','Освещает дорогу ночью'],['РАДУГА','Семь цветов после дождя'],['ПЛАНЕТА','Земля или Марс']],
  [['СОКРОВИЩЕ','Драгоценная находка пиратов'],['ТЕЛЕСКОП','В него смотрят на планеты'],['ЗАКЛИНАНИЕ','Волшебные слова мага'],['ЛАБИРИНТ','Запутанные дорожки с выходом']]
 ];
 function hint43(){
  const l=g.level;
  if(g.i===0)return 'Найди одинаковые картинки. Открывай по две карты.';
  if(g.i===1)return ['Продолжи ряд. Прибавляй одно число.','Два шага чередуются. Найди следующее число.','Каждый шаг растёт на одно и то же число.'][l-1];
  if(g.i===2)return 'Собери ключ'+(l>1?' и руны':'')+'. Дойди до флага.';
  if(g.i===3)return 'Какая карта нарушает правило?';
  if(g.i===5)return ['Собери слово по подсказке.','Собери слово. Одна буква лишняя.','Собери слово. Две буквы лишние.'][l-1];
  if(g.i===7&&l===3)return 'Повтори огоньки от последнего к первому.';
  return hints[g.i]
 }
 let g=null,timer=0,serial=0;
 const shuffle=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),rand=n=>Math.floor(Math.random()*n);
 const img=(name,cls='')=>'<img class="'+cls+'" alt="" draggable="false" src="assets/trials/'+name+'.webp">';
 function cancel(){clearTimeout(timer);timer=0}
 function start(i,level){
  if(!Number.isInteger(i)||i<0||i>=names.length)return;
  cancel();g={i,serial:++serial,done:false,msg:'',picked:[],matched:[],phase:'input',flash:-1};
  const requested=level??room9().trialLevels14?.[i]??(levels43[i].length===5?2:1);g.level=Number.isInteger(requested)&&levels43[i][requested-1]?requested:1;g.round=0;g.pending=false;
  let a=2+rand(7),b=2+rand(7);
  if(i===0){const deck=['dragon','gem','apple','moon','star','tree','glow','butterfly'].slice(0,2+2*g.level);g.cards=shuffle([...deck,...deck])}
  if(i===1){
   const l=g.level,c=1+rand(3),seq=[a];
   for(let j=0;j<(l===1?3:5);j++)seq.push(seq.at(-1)+b+(l===3?j*c:l===2?(j%2)*c:0));
   g.answer=seq.pop();g.q=seq.join(' · ')+' · ?';g.options=shuffle([g.answer,g.answer+1,g.answer-1,g.answer+(l===2?c+1:l===3?-Math.max(2,c):b)])
  }
  if(i===2){g.maze=Challenge14.maze(g.level);g.pos=0;g.hasKey=false;g.relics=0;g.moves=0;g.failed=false}
  if(i===3){g.rule=Challenge14.rule(g.level);g.options=g.rule.cards;g.q=g.rule.rule}
  if(i===4){
   const c=1+rand(8),l=g.level;
   g.q=[a+' × '+b,a+' × '+b+' + '+c,'('+(b*c+a)+' − '+a+') ÷ '+b][l-1]+' = ?';
   g.answer=[a*b,a*b+c,c][l-1];
   g.options=shuffle([g.answer,...shuffle([-2,-1,1,2,3,4].map(d=>g.answer+d).filter(x=>x>0)).slice(0,3)])
  }
  if(i===5){
   [g.word,g.q]=words43[g.level-1][rand(4)];
   const extra=shuffle([...'АИРОЛТНЕСМ'].filter(c=>!g.word.includes(c))).slice(0,g.level-1);
   g.cards=shuffle([...g.word,...extra])
  }
  if(i===6){g.balance=Challenge14.balance(g.level);g.options=g.balance.options}
  if(i===7){g.seq=Array.from({length:[4,6,5][g.level-1]},()=>rand(4));g.phase='ready'}
  mount()
 }
 function root(){const r=document.getElementById('trial13');return r&&g&&Number(r.dataset.serial)===g.serial?r:null}
 function mount(){
  if(room62!=='games'){go62('games');return}
  const panel=document.querySelector('#view .panel7');
  if(panel){panel.innerHTML=draw();panel.scrollTop=0;paint()}
  else render()
 }
 function count(){return g.i===2?g.maze.n*g.maze.n:g.i===7?4:(g.cards||g.options).length}
 function face(j){
  const i=g.i;
  if(i===0)return g.matched.includes(j)||g.picked.includes(j)?g.cards[j]:'back';
  if(i===6)return g.options[j];
  if(i===3)return 'rule14-'+j+'-'+g.round;
  if(i===2){const m=g.maze;return j===g.pos?'dragon':m.walls.includes(j)?'rock':j===m.key&&!g.hasKey?'key14':j===m.door&&!g.hasKey?'door14':m.relics.includes(j)&&!(g.relics&(1<<m.relics.indexOf(j)))?'relic14':j===m.goal?'flag':'empty'}
  if(i===5)return g.cards[j];
  if(i===7)return colors[j];
  return g.options[j]
 }
 function faceHtml(v){
  if(typeof v==='string'&&v.startsWith('rule14-')){const c=g.rule.cards[Number(v.split('-')[1])];return '<span class="rule14">'+['star','gem','moon'].filter(k=>c[k]>0).map(k=>'<span>'+img(k)+'<b>× '+c[k]+'</b></span>').join('')+'</span>'}
  if(v==='dragon')return '<img class="dragon-token13" alt="" draggable="false" src="assets/sprites/'+(types6[db.pet6.type]||'forest')+'.webp">'+(g&&g.i===0?'<small>Дракон</small>':'');
  if(v==='back')return '<img class="back13" alt="" draggable="false" src="assets/games/card-back.webp">';
  if(v==='empty')return '<span class="path13" aria-hidden="true">·</span>';
  if(labels[v])return img(v)+(g&&[0,6].includes(g.i)?'<small>'+labels[v]+'</small>':'');
  return '<span class="number13">'+v+'</span>'
 }
 function faceLabel(v,j){if(g?.i===3){const c=g.rule.cards[j];return 'Карта '+(j+1)+': звёзд '+c.star+', кристаллов '+c.gem+(c.moon?', лун '+c.moon:'')}return labels[v]||v}
 function cell(j){const v=face(j);return '<button type="button" class="cell13" data-cell="'+j+'" data-face="'+v+'" aria-label="'+faceLabel(v,j)+'" onclick="Trials7.choose('+j+')"><span class="face13">'+faceHtml(v)+'</span><span class="check13" aria-hidden="true">✓</span></button>'}
 function levelDialog(){
  return '<dialog id="level14" aria-labelledby="levelTitle14"><h3 id="levelTitle14">Сложность</h3><p>Выбор начнёт новый раунд.</p>'+levels43[g.i].map((name,i)=>'<button aria-label="Уровень '+(i+1)+'" aria-pressed="'+(i+1===g.level)+'" onclick="Trials7.level('+(i+1)+')">'+(i+1)+' · '+name+(i+1===g.level?' ✓':'')+'</button>').join('')+'<button onclick="this.parentNode.close()">Продолжить игру</button></dialog>'
 }
 function prize43(){
  if(admin62)return 'Тест';
  if(economy26().receipts[today+':gems:game']||remaining26('gems')<=0)return 'Тренировка';
  return 'до '+Math.min(5,remaining26('gems'))+' в день'
 }
 function draw(){
  if(!g)return '<section class="trialHall7 hall13"><h2>Выбери испытание</h2><p>'+(admin62?'Тест · награды не сохраняются':prize43()==='Тренировка'?'Сегодня играем для тренировки.':'После полезного дела первая победа дня даёт до 5 кристаллов.')+'</p><div class="trialGrid7">'+names.map((n,i)=>'<button type="button" onclick="Trials7.start('+i+')">'+img(covers[i])+'<span>'+n+'</span>'+'<small>'+levels43[i].length+(levels43[i].length===5?' уровней':' уровня')+'</small>'+'</button>').join('')+'</div></section>';
  Promise.resolve().then(paint);
  const slots=g.i===5?g.word.length:g.i===7?g.seq.length:0;
  return '<section id="trial13" class="trialHall7 game13 game-'+g.i+'" data-serial="'+g.serial+'"><header class="gamehead13"><h2>'+names[g.i]+'</h2><span class="prize13" role="img" aria-label="'+prize43()+'">'+img('gem')+prize43()+'</span></header><p class="hint13">'+hint43()+'</p><div class="play13"><div class="challenge13"><p class="question13">'+(g.q||'')+'</p>'+(slots?'<div class="slots13" aria-label="'+(g.i===5?'Собранное слово':'Прогресс последовательности')+'">'+Array.from({length:slots},(_,j)=>'<span data-slot="'+j+'">·</span>').join('')+'</div>':'')+'<div class="progress13" role="status" aria-live="polite"></div></div><div class="trialCells7 board13" style="--cols:'+(g.i===2?g.maze.n:g.i===0?4:g.i===5?(g.cards.length>6?4:3):2)+'">'+(g.i===6?'<div class="balance14"></div>':'')+Array.from({length:count()},(_,j)=>cell(j)).join('')+'</div></div><footer class="foot13"><p class="message13" role="status" aria-live="polite"></p><div class="buttons13"><button class="aux13" onclick="Trials7.exit()">К играм</button>'+(g.i===5?'<button class="undo13" onclick="Trials7.undo()">Убрать букву</button>':'')+(g.i===7?'<button class="watch13" onclick="Trials7.watch()">Показать порядок</button>':'')+([3,6].includes(g.i)?'<button class="next14" hidden onclick="Trials7.next()">Дальше</button>':'')+('<button class="levelButton14" onclick="Trials7.levels()">Уровень '+g.level+'</button>')+(g.i===2?'<button onclick="Trials7.retry()">Заново</button>':'')+'<button class="again13" hidden onclick="Trials7.start('+g.i+')">Играть ещё</button></div></footer>'+levelDialog()+'</section>'
 }
 function progress(){
  if(g.done)return 'Испытание пройдено';
  if(g.i===0)return 'Пары: '+g.matched.length/2+' из '+g.cards.length/2;
  if(g.i===7)return g.phase==='ready'?g.seq.length+' огоньков':g.phase==='watch'?'Смотри на огоньки':(g.level===3?'Наоборот: ':'Повтори: ')+g.picked.length+' из '+g.seq.length;
  if(g.i===5)return 'Буквы: '+g.picked.length+' из '+g.word.length;
  if(g.i===2)return (g.hasKey?'Ключ ✓':'Нужен ключ')+(g.maze.relics.length?' · Руны '+g.maze.relics.filter((_,j)=>g.relics&(1<<j)).length+'/'+g.maze.relics.length:'')+(g.maze.budget?' · Ходов осталось '+(g.maze.budget-g.moves):'');
  if(g.i===3||g.i===6)return 'Задача '+(g.round+1)+' из 3';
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
   const canMove=g.i===2&&!g.maze.walls.includes(j)&&(j!==g.maze.door||g.hasKey)&&Challenge14.neighbours(g.pos,g.maze.n).includes(j);
   el.classList.toggle('selected13',picked||g.selected14===j);el.classList.toggle('wrong14',g.wrong14===j);el.classList.toggle('matched13',matched);el.classList.toggle('backcell13',v==='back');el.classList.toggle('wall13',v==='rock');el.classList.toggle('step13',canMove&&!g.done&&!g.failed);el.classList.toggle('lit13',g.i===7&&g.flash===j);el.classList.toggle('used13',g.i===5&&picked);
   const blocked=g.done||g.failed||g.pending||!!g.lock||matched||(g.i===5&&picked)||(g.i===7&&g.phase!=='input')||(g.i===2&&!canMove);
   el.setAttribute('aria-disabled',String(blocked));
   el.setAttribute('aria-label',faceLabel(v,j)+(matched?' · пара найдена':g.i===2&&canMove?' · можно перейти':''));
  });
  r.querySelectorAll('[data-slot]').forEach((el,j)=>{
   const text=g.i===5?(g.picked[j]!=null?g.cards[g.picked[j]]:'·'):(j<g.picked.length?'✓':'·');
   if(el.textContent!==text)el.textContent=text;el.classList.toggle('filled13',g.picked[j]!=null)
  });
  if(g.i===6)paintBalance(r);
  const question=r.querySelector('.question13');if(question.textContent!==(g.q||''))question.textContent=g.q||'';
  const nextButton=r.querySelector('.next14');if(nextButton)nextButton.hidden=!g.pending||g.done;
  const status=r.querySelector('.progress13'),msg=r.querySelector('.message13');
  if(status.textContent!==progress())status.textContent=progress();
  if(msg.textContent!==g.msg)msg.textContent=g.msg;
  r.querySelector('.again13').hidden=!g.done;
  const watchButton=r.querySelector('.watch13');if(watchButton){watchButton.hidden=g.done;watchButton.disabled=g.phase==='watch';watchButton.textContent=g.phase==='ready'?'Показать порядок':'Показать ещё раз'}
  const undoButton=r.querySelector('.undo13');if(undoButton){undoButton.hidden=g.done;undoButton.disabled=!g.picked.length}
  const wallet=document.querySelector('.wallet10 [aria-label="Кристаллы"]');if(wallet){const last=wallet.lastChild;if(last?.nodeType===3)last.nodeValue=String(room9().gems)}
 }
 function win(){if(!g||g.done)return;g.done=true;g.msg=awardTrial7();if(!g.msg.startsWith('+'))sound62.play('win');cancel();paint();const badge=root()?.querySelector('.prize13');if(badge){badge.textContent=prize43();badge.setAttribute('aria-label',prize43())}}
 function later(fn,ms){const id=g.serial;cancel();timer=setTimeout(()=>{if(g&&g.serial===id){timer=0;fn()}},ms)}
 function choose(j){
  if(!Number.isInteger(j)||!g||j<0||j>=count()||g.done||g.failed||g.pending||g.lock)return;
  const i=g.i;g.msg='';
  if(i===3||i===6){g.selected14=null;g.wrong14=null;const correct=i===3?j===g.rule.answer:g.options[j]===g.balance.answer;if(correct){if(g.round===2){win();return}g.pending=true;g.selected14=j;if(i===3){const c=g.rule.cards[j];g.msg=g.level>=4?'Верно! Это сочетание не подходит.':g.level===1?'Верно! Здесь '+(c.star+c.gem)+' фигур.':g.level===2?'Верно! Разница '+(c.star-c.gem)+', а нужна 2.':c.star+c.gem+c.moon!==12?'Верно! Сумма не равна 12.':'Верно! Звёзд не вдвое больше лун.'}else{const a=g.balance.rows[0].sum/2,b=g.balance.rows[1].sum-a;g.msg=g.level>=4?'Верно! Ответ: '+g.balance.answer+'.':g.level===3?'Верно! Кристалл '+(g.balance.rows[2].sum-b)+', луна '+b+'.':'Верно! Звезда '+a+', луна '+b+'.'}}else {g.wrong14=j;g.msg=i===3?'Эта карта подходит. Проверь все части правила.':'Проверь подсказки ещё раз.';}paint();return}
  if([1,4].includes(i)){if(g.options[j]===g.answer)win();else{g.msg='Попробуй другой вариант.';paint()}return}
  if(i===0){
   if(g.picked.includes(j)||g.matched.includes(j))return;
   g.picked.push(j);
   if(g.picked.length===2){const [a,b]=g.picked,ok=g.cards[a]===g.cards[b];
    if(ok){g.matched.push(...g.picked);g.picked=[];g.msg='Пара найдена!';if(g.matched.length===g.cards.length){win();return}}
    else{g.lock=true;g.msg='Картинки не совпали. Попробуй ещё.';later(()=>{g.picked=[];g.lock=false;paint()},900)}
   }paint();return
  }
  if(i===2){const m=g.maze;if(m.walls.includes(j)||(j===m.door&&!g.hasKey)||!Challenge14.neighbours(g.pos,m.n).includes(j))return;g.pos=j;g.moves++;if(j===m.key)g.hasKey=true;if(m.relics.includes(j))g.relics|=1<<m.relics.indexOf(j);if(j===m.goal&&g.hasKey&&g.relics===(1<<m.relics.length)-1)win();else{if(m.budget&&g.moves>=m.budget){g.failed=true;g.msg='Ходы закончились. Нажми «Заново».'}else if(j===m.goal)g.msg='Сначала собери все руны.';paint()}return}
  if(i===5){if(g.picked.includes(j))return;const prefix=g.picked.map(k=>g.cards[k]).join('')+g.cards[j];if(!g.word.startsWith(prefix)){g.msg='Проверь подсказку. Попробуй другую букву.';paint();return}g.picked.push(j);if(prefix===g.word)win();else paint();return}
  if(i===7&&g.phase==='input'){if(j===g.seq[g.level===3?g.seq.length-1-g.picked.length:g.picked.length]){g.picked.push(j);if(g.picked.length===g.seq.length){win();return}}else{g.picked=[];g.msg='Начни сначала или посмотри порядок ещё раз.'}paint()}
 }
 function retry(){if(g?.i!==2||g.done)return;g.pos=0;g.hasKey=false;g.relics=0;g.moves=0;g.failed=false;g.msg='';paint()}
 function next(){if(!g?.pending||g.done)return;g.round++;g.pending=false;g.selected14=null;g.wrong14=null;g.msg='';if(g.i===3){g.rule=Challenge14.rule(g.level);g.options=g.rule.cards;g.q=g.rule.rule}else if(g.i===6){g.balance=Challenge14.balance(g.level);g.options=g.balance.options}paint()}
 function levels(){document.getElementById('level14')?.showModal()}
 function level(n){if(!g||!Number.isInteger(n)||!levels43[g.i][n-1])return;document.getElementById('level14')?.close();room9().trialLevels14??={};room9().trialLevels14[g.i]=n;save();start(g.i,n)}
 function paintBalance(r){const host=r.querySelector('.balance14'),p=g.balance;const html=p.rows.map(row=>'<div>'+row.left.map(k=>img(k).replace('alt=""','alt="'+labels[k]+'"')).join('<b>+</b>')+'<b>= '+row.sum+'</b></div>').join('')+'<div class="target14">'+p.target.map(k=>img(k).replace('alt=""','alt="'+labels[k]+'"')).join('<b>+</b>')+'<b>= ?</b></div>';if(host.dataset.round!==String(g.round)){host.innerHTML=html;host.dataset.round=g.round}}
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
 return {start,choose,draw,exit,undo,watch,next,level,levels,retry,active:()=>g!==null};
})();
