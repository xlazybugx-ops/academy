// Build a temporary scene without writing preview choices into the save.
const dailyBefore21=daily8;
daily8=function(){
 dailyBefore21();
 if(!['room24','premium','closet','furniture','necklace','wardrobe-menu','jewels12'].includes(focus11)||db.pet6.type==null)return;
 const view=document.getElementById('view'),m=room9(),placed=m.placed,sleep=m.sleep;
 let scene,nightScene;
 try{
  m.sleep=false;
  if(focus11==='furniture'){
   const id=Object.keys(furniture9)[cursor11%Object.keys(furniture9).length];
   m.placed={...placed};
   if(typeof zones24!=='undefined')for(const key of Object.keys(m.placed))if(zones24[slot24(key)]===zones24[slot24(id)])m.placed[key]=false;
   m.placed[id]=true;
   if(slot24(id)==='bed'&&age63()>0){
    m.sleep=true;
    nightScene=scene9(true);
    m.sleep=false;
   }
  }
  scene=scene9(age63()>0);
 }finally{m.placed=placed;m.sleep=sleep}
 const stage=document.createElement('section');stage.className='fitting21';stage.setAttribute('aria-label','Примерка в комнате');stage.innerHTML=scene;
 stage.querySelector('.actions9')?.remove();
 // The chooser already renders the exact candidate (including seasonal sets).
 const candidate=view.querySelector('.preview11 svg');
 if(candidate&&focus11!=='furniture')stage.querySelector('.model8').replaceChildren(candidate);
 if(focus11==='necklace'){const chain=m.chain;try{m.chain=true;stage.querySelector('.model8').innerHTML=dragon8(age63()>0?db.pet6.type:null)}finally{m.chain=chain}}
 view.querySelectorAll('.preview11').forEach(e=>e.remove());
 view.classList.remove('task11');view.classList.add('fittingView21');
 if(nightScene){
  const button=document.createElement('button');
  button.className='bedPreview29';
  button.textContent='Показать сон';
  const day=stage.querySelector('.space9'),holder=document.createElement('template');
  holder.innerHTML=nightScene;
  const night=holder.content.querySelector('.space9');
  button.onclick=()=>{
   const sleeping=stage.contains(night);
   stage.querySelector('.space9').replaceWith(sleeping?day:night);
   button.textContent=sleeping?'Показать сон':'Вернуть день';
  };
  stage.append(button);
 }
 view.prepend(stage);
 const hint=document.createElement('p');hint.className='fittingHint21';hint.textContent='Примерка · выбранное появится после подтверждения';stage.append(hint);
};
