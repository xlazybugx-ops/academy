const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8897'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({hasTouch:true,reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8897');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 const tap=name=>p.getByRole('button',{name,exact:true}).tap();
 const geometry=()=>p.evaluate(()=>[...document.querySelectorAll('.hud7 button,.wallet10,.dock27,.dock27 img')].filter(e=>e.textContent!=='Домой').map(e=>{
  const {x,y,width,height}=e.getBoundingClientRect();return [x,y,width,height]
 }));
 await p.evaluate(()=>{db.pet6.meal8=today;save()});
 for(const [width,height] of [[320,568],[390,844],[430,932],[568,320],[667,375],[844,390],[768,1024],[1024,768]]){
  await p.setViewportSize({width,height});
  await p.evaluate(()=>open11('home'));
  const home=await geometry();
  await tap('Забота');
  assert.deepEqual(await geometry(),home,'layout '+width);
  const responses=await p.evaluate(()=>{
   const before=JSON.stringify(db.pet6),button=document.querySelector('.careDock49 button');
   const lines=Array.from({length:12},()=>{
    button.click();
    const hint=document.querySelector('.hint40'),r=hint.getBoundingClientRect();
    if(r.top<document.querySelector('.hud7').getBoundingClientRect().bottom||r.left<0||r.right>innerWidth)throw Error('bubble '+innerWidth);
    return hint.textContent
   });
   if(before!==JSON.stringify(db.pet6)||focus11!=='care')throw Error('unexpected feed');
   return lines
  });
  assert.equal(new Set(responses).size,12);
  if(width===1024)await tap('Сыт');
  assert.equal(await p.locator('#view').getAttribute('data-page'),'care');
  await tap('Уложить спать');
  assert(await p.locator('.sleep49').innerText().then(t=>t.includes('Выбрать')));
  assert.deepEqual(await geometry(),home);
 }
 const issues=await p.evaluate(async()=>(await axe.run('#view')).violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>v.id));
 assert.deepEqual(issues,[]);assert.deepEqual(errors,[]);
 console.log('PASS 8 layouts, refusal, missing bed, axe');
 }finally{await b.close();server.kill()}
})()
