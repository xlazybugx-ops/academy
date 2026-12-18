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
 view.prepend(stage);
 const hint=document.createElement('p');hint.className='fittingHint21';hint.textContent='Примерка · выбранное появится после подтверждения';stage.append(hint);
};
