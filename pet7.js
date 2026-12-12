window.PetWorld7=(()=>{
 const thresholds=[1,3,10,25,60];
 const names=['Яйцо','Дракончик','Юный дракон','Крылатый дракон','Великий дракон'];
 function stage(days,legacy=0){return Math.max(legacy,days>=60?4:days>=25?3:days>=10?2:days>=1?1:0)}
 const layout={rug:[34,72,34,20],nest:[32,60,35,28],crystals:[66,65,13,22],lantern:[7,39,12,25],shelf:[12,20,20,45],fountain:[77,55,18,33],tree:[2,12,18,55],ball:[63,79,10,12]};
 function decorate(scene,pet){if(!scene)return;for(const [id,coords] of Object.entries(layout)){if(!pet.equipped?.[id])continue;const img=document.createElement('img');img.className='furniture7';img.src='assets/sprites/'+id+'.webp';img.alt='';['left','top','width','height'].forEach((k,i)=>img.style[k]=coords[i]+'%');scene.append(img)}}
 function speak(scene,message){if(!scene)return;scene.querySelector('.petSpeech7')?.remove();const b=document.createElement('div');b.className='petSpeech7';b.setAttribute('role','status');b.textContent=message;scene.append(b);setTimeout(()=>b.remove(),3200)}
 return {stage,names,decorate,speak};
})();