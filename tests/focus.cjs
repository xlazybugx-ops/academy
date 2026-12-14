const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
(async()=>{
 const chrome=process.env.CHROME;
 const server=spawn('python',['-m','http.server','8830'],{stdio:'ignore'});
 const browser=await chromium.launch(chrome?{executablePath:chrome,args:['--no-sandbox']}:{});
 const errors=[];fs.mkdirSync('qa-focus',{recursive:true});
 try{
 for(const [width,height] of [[390,844],[667,375],[1180,820]]){
 const context=await browser.newContext({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'}),p=await context.newPage();
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.goto('http://127.0.0.1:8830/');
 const tap=async name=>p.getByRole('button',{name,exact:true}).tap();
 await tap('Выбрать этого дракона');
 assert.equal(await p.locator('.card11 h1').innerText(),'Заправить кровать');
 await p.screenshot({path:'qa-focus/'+width+'-task.png'});
 await tap('Я сделал это');assert.equal(await p.locator('.card11 h1').innerText(),'Дракон вылупился!');
 assert.equal(await p.evaluate(()=>balance()),1);
 await p.reload();assert.equal(await p.evaluate(()=>balance()),1);
 await p.evaluate(()=>open11('morning'));assert.equal(await p.locator('.card11 h1').innerText(),'Умыться и почистить зубы');
 await tap('Я сделал это');await tap('Продолжить');await tap('Я сделал это');await tap('Продолжить');
 assert.equal(await p.evaluate(()=>balance()),3);
 await p.evaluate(()=>open11('lesson'));
 await tap('Русский язык');await tap('Начать уроки');
 for(let stage=0;stage<5;stage++){
  let count=0;
  while(await p.getByRole('button',{name:'Сделано',exact:true}).count()){
    await tap('Сделано');if(++count>20)throw Error('lesson loop')
  }
  await tap('Забрать награду');assert.equal(await p.locator('.card11 h1').innerText(),'Этап пройден!');await tap('Продолжить')
 }
 assert.equal(await p.locator('.card11 h1').innerText(),'Уроки на сегодня готовы!');
 const expected=await p.evaluate(()=>balance());await p.evaluate(()=>lessonFinish11(2));assert.equal(await p.evaluate(()=>balance()),expected);
 const gemsBeforeQuest=await p.evaluate(()=>room9().gems);
 await p.evaluate(()=>{home64();show8('goals')});await tap('Забрать награду');await tap('Продолжить');
 assert.equal(await p.evaluate(()=>room9().gems),gemsBeforeQuest+5);await p.evaluate(()=>questDone11(0));assert.equal(await p.evaluate(()=>room9().gems),gemsBeforeQuest+5);
 await p.evaluate(()=>open11('furniture'));await tap('Купить и поставить · 5 крист.');
 assert.equal(await p.evaluate(()=>room9().placed.rug),true);
 await p.screenshot({path:'qa-focus/'+width+'-item.png'});
 await p.evaluate(()=>{open11('wardrobe-menu');category11('cape')});await tap('Надеть');assert.equal(await p.evaluate(()=>worn8('cape')),0);
 await p.evaluate(()=>{open11('home');go62('games');Trials7.start(4);for(let n=0;n<4;n++)Trials7.choose(n)});
 assert.equal(await p.evaluate(()=>room9().gems),gemsBeforeQuest+5);
 assert.equal(await p.locator('#view').evaluate(e=>e.classList.contains('focus11')),false);
 await p.evaluate(()=>home64());await p.reload();assert.equal(await p.evaluate(()=>worn8('cape')),0);
 for(const page of ['home','morning','evening','lesson','subjects','furniture','closet','quests','care','wardrobe-menu','menu','quarter']){
   await p.evaluate(page=>open11(page),page);
   const issues=await p.evaluate(()=>[...document.querySelectorAll('.paper8,.hud7,.list8')].filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>e.className));
   assert.deepEqual(issues,[],width+' '+page);
   if(['morning','furniture','closet','quests'].includes(page)){const primary=await p.locator('.primary11').boundingBox();assert(primary&&primary.y+primary.height<=height,width+' hidden action '+page)}
   if(['home','menu','closet'].includes(page))await p.screenshot({path:'qa-focus/'+width+'-'+page+'.png'})
 }
 await context.close()
 }
 assert.deepEqual(errors,[]);console.log('PASS 3 screen sizes, lessons, rewards, duplicates, purchases, reload, overflow');
 }finally{await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
