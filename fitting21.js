// Build a temporary scene without writing preview choices into the save.
const dailyBefore21=daily8;
daily8=function(){
 dailyBefore21();
 if(!active32())return;
 const view=document.getElementById('view'),{scene,nightScene}=scene32();
 const stage=document.createElement('section');stage.className='fitting21';stage.setAttribute('aria-label','Примерка в комнате');stage.innerHTML=scene;
 stage.querySelector('.actions9')?.remove();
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
 const item=current32();
 if(!shelf32.room&&(shelf32.shop||item?.on)&&(item?.k==='chain'||(item?.k==='premium'&&Math.floor(item.i/3)===1))){
  const cover=[...stage.querySelectorAll('.model8 [data-layer]:is([data-layer=vest],[data-layer=mantle],[data-layer=scarf])')];
  if(cover.length&&stage.querySelector('[data-layer=necklace]')){
   const b=document.createElement('button');b.className='bedPreview29';
   b.textContent='Показать кулон';b.setAttribute('aria-pressed','false');
   b.onclick=()=>{
    const show=b.getAttribute('aria-pressed')!=='true';
    cover.forEach(e=>e.style.visibility=show?'hidden':'');
    b.setAttribute('aria-pressed',String(show));b.textContent=show?'Весь наряд':'Показать кулон'
   };
   stage.append(b)
  }
 }
 view.prepend(stage);
 const hint=document.createElement('p');hint.className='fittingHint21';hint.textContent='Примерка · выбранное появится после подтверждения';stage.append(hint);
};
