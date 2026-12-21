// The inspector runs against a detached preview. No writes to db or the game save.
function studio64(){
 if((!parent&&!admin62)||document.getElementById("studio64"))return;
 const d=document.createElement('dialog');
 d.id='studio64';
 d.innerHTML=`<style>
 #studio64{box-sizing:border-box;width:min(96vw,820px);max-width:96vw;height:94dvh;padding:14px;border:1px solid #e6ba77;border-radius:20px;background:#301e38;color:#ffe8b9;font:600 14px system-ui}
 #studio64::backdrop{background:#1b1024cc}
 #studio64 .header64,#studio64 .row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
 #studio64 :is(button,select){border-radius:11px;padding:8px 11px;font:inherit;background:#ffe8ba;color:#46273e;border:0;min-height:38px}
 #studio64 select{max-width:100%}
 #studio64 small{color:#ebcfa5}#studio64 input[type=range]{width:42%}#studio64 input{accent-color:#f6bf66;vertical-align:middle;max-width:100%}
 #studio64 .main64{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:12px 0}
 #studio64 .main64{height:calc(94dvh - 92px);grid-template-rows:minmax(0,40%) minmax(0,1fr)}
 #studio64 .article64{height:100%!important}
 #studio64 .aside64{grid-template-columns:minmax(0,1fr);overflow:auto;padding-right:4px;display:grid;align-content:start;gap:11px}
 #studio64 .article64{height:40dvh;overflow:auto;background:repeating-conic-gradient(#493652 0 25%,#523e5a 0 50%) 0 0/24px 24px;border-radius:16px}
 #studio64 .figure64{margin:auto;height:100%;width:100%;display:grid;place-items:center}
 #studio64 .figure64>svg{width:100%;height:100%;min-height:0}
 #studio64 label{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px}
 @media(orientation:landscape) and (min-width:520px){#studio64 .main64{grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr) minmax(245px,38%)}#studio64 .article64{height:70dvh}}
 </style><div class="header64"><strong>Студия драконов</strong><button id="close64">Закрыть</button></div>
 <div class="main64"><div class="article64"><div class="figure64"></div></div><div class="aside64">
 <label>Дракон<select id="type64">${typeNames6.map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <div class="row"><label><input id="gear64" type="checkbox"> Наряд</label>
 <label><input id="bones64" type="checkbox" checked> Кости</label>
 <label><input id="grid64" type="checkbox"> Сетка</label></div>
 <label>Мимика<select id="mood64">${['Покой','Прикосновение','Интерес','Нежность','Мурчание','Радость','Ласка','За ушком','Щекотка','Сонливость','Довольно','Кусь'].map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <label>Сомкнуть веки<input id="lid64" type="range" min="0" max="100" value="0"></label>
 <label>Взгляд по X<input id="x64" type="range" min="-100" max="100" value="0"></label>
 <label>Взгляд по Y<input id="y64" type="range" min="-100" max="100" value="0"></label>
 <label>Диагностика<select id="map64"><option>Выкл.</option><option>Веса головы</option><option>Веса хвоста</option><option>Нагрузка сетки</option><option>Крепления</option><option>Зоны ласки</option><option>Сравнить половины</option></select></label>
 <label>Фон<select id="bg64"><option value="">Клетка</option><option value="white">Белый</option><option value="black">Чёрный</option><option value="#168445">Зелёный</option><option value="#a47853">Охра</option></select></label>
 <label>Масштаб<input id="zoom64" type="range" min="50" max="400" value="100" step="10"></label>
 <label>Скорость<select id="rate64">${[.1,.25,.5,1,2,4].map(n=>'<option '+(n===1?'selected':'')+'>'+n+'</option>').join('')}</select></label>
 <div class="row"><button id="pause64">Пауза</button><button id="frame64">+1 кадр</button></div>
 <label>Сустав<select id="bone64">${['Шея','Крыло','Лапа','Хвост 1','Хвост 2','Хвост 3','Хвост 4','Хвост 5','Хвост 6','Хвост 7'].map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <label>Поворот<input id="angle64" type="range" min="-3" max="3" step=".1" value="0"><output>0°</output></label>
 <div class="row"><button id="reset64">Сброс</button><button id="export64">Экспорт JSON</button></div>
 <div class="row"><button id="undo64">Отмена</button><button id="redo64">Повтор</button><button id="import64">Импорт JSON</button></div>
 <input id="file64" type="file" accept=".json,application/json" hidden><small role="status" id="status64"></small>
 <small>Настройки действуют только в этом окне. При увеличении перемещай изображение пальцем.</small></div></div>`;
 Life65.suspend();document.body.append(d);d.showModal();
 const q=id=>d.querySelector('#'+id+'64'),fig=d.querySelector('.figure64'),article=d.querySelector('.article64');
 let rig,overlay,raf,time=0,last=0,paused=false;
 const configs=typeNames6.map(()=>Array(10).fill(0));
 const index=()=>q('type').selectedIndex,edits=()=>configs[index()];
 const moods=[[0,0],[0,.5],[0,.08],[.74,0],[.94,0],[.28,.8],[1,.1],[1,.22],[.84,.75],[.99,0],[.46,0],[0,1]];
 const faces=typeNames6.map(()=>[0,0,0,0]),undo=[],redo=[];
 const snapshot=()=>JSON.stringify({offsets:configs,faces});
 let saved=snapshot();
 function saveEdit(){
  const next=snapshot();if(next===saved)return;
  undo.push(saved);if(undo.length>80)undo.shift();saved=next;redo.length=0
 }
 function controls(){
  const [m,l,x,y]=faces[index()];
  q('mood').selectedIndex=m;q('lid').value=l;q('x').value=x;q('y').value=y;pick()
 }
 function restore(v){
  const copy=JSON.parse(v);
  configs.splice(0,configs.length,...copy.offsets);
  faces.splice(0,faces.length,...copy.faces);controls();paint()
 }
 function step(from,to){
  if(!from.length)return;
  to.push(saved);saved=from.pop();restore(saved)
 }
 q('undo').onclick=()=>step(undo,redo);q('redo').onclick=()=>step(redo,undo);
 q('import').onclick=()=>q('file').click();
 q('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>32768)throw Error();
   const data=JSON.parse(await file.text());
   const matrix=(rows,min,max)=>Array.isArray(rows)&&rows.length===configs.length&&rows.every(row=>Array.isArray(row)&&row.length===min.length&&row.every((v,i)=>Number.isFinite(v)&&v>=min[i]&&v<=max[i]));
   const ranges=[12,10,8,3,3,3,3,3,3,3];
   if(JSON.stringify(data.models)!==JSON.stringify(types6)||JSON.stringify(data.order)!==JSON.stringify([...q('bone').options].map(x=>x.text))||
    !matrix(data.offsets,ranges.map((n,i)=>i===2?0:-n),ranges))throw Error();
   if(data.faces===undefined)data.faces=faces;
   if(!matrix(data.faces,[0,0,-100,-100],[11,100,100,100])||data.faces.some(f=>!Number.isInteger(f[0])))throw Error();
   restore(JSON.stringify(data));saveEdit();q('status').textContent='Загружено в студию'
  }catch{q('status').textContent='Проверь формат и диапазоны значений'}
  e.target.value=''
 };
 q('map').onchange=()=>paint();
 q('mood').onchange=()=>{
  const f=faces[index()];f[0]=q('mood').selectedIndex;f[1]=Math.round(100*moods[f[0]][0]);controls();saveEdit();paint()
 };
 for(const [i,name] of ['lid','x','y'].entries()){
  q(name).oninput=e=>{faces[index()][i+1]=+e.target.value;paint()};
  q(name).onchange=saveEdit
 }
 q('angle').onchange=saveEdit;
 let original;
 function setup(){
  rig?.destroy();const i=index();
  fig.innerHTML=dragon8(i,false,q('gear').checked?{hat:0,cape:1,outfit:0}:{});
  original=fig.firstChild.innerHTML;
  rig=affection63(fig,i,document.createElement('span'),false,{preview:true});
  overlay=document.createElementNS('http://www.w3.org/2000/svg','g');
  overlay.setAttribute('transform','scale(.6666667)');
  fig.querySelector('svg').append(overlay);controls();paint()
 }
 function paint(){
  const m=rig.driver.mesh,c=edits();
  const [mood,shut,x,y]=faces[index()];
  rig.preview(time,c,{closed:shut/100,x:x/100,y:y/100,smile:moods[mood][1]});
  let lines='';
  if(q('grid').checked){
   let path='';
   for(let j=0;j<=60;j+=3)for(let k=0;k<=60;k++){
    for(const n of [j*61+k,k*61+j])if(k<60){
     const i=n*2,r=n===j*61+k?2:122;
     path+='M'+m.xy[i].toFixed(1)+' '+m.xy[i+1].toFixed(1)+'l'+(m.xy[i+r]-m.xy[i]).toFixed(1)+' '+(m.xy[i+1+r]-m.xy[i+1]).toFixed(1)
    }
   }
   lines+='<path stroke="#d4b8ff" stroke-width=".45" opacity=".65" d="'+path+'"/>'
  }
  if(q('bones').checked){
   const pts=m.joints.map(n=>[n.X,n.Y]);
   const bones=[[...pts],[[167,237],[127,191],[104,158],[106,130],[89,89]],...m.legs.map(({pose:p})=>[p.slice(0,2),p.slice(2,4),p.slice(4)])];
   for(const chain of bones)lines+='<polyline stroke="#74ffbe" fill="none" stroke-width="1.6" points="'+chain.join(' ')+'"/>';
   for(const [i,[x,y]] of pts.entries())lines+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+(q('bone').selectedIndex===i+2&&i?'gold':'#177a65')+'" stroke="white"/>';
  }
  const map=q('map').selectedIndex;
  if(map>0&&map<=3){
   for(let j=0;j<60;j+=2)for(let k=0;k<60;k+=2){
    const n=j*61+k,p=m.points[n],a=m.areas[(j*60+k)*2];
    const weight=map===1?p.head:map===2?p.tail:Math.min(1,Math.abs(a-1)*2);
    lines+='<circle cx="'+m.xy[n*2]+'" cy="'+m.xy[n*2+1]+'" r="4" fill="hsl('+Math.round(210*(1-weight))+',92%,56%)" opacity=".58"/>'
   }
  }
  const [ex,ey,fx,fy,mx,my,jaw,ax,ay]=portraits63[index()];
  if(map===4){
   for(const [x,y] of [[106,jaw-4],shoulder712[index()],[102,147],[m.joints[0].X,m.joints[0].Y],...m.legs.map(l=>l.pose.slice(4))])
    lines+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="gold" stroke="#432131"/>'
  }
  if(map===5){
   const zones=[[mx-9,my-8,16,10],[ax+5,ay,24,27],[89,jaw-4,33,12],[94,71,41,33],[91,100,47,34],[84,257,64,22],[137,90,44,40],[96,186,35,43],[143,199,50,43],[106,149,25,29],[238,237,50,45]];
   const transforms=['head','head','head','head','head','paw',null,null,null,null,'tail'];
   for(const [i,[x,y,w,h]] of zones.entries()){
    const target=transforms[i]?fig.querySelector('[data-joint="'+transforms[i]+'"]'):null;
    const transform=target?.getAttribute('transform')||'';
    lines+='<ellipse transform="'+transform+'" cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" stroke="white" fill="hsl('+i*34+',85%,60%)" fill-opacity=".4"/>'
   }
  }
  if(map===6)lines='<clipPath id="split701"><rect y="-26" width="104" height="326"/></clipPath><g clip-path="url(#split701)"><rect y="-26" width="104" height="326" fill="#493652"/><g transform="scale(1.5)">'+original.replaceAll('cloth12-','base701-')+'</g></g><path stroke="gold" d="M104 -26V300"/>';
  overlay.innerHTML=lines
 }
 function play(now){if(!paused&&now-last>32){time+=(Math.min(now-last,80)/1000)*Number(q('rate').value);last=now;paint()}raf=requestAnimationFrame(play)}
 function pick(){
  const i=q('bone').selectedIndex,a=q('angle'),max=i===0?12:i===1?10:i===2?8:3;
  a.min=i===2?0:-max;a.max=max;a.value=edits()[i];d.querySelector('output').value=a.value+'°'
 }
 q('bone').onchange=()=>{pick();paint()};
 q('angle').oninput=e=>{edits()[q('bone').selectedIndex]=+e.target.value;pick();paint()};
 q('type').onchange=q('gear').onchange=setup;
 q('grid').onchange=q('bones').onchange=paint;
 q('bg').onchange=e=>article.style.background=e.target.value;
 q('zoom').oninput=e=>fig.style.width=fig.style.height=e.target.value+'%';
 function pause(p){paused=p;q('pause').textContent=p?'Продолжить':'Пауза'}
 q('pause').onclick=()=>pause(!paused);q('frame').onclick=()=>{pause(true);time+=1/60;paint()};
 q('reset').onclick=()=>{edits().fill(0);faces[index()].fill(0);time=0;controls();saveEdit();paint()};
 q('export').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({models:types6,order:[...q('bone').options].map(x=>x.text),offsets:configs,faces},null,2)],{type:'application/json'}));
  a.download='dragon-rig.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 };
 q('close').onclick=()=>d.close();
 d.onclose=()=>{cancelAnimationFrame(raf);rig?.destroy();d.remove();Life65.resume()};
 setup();play(performance.now())
}
