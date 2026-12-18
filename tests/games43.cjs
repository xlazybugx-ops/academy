const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8843'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8843');
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 await p.evaluate(()=>{pick6(0);tick8(0,0);go62('games')});
 for(const [width,height] of [[390,844],[320,568],[667,375],[844,390],[1024,768]]){
 await p.setViewportSize({width,height});
 for(let i=-1;i<8;i++){
 const l=[2,3,6].includes(i)?5:3;
 await p.evaluate(([i,l])=>i<0?Trials7.exit():Trials7.start(i,l),[i,l]);
 await p.evaluate(()=>Promise.all([...document.images].map(e=>e.decode().catch(()=>{}))));
 const issues=await p.evaluate(async()=>{
 const items=[...document.querySelectorAll('.cell13,.buttons13 button:not([hidden]),.trialGrid7 button')];
 const rects=items.map(e=>e.getBoundingClientRect());
 const out=new Set();
 rects.forEach((r,j)=>{
 if(r.left<0||r.right>innerWidth+1||r.top<0||r.bottom>innerHeight+1)out.add('edge');
 if(r.width<43||r.height<43)out.add('size');
 if(rects.slice(j+1).some(q=>q.left<r.right-1&&q.right>r.left+1&&q.top<r.bottom-1&&q.bottom>r.top+1))out.add('collision');
 });
 if(innerWidth===390)for(const e of (await axe.run('.panel7')).violations)out.add(e.id+e.nodes[0].target);
 return [...out]
 });
 if(issues.length)errors.push([width,i,issues]);
 if([390,320,667].includes(width))await p.screenshot({path:'/tmp/g'+width+'_'+i+'.png'})
 }}
 await p.setViewportSize({width:390,height:844});
 for(const i of [0,1,4,5,7])for(const l of [2,3]){
  await p.evaluate(i=>Trials7.start(i),i);
  await p.locator('.levelButton14').click();await p.getByRole('button',{name:'Уровень '+l,exact:true}).click();
  const result=await p.evaluate(async([i,l])=>{
   const cells=[...document.querySelectorAll('[data-cell]')],q=document.querySelector('.question13').textContent;
   const hit=j=>Trials7.choose(j);
   if(i===0){
    if(cells.length!==4+4*l)throw Error('deck');
    const original=window.setTimeout;
    window.setTimeout=(fn,ms,...a)=>original(fn,ms===900?0:ms,...a);
    for(let j=0;j<cells.length;j++){
     if(cells[j].dataset.face!=='back')continue;
     for(let k=j+1;k<cells.length;k++){
      if(cells[k].dataset.face!=='back')continue;
      hit(j);hit(k);
      if(cells[j].dataset.face===cells[k].dataset.face)break;
      await new Promise(resolve=>original(resolve,6))
     }
    }
    window.setTimeout=original
   }
   if(i===1||i===4){
    const [a,b,c,d,e]=q.match(/\d+/g).map(Number);
    const answer=i===1?e+(l===2?b-a:e-d+(c-2*b+a)):l===2?a*b+c:(a-b)/c;
    if(new Set(cells.map(x=>x.dataset.face)).size!==4)throw Error('answers');
    hit(cells.findIndex(x=>+x.dataset.face===answer))
   }
   if(i===5){
    const word={'Показывает север':'КОМПАС','Освещает дорогу ночью':'ФОНАРЬ','Семь цветов после дождя':'РАДУГА','Земля или Марс':'ПЛАНЕТА','Драгоценная находка пиратов':'СОКРОВИЩЕ','В него смотрят на планеты':'ТЕЛЕСКОП','Волшебные слова мага':'ЗАКЛИНАНИЕ','Запутанные дорожки с выходом':'ЛАБИРИНТ'}[q];
    if(cells.length!==word.length+l-1)throw Error('letters');
    for(const letter of word)hit(cells.findIndex(x=>x.dataset.face===letter&&x.ariaDisabled==='false'))
   }
   if(i===7){
    const flashed=[],queue=[],original=window.setTimeout;
    window.setTimeout=fn=>queue.push(fn);
    Trials7.watch();
    while(queue.length){const j=cells.findIndex(x=>x.classList.contains('lit13'));if(j>=0)flashed.push(j);queue.shift()()}
    window.setTimeout=original;
    if(flashed.length!==(l===2?6:5))throw Error('lights');
    (l===3?flashed.reverse():flashed).forEach(hit)
   }
   return [document.querySelector('#trial13').classList.contains('won13'),room9().gems,cells.every(e=>e.isConnected)]
  },[i,l]);
  assert.deepEqual(result,[true,5,true],i+' level '+l)
 }
 await p.reload();assert.equal(await p.evaluate(()=>room9().trialLevels14[7]),3);
 console.log(JSON.stringify(errors));assert.deepEqual(errors,[])
 }finally{await b.close();server.kill()}
})()
