// The inspector runs against a detached preview. No writes to db or the game save.
function studio64(){
 if(!parent&&!admin62)return;
 const d=document.createElement('dialog');
 d.id='studio64';
 d.innerHTML=`<style>
 #studio64{box-sizing:border-box;width:min(96vw,820px);max-width:96vw;height:94dvh;padding:14px;border:1px solid #e6ba77;border-radius:20px;background:#301e38;color:#ffe8b9;font:600 14px system-ui}
 #studio64::backdrop{background:#1b1024cc}
 #studio64 .header64,#studio64 .row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
 #studio64 :is(button,select){border-radius:11px;padding:8px 11px;font:inherit;background:#ffe8ba;color:#46273e;border:0;min-height:38px}
 #studio64 small{color:#ebcfa5}#studio64 input[type=range]{width:42%}#studio64 input{accent-color:#f6bf66;vertical-align:middle;max-width:100%}
 #studio64 .main64{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:12px 0}
 #studio64 .aside64{display:grid;align-content:start;gap:11px}
 #studio64 .article64{height:40dvh;overflow:auto;background:repeating-conic-gradient(#493652 0 25%,#523e5a 0 50%) 0 0/24px 24px;border-radius:16px}
 #studio64 .figure64{margin:auto;height:100%;width:100%;display:grid;place-items:center}
 #studio64 .figure64>svg{width:100%;height:100%;min-height:0}
 #studio64 label{display:flex;align-items:center;justify-content:space-between;gap:6px}
 @media(orientation:landscape){#studio64 .main64{grid-template-columns:minmax(0,1fr) minmax(245px,38%)}#studio64 .article64{height:70dvh}}
 </style><div class="header64"><strong>Студия драконов</strong><button id="close64">Закрыть</button></div>
 <div class="main64"><div class="article64"><div class="figure64"></div></div><div class="aside64">
 <label>Дракон<select id="type64">${typeNames6.map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <div class="row"><label><input id="gear64" type="checkbox"> Наряд</label>
 <label><input id="bones64" type="checkbox" checked> Кости</label>
 <label><input id="grid64" type="checkbox"> Сетка</label></div>
 <label>Фон<select id="bg64"><option value="">Клетка</option><option value="white">Белый</option><option value="black">Чёрный</option><option value="#168445">Зелёный</option><option value="#a47853">Охра</option></select></label>
 <label>Масштаб<input id="zoom64" type="range" min="50" max="400" value="100" step="10"></label>
 <label>Скорость<select id="rate64">${[.1,.25,.5,1,2,4].map(n=>'<option '+(n===1?'selected':'')+'>'+n+'</option>').join('')}</select></label>
 <div class="row"><button id="pause64">Пауза</button><button id="frame64">+1 кадр</button></div>
 <label>Сустав<select id="bone64">${['Шея','Крыло','Лапа','Хвост 1','Хвост 2','Хвост 3','Хвост 4','Хвост 5','Хвост 6','Хвост 7'].map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <label>Поворот<input id="angle64" type="range" min="-3" max="3" step=".1" value="0"><output>0°</output></label>
 <div class="row"><button id="reset64">Сброс</button><button id="export64">Экспорт JSON</button></div>
 <small>Настройки действуют только в этом окне. При увеличении перемещай изображение пальцем.</small></div></div>`;
 document.body.append(d);d.showModal();
 const q=id=>d.querySelector('#'+id+'64'),fig=d.querySelector('.figure64'),article=d.querySelector('.article64');
 let rig,overlay,raf,time=0,last=0,paused=false;
 const configs=typeNames6.map(()=>Array(10).fill(0));
 const index=()=>q('type').selectedIndex,edits=()=>configs[index()];
 function setup(){
  rig?.destroy();const i=index();
  fig.innerHTML=dragon8(i,false,q('gear').checked?{hat:0,cape:1,outfit:0}:{});
  rig=affection63(fig,i,document.createElement('span'),false,{preview:true});
  overlay=document.createElementNS('http://www.w3.org/2000/svg','g');
  overlay.setAttribute('transform','scale(.6666667)');
  fig.querySelector('svg').append(overlay);pick();paint()
 }
 function paint(){
  const m=rig.driver.mesh,c=edits();
  rig.preview(time,c);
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
   const bones=[[...pts],[[167,237],[127,191],[104,158],[106,130],[89,89]],[[127,191],[114,218],[88,265]],[[167,237],[151,257]]];
   for(const chain of bones)lines+='<polyline stroke="#74ffbe" fill="none" stroke-width="1.6" points="'+chain.join(' ')+'"/>';
   for(const [i,[x,y]] of pts.entries())lines+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+(q('bone').selectedIndex===i+2&&i?'gold':'#177a65')+'" stroke="white"/>';
  }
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
 q('reset').onclick=()=>{edits().fill(0);time=0;pick();paint()};
 q('export').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({models:types6,order:[...q('bone').options].map(x=>x.text),offsets:configs},null,2)],{type:'application/json'}));
  a.download='dragon-rig.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 };
 q('close').onclick=()=>d.close();
 d.onclose=()=>{cancelAnimationFrame(raf);rig?.destroy();d.remove()};
 setup();play(performance.now())
}
