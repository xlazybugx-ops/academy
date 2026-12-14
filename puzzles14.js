// Pure puzzle generation and validation. No UI or reward side effects.
const Challenge14=(()=>{
 const int=(rng,n)=>Math.floor(rng()*n);
 function shuffle(a,rng){a=[...a];for(let i=a.length-1;i>0;i--){const j=int(rng,i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function neighbours(p,n){return [p-n,p+n,p-1,p+1].filter(q=>q>=0&&q<n*n&&Math.abs(q%n-p%n)+Math.abs(Math.floor(q/n)-Math.floor(p/n))===1)}
 function solveMaze(p){
  const all=(1<<p.relics.length)-1,queue=[[0,0,0]],seen=new Set(['0:0:0']),previous=new Map();let head=0,end;
  while(head<queue.length){const [pos,key,bits]=queue[head++],id=[pos,key,bits].join(':');if(pos===p.goal&&key&&bits===all){end=id;break}
   for(const to of neighbours(pos,p.n)){if(p.walls.includes(to)||to===p.door&&!key)continue;const k=key||to===p.key?1:0,b=bits|(p.relics.includes(to)?1<<p.relics.indexOf(to):0),next=[to,k,b].join(':');if(!seen.has(next)){seen.add(next);previous.set(next,id);queue.push([to,k,b])}}
  }
  if(!end)return null;const route=[];for(let id=end;previous.has(id);id=previous.get(id))route.push(Number(id.split(':')[0]));return route.reverse()
 }
 function maze(level,rng=Math.random){
  const n=5,goal=n*n-1,door=goal-1,blocked=goal-n;
  for(let attempt=0;attempt<160;attempt++){
   const walls=[blocked];for(let p=1;p<goal;p++)if(p!==door&&p!==blocked&&rng()<.22)walls.push(p);
   const free=shuffle(Array.from({length:goal-1},(_,i)=>i+1).filter(p=>!walls.includes(p)&&p!==door),rng);
   if(free.length<3)continue;const p={n,goal,door,walls,key:free[0],relics:free.slice(1,level)};const route=solveMaze(p);
   if(route&&route.length>=[10,15,22][level-1])return {...p,budget:level===1?null:route.length+(level===2?6:2)}
  }
  const p={n:5,goal:24,door:23,walls:[19,2,5,8,12,16],key:14,relics:[3,22].slice(0,level-1)};return {...p,budget:level===1?null:solveMaze(p).length+(level===2?6:2)}
 }
 const valid=(level,c)=>level===1?c.star+c.gem===6:level===2?c.star-c.gem===2:c.star+c.gem+c.moon===12&&c.star===2*c.moon;
 function rule(level,rng=Math.random){
  const values=shuffle(level===1?[1,2,3,4,5]:level===2?[1,2,3,4]:[1,2,3],rng),cards=[];
  for(let j=0;j<6;j++){const v=values[j%values.length];cards.push(level===1?{star:v,gem:6-v,moon:0}:level===2?{star:v+2,gem:v,moon:0}:{star:2*v,moon:v,gem:12-3*v})}
  const answer=int(rng,6),odd=cards[answer];if(level===3&&rng()<.5){odd.star+=1;odd.gem-=1}else odd.gem+=1;
  return {cards,answer,rule:['Всего 6 фигур на каждой карте. Найди нарушение.','Звёзд на 2 больше кристаллов. Найди нарушение.','Всего 12 фигур. Звёзд вдвое больше лун. Найди нарушение.'][level-1]}
 }
 function balance(level,rng=Math.random){
  const a=2+int(rng,6),b=2+int(rng,7),c=2+int(rng,7),rows=[{left:['star','star'],sum:2*a},{left:['star','moon'],sum:a+b}];
  if(level===3)rows.push({left:['moon','gem'],sum:b+c});
  const target=level===1?['moon']:level===2?['moon','moon','star']:['gem','gem','moon'],answer=level===1?b:level===2?2*b+a:2*c+b;
  const options=[answer,...shuffle([-3,-2,-1,1,2,3,4].map(d=>answer+d).filter(x=>x>0),rng).slice(0,3)];
  return {rows,target,answer,options:shuffle([...options],rng)}
 }
 return {maze,solveMaze,neighbours,rule,valid,balance}
})();
if(typeof module!=='undefined')module.exports=Challenge14;
