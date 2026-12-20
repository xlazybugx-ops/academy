// Only the visible pet owns the mesh. Preview cards remain static.
const Life65=(()=>{
 let suspended=false,ball=0,active=null,kind='',current=null,react=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const allowed=new Set(['home','main','eat','bath','play']);
 function pulse(name,duration=1100,value=1){
  react={name,at:performance.now(),duration,value}
 }
 function sample(now){
  const u=react?(now-react.at)/react.duration:2;
  if(u>1)react=null;
  return {kind,ball,name:react?.name||kind,phase:react?Math.max(0,u):0,value:react?.value||0}
 }
 function sync(){
  if(suspended)return;
  const v=document.getElementById('view');
  const box=v?.querySelector('.space9 .model8'),svg=box?.querySelector('svg[data-model]');
  const next=box?.closest('.space9').dataset.activity||(v?.dataset.page==='home'?'home':'');
  const sleeper=box?.querySelector('img.sleep34');
  if((svg||sleeper)===current&&next===kind)return;
  active?.destroy();active=current=null;
  if(kind!==next&&react&&!['chew','fresh','win','wake'].includes(react.name))react=null;
  kind=next;
  if(reduced.matches)return;
  if(sleeper){current=sleeper;active=Rig64.sleep(sleeper);return}
  if(!svg||!allowed.has(next))return;
  current=svg;
  if(next==='home'&&!react)pulse('greet',1200);
  active=affection63(box,Number(svg.dataset.model),null,false,{scene:sample});
 }
 function start(){
  const v=document.getElementById('view');
  if(!v)return;
  new MutationObserver(list=>{
   if(list.some(x=>x.target.namespaceURI!=='http://www.w3.org/2000/svg'))sync()
  }).observe(v,{childList:true,subtree:true,attributes:true,attributeFilter:['data-activity','data-page']});
  reduced.addEventListener('change',()=>{current=null;sync()});sync()
 }
 window.addEventListener('DOMContentLoaded',start,{once:true});
 return {pulse,sample,allowed,suspend(){suspended=true;active?.destroy();active=current=null},resume(){suspended=false;sync()},aim(x){ball=x}}
})();
