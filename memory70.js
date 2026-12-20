// One aggregate per pet and day. Do not retain coordinates, timestamps or a touch log.
const Memory70=(()=>{
 const traits=[
  [1.14,1.14,'Искорки так и пляшут!'],[.82,.62,'Я таю от удовольствия…'],
  [.94,1.04,'Как тёплый ветерок в листве!'],[.85,.94,'Мне уже снятся звёзды…'],
  [1.12,1.23,'Даже гром замурчал!'],[1.04,1.06,'Ты моё солнышко!']
 ];
 const labels={nose:'по носику',ear:'за ушком',chin:'под подбородком',head:'по макушке',cheek:'по щёчке',paw:'по лапке',wing:'по крылышку',belly:'по животику',back:'по спинке',tail:'по хвостику'};
 function start(pet){
  const tally=Object.create(null),prior=pet.bond70?.type===pet.type?pet.bond70:null;
  const best=o=>Object.keys(labels).sort((a,b)=>(o[b]||0)-(o[a]||0))[0];
  const favorite=prior&&best(prior.scores||{});
  return {
   intro:favorite&&prior.scores?.[favorite]?'Мне нравится, когда ты гладишь меня '+labels[favorite]+'!':'Погладь меня пальцем по голове или спинке.',
   add(area,ms){if(Object.hasOwn(labels,area))tally[area]=(tally[area]||0)+ms},
   remember(){
    if(prior?.day===today||!Object.keys(tally).length)return;
    const scores={},winner=best(tally);
    for(const k in labels)scores[k]=Math.round(100*((prior?.scores?.[k]||0)*.65+(winner===k?1:0)))/100;
    pet.bond70={type:pet.type,day:today,scores}
   }
  }
 }
 return {start,traits}
})();
