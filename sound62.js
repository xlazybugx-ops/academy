// One short cue at a time. Never block a game action on audio.
const sound62=(()=>{
 const key='academy-sound', buffers=new Map();
 let enabled=true,ctx,source,serial=0,last='',at=-Infinity;
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 function unlock(){
  if(!enabled||document.hidden)return;
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   ctx??=new Audio();
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{}
 }
 for(const event of ['pointerdown','touchend','keydown','click'])
  document.addEventListener(event,unlock,{capture:true,passive:true});
 function stop(){
  ++serial;
  if(source){try{source.stop()}catch{}source=null}
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stop();ctx?.suspend().catch(()=>{})}
 });
 async function play(name){
  if(!enabled||!ctx||document.hidden)return;
  const now=performance.now();
  if(name===last&&now-at<(name==='hello'?1800:350))return;
  last=name;at=now;
  const id=++serial;
  try{
   if(!buffers.has(name))buffers.set(name,fetch('audio/'+name+'.wav')
    .then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()})
    .then(data=>ctx.decodeAudioData(data)));
   const buffer=await buffers.get(name);
   if(id!==serial||!enabled||document.hidden||ctx.state!=='running'||performance.now()-now>1100)return;
   if(source)source.stop();
   const s=ctx.createBufferSource(),gain=ctx.createGain();
   source=s;s.buffer=buffer;
   if(/^(hello|yum|purr|sleep|peep|giggle|grumble|sneeze|sigh|nip)/.test(name))
    s.playbackRate.value=[1,.94,1.08,1.12,.88,.98][db.pet6.type]||1;
   gain.gain.value=.42;s.connect(gain);gain.connect(ctx.destination);
   s.onended=()=>{s.disconnect();gain.disconnect();if(source===s)source=null};
   s.start();
  }catch{buffers.delete(name)}
 }
 function menu(hud){
  if(!hud||hud.querySelector('.sound62'))return;
  const b=document.createElement('button');
  b.type='button';b.className='sound62';b.setAttribute('aria-label','Звук');
  b.style.cssText='display:grid;place-items:center;min-width:40px;height:40px;padding:4px;flex-shrink:0';
  function paint(){
   b.setAttribute('aria-pressed',String(enabled));b.title=enabled?'Выключить звук':'Включить звук';
   b.innerHTML='<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#ffe0a2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path fill="#ffe0a2" d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(enabled?'M15 9q3 3 0 6M18 6q6 6 0 12':'M16 9l6 6m0-6-6 6')+'"/></svg>'
  }
  b.onclick=()=>{
   enabled=!enabled;stop();last='';paint();
   try{localStorage.setItem(key,enabled?'on':'off')}catch{}
   if(enabled){unlock();play('hello')}else ctx?.suspend().catch(()=>{});
  };
  paint();hud.insertBefore(b,hud.querySelector('.wallet10'))
 }
 return {menu,play,stop}
})();
