const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8953'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:"no-preference"}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8953');
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await tap('Выбрать этого дракона');
 await p.evaluate(()=>{window.wallet=document.querySelector('.wallet10')});
 for(let i=1;i<=3;i++){
  await tap('Я сделал это');
  await p.waitForTimeout(230);
  assert.equal(await p.locator('.drop37').count(),1);
  assert.equal(await p.evaluate(()=>balance()),i);
  assert.equal(await p.evaluate(()=>focus11),i===3?'home':'morning');
  if(i<3)assert(await p.evaluate(()=>wallet===document.querySelector('.wallet10')));
  if(i===1)await p.screenshot({path:'/tmp/coin53.png'});
  await p.waitForTimeout(1150)
 }
 await p.evaluate(()=>open11('quests',0));
 await tap('Забрать награду');await p.waitForTimeout(200);
 assert.equal(await p.locator('.drop37').count(),5);
 assert.equal(await p.evaluate(()=>focus11),'quests');
 await p.waitForTimeout(1200);
 await p.evaluate(()=>{grant26('cap',15);db.pet6.meal8=today;open11('quests',1)});
 await p.waitForTimeout(1400);await tap('Отметить выполнение');
 assert((await p.locator('.card11').innerText()).includes('Лимит кристаллов достигнут'));
 assert.equal(await p.locator('.collect37').count(),0);
 await p.setViewportSize({width:568,height:320});
 await p.evaluate(()=>open11('evening'));
 await tap('Я сделал это');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/eve53.png'});
 assert.equal(await p.evaluate(()=>focus11),'evening');
 assert.deepEqual(errors,[]);console.log('PASS stable wallet, coin, quest, zero payout, evening')
 }finally{await b.close()}
})().finally(()=>server.kill())
