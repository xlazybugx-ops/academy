// Merge simultaneous rewards after the action has finished rendering the HUD.
const collect37=(()=>{
 let pending={},origin=null,frame=0;
 document.addEventListener('click',e=>{
  const r=e.target.closest?.('button')?.getBoundingClientRect();
  origin=e.detail?{x:e.clientX,y:e.clientY}:r?{x:r.x+r.width/2,y:r.y+r.height/2}:null;
  setTimeout(()=>{origin=null},0);
 },true);
 function show(){
  const batch=pending;pending={};frame=0;
  if(document.hidden)return;
  if(batch.gem||batch.coin)sound62.play(batch.gem?'gem':'coin');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const taskCard=!!document.querySelector("#view.task11 .card11");
  for(const [kind,{amount,point}] of Object.entries(batch)){
   const icon=document.querySelector('.wallet10 .'+kind+'10');
   if(!icon||!icon.getClientRects().length)continue;
   const box=icon.getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2;
   const gold=kind==='coin',color=gold?'#ffd36a':'#93f4ff';
   const sx=Math.max(40,Math.min(innerWidth-40,point?.x??innerWidth/2));
   const sy=Math.min(innerHeight-35,Math.max(y+86,point?.y??innerHeight*.58));
   const count=reduced?0:Math.min(amount,5);
   const layer=document.createElement('div');layer.className='collect37';
   layer.setAttribute('aria-hidden','true');
   layer.style.cssText='position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:10000';
   document.body.append(layer);
   const duration=570+count*45;
   const label=document.createElement('b');
   label.textContent='+'+amount;
   label.style.cssText=`position:absolute;left:${x}px;top:${y+16}px;transform:translateX(-50%);background:#322039;border:1px solid ${color};border-radius:16px;padding:2px 6px;font:bold 15px system-ui;color:${color};box-shadow:0 2px 8px #25102055`;
   layer.append(label);
   const delay=reduced?0:460;
   label.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.78},{opacity:0}],{delay,duration:820,fill:'both'}).onfinish=()=>layer.remove();
   for(let j=0;j<count;j++){
    const el=icon.cloneNode();el.className='drop37';
    el.style.cssText=`position:absolute;left:-15px;top:-15px;width:30px;height:30px;filter:drop-shadow(0 0 4px ${color})`;
    layer.append(el);
    const spread=(j-(count-1)/2)*15,side=gold?-1:1;
    const keys=[];
    for(let k=0;k<=24;k++){
     const t=k/24,u=Math.max(0,(t-.18)/.82),a=u*u*(3-2*u),arc=Math.sin(Math.PI*t);
     // On task cards, move toward the wallet side before crossing the next instruction.
     const tx=taskCard?1-Math.pow(1-t,5):a;
     const px=sx+(x-sx)*tx+arc*(spread+(taskCard?0:side*35));
     const py=sy+(y-sy)*a-arc*(39+j*4);
     const scale=Math.min(1,t*7)*(1-.48*a);
     keys.push({transform:`translate(${px}px,${py}px) rotate(${side*arc*22}deg) scale(${scale*(gold?.25+.75*Math.abs(Math.cos(t*Math.PI*2)):1)},${scale})`,opacity:k===24?0:1})
    }
    el.animate(keys,{duration:570,delay:j*45,fill:'both'});
   }
   const glow='drop-shadow(0 0 6px '+color+')';
   icon.animate([{filter:'none'},{filter:glow,transform:reduced?'none':'scale(1.32)'},{filter:'none'}],{duration:380,delay:reduced?0:duration-155});
  }
 }
 return (kind,n)=>{
  if(!(n>0)||!Element.prototype.animate)return;
  const item=pending[kind]??={amount:0,point:origin};
  item.amount+=n;
  if(!frame)frame=requestAnimationFrame(show)
 }
})();
