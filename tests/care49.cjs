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
   let now=0;performance.now=()=>now;
   const lines=Array.from({length:20},()=>{
    now+=500;button.click();
    const hint=document.querySelector('.hint40'),r=hint.getBoundingClientRect();
    if(r.top<document.querySelector('.hud7').getBoundingClientRect().bottom||r.left<0||r.right>innerWidth)throw Error('bubble '+innerWidth);
    return hint.textContent
   });
   if(before!==JSON.stringify(db.pet6)||focus11!=='care')throw Error('unexpected feed');
   delete performance.now;return lines
  });
  assert.equal(new Set(responses).size,20);
  if(width===1024)await tap('Сыт');
  assert.equal(await p.locator('#view').getAttribute('data-page'),'care');
  await tap('Уложить спать');
  assert(await p.locator('.sleep49').innerText().then(t=>t.includes('Выбрать')));
  assert.deepEqual(await geometry(),home);
 }
 const src=require('fs').readFileSync('care40.js','utf8');
 const banks=['lines49','jokes50'].map(name=>JSON.parse(src.split('const '+name+'=')[1].split(';')[0].replace(/\n  (\w+):/g,'\n  "$1":')));
 for(const [index,bank] of banks.entries()){
  assert.equal(Object.keys(bank).length,13);
  for(const lines of Object.values(bank))assert.equal(new Set(lines).size,index?5:20)
 }
 await p.evaluate(()=>open11('care'));
 const result=await p.evaluate(()=>{
  let now=0;performance.now=()=>now;
  const btn=document.querySelector('.careDock49 button'),hint=document.querySelector('.hint40');
  const batch=()=>{
   now+=3000;
   for(let i=0;i<5;i++){now+=150;btn.click()}
   const joke=hint.textContent;
   btn.click();
   if(hint.textContent!==joke||focus11!=='care')throw Error('interrupted');
   return joke
  };
  const full=Array.from({length:5},batch);
  now+=3000;
  for(let i=0;i<4;i++)document.querySelector('.model8').click();
  const pet=hint.textContent;
  delete performance.now;return {full,pet}
 });
 assert.deepEqual(result.full.sort(),banks[1].full.sort());
 assert(banks[1].love.includes(result.pet));
 const issues=await p.evaluate(async()=>(await axe.run('#view')).violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>v.id));
 assert.deepEqual(issues,[]);assert.deepEqual(errors,[]);
 console.log('PASS 8 layouts, refusal, missing bed, axe');
 }finally{await b.close();server.kill()}
})()
