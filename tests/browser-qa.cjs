const {chromium,webkit}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const serve=()=>spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
let server=serve();
// WebKit can reject reload before the service worker when Playwright forces offline.
// Stop the origin itself and require all the same navigation and image assertions.
async function disconnect(name,context,off){
 if(name!=='webkit')return context.setOffline(off);
 if(off){
  await new Promise(resolve=>{server.once('exit',resolve);server.kill()});
  await assert.rejects(fetch('http://127.0.0.1:8765/'))
 }else if(server.killed){
  server=serve();
  for(let n=0;n<40;n++){
   try{if((await fetch('http://127.0.0.1:8765/')).ok)return}catch{}
   await new Promise(r=>setTimeout(r,50))
  }
  throw Error('Origin did not restart')
 }
}
async function verifyRoom(page,room){
 const fitting=['wardrobe','shop'].includes(room);
 assert.equal(await page.locator('#view').getAttribute('data-room'),fitting?'home':room);
 if(fitting){
  assert.equal(await page.evaluate(()=>focus11),'wardrobe-menu');
  assert.equal(await page.evaluate(()=>shelf32?.shop),room==='shop');
  assert(await page.locator('.tabs32').isVisible());
 }
 if(room==='parents')assert(await page.locator('.page41').isVisible());
}
const rooms=['home','study','main','games','nest','food','wardrobe','shop','console','parents'];
(async()=>{fs.mkdirSync('qa-output',{recursive:true});await new Promise(r=>setTimeout(r,1200));let failures=[];
for(const [name,engine] of Object.entries(process.env.CHROME?{chromium}:{chromium,webkit})){
 const browser=await engine.launch(name==='chromium'&&process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
 try{for(const [width,height] of [[667,375],[932,430],[1180,820],[390,844]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true});let errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().includes('127.0.0.1'))errors.push(r.status()+' '+r.url())});
 try{await page.goto('http://127.0.0.1:8765/');await page.waitForSelector('.hud7');
 await page.evaluate(()=>{if(db.pet6.type===null)pick6(0);home64()});
 for(const room of rooms){try{await page.evaluate(r=>go62(r),room);await page.waitForTimeout(100);await verifyRoom(page,room);assert.equal(await page.locator(room==='parents'?'.nav41':'.hud7').count(),1);assert(await page.locator('#view').isVisible());const geometry=await page.evaluate(()=>{const v=document.querySelector('#view'),r=v.getBoundingClientRect(),hud=v.querySelector('.hud7,.nav41'),h=hud.getBoundingClientRect(),panel=v.querySelector('.panel7');return {view:r.width>0&&r.height>0&&r.left>=-2&&r.right<=innerWidth+2&&r.bottom<=innerHeight+2,hud:h.left>=-2&&h.right<=innerWidth+2&&h.bottom<=innerHeight+2,panel:!panel||(panel.clientHeight>0&&panel.clientWidth>0),hotspots:[...v.querySelectorAll('.hot62')].every(b=>{let q=b.getBoundingClientRect();return q.width>=24&&q.height>=24&&q.left>=-2&&q.right<=innerWidth+2&&q.bottom<=innerHeight+2})}});assert.deepEqual(geometry,{view:true,hud:true,panel:true,hotspots:true});await page.waitForTimeout(200);await page.screenshot({path:'qa-output/'+name+'-'+width+'-'+room+'.png'});if(await page.locator('.panorama7').count()){await page.locator('.panorama7').tap({timeout:2000});await page.locator('.target7').waitFor({state:'visible',timeout:1500});await page.locator('.target7').tap({timeout:2000});await page.locator('.panel7').waitFor({state:'visible',timeout:1500})}const bad=await page.locator('#view img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src));assert.deepEqual(bad,[]);}catch(e){failures.push(name+' '+width+' '+room+': '+e.message)}}
 await page.evaluate(()=>home64());
 for(const [label,target] of [['Мои дела','tasks'],['Одежда','wardrobe-menu'],['Комната','furniture'],['Квесты','quests']]){
 try{await page.evaluate(()=>{if(db.pet6.type===null)pick6(0);home64()});await page.getByRole('button',{name:'Меню',exact:true}).click();await page.getByRole('button',{name:label,exact:true}).click({timeout:3000});assert.equal(await page.evaluate(()=>focus11),target);await page.getByRole('button',{name:'Домой',exact:true}).click();assert.equal(await page.evaluate(()=>focus11),'home')}catch(e){failures.push(name+' '+width+' object '+label+': '+e.message)}
 }
 try{await page.evaluate(()=>{home64();go62('games');Trials7.start(0)});await page.locator('.hud7 .door7').first().click();assert.equal(await page.locator('#view').getAttribute('data-room'),'games');assert.equal(await page.evaluate(()=>Trials7.active()),false);await page.locator('.hud7 .door7').first().click();assert.equal(await page.locator('#view').getAttribute('data-room'),'home')}catch(e){failures.push(name+' '+width+' nested back: '+e.message)}
 try{const before=await page.evaluate(()=>({coins:balance(),xp:earned(),pet:JSON.stringify(db.pet6)}));await page.reload();await page.waitForSelector('.hud7');assert.deepEqual(await page.evaluate(()=>({coins:balance(),xp:earned(),pet:JSON.stringify(db.pet6)})),before)}catch(e){failures.push(name+' '+width+' persistence: '+e.message)}
 try{const result=await page.evaluate(()=>{let original=db;db=JSON.parse(JSON.stringify(db));try{db.ledger62={openingXP:0,openingCoins:100,entries:{},purchaseOffset:db.purchases.length};db.gameCoins62={};db.pet6.owned={};db.pet6.equipped={};let start=balance(),gems=room9().gems;db.days={};db.economy26=undefined;awardTrial7();const unearned=room9().gems-gems;day(today).checks[0]=true;for(let i=0;i<7;i++)awardTrial7();let reward=room9().gems-gems;let cost=items6[0][2];buy6(0);buy6(0);let debit=start-balance();equip6(0);let equipped=db.pet6.equipped[items6[0][0]];let invalid=spend6('bad',-10);return {unearned,reward,debit,cost,equipped,invalid}}finally{db=original;save();render()}});assert.equal(result.unearned,0);assert.equal(result.reward,5);assert.equal(result.debit,result.cost);assert.equal(result.equipped,true);assert.equal(result.invalid,false)}catch(e){failures.push(name+' '+width+' economy: '+e.message)}
 try{const migration=await page.evaluate(()=>{let original=db;try{db=JSON.parse(JSON.stringify(db));delete db.ledger62;delete db.pet6;db.settings={pin:'1234'};initEconomy();initSix();journal62();return {pet:!!db.pet6.owned&&!!db.pet6.equipped,ledger:!!db.ledger62.entries,pin:db.settings.pin,base:db.settings.base,finite:Number.isFinite(balance())&&Number.isFinite(earned())}}finally{db=original;save();render()}});assert.deepEqual(migration,{pet:true,ledger:true,pin:'1234',base:30,finite:true})}catch(e){failures.push(name+' '+width+' migration: '+e.message)}
 try{const isolation=await page.evaluate(()=>{home64();let original=db;let before=JSON.stringify(db);parent=true;adminEnter62();let test=db;adminEnter62();let nested=db===test;db.pet6.fed+=99;awardTrial7();save();adminExit62();return {nested,restored:db===original,unchanged:JSON.stringify(db)===before,exited:!admin62&&!parent}});assert.deepEqual(isolation,{nested:true,restored:true,unchanged:true,exited:true})}catch(e){failures.push(name+' '+width+' test profile: '+e.message)}
 try{const pet=await page.evaluate(()=>{let original=db;try{db=JSON.parse(JSON.stringify(db));db.days={};db.ledger62={openingXP:0,openingCoins:100,entries:{},purchaseOffset:db.purchases.length};db.pet6.type=null;db.pet6.fed=0;db.pet6.colors={};db.pet6.activeDaysHigh7=0;pick6(0);let egg=age63();feed6(true);let blocked=db.pet6.fed===0&&balance()===100;db.pet6.activeDaysHigh7=1;let hatch=age63();feed6(false);feed6(true);let fed=db.pet6.fed;let foodCost=100-balance();color62(1);color62(0);color62(1);let colorCost=98-balance();color62(-1);let valid=db.pet6.type===1;return {egg,hatch,blocked,fed,foodCost,colorCost,valid}}finally{db=original;save();home64()}});assert.deepEqual(pet,{egg:0,hatch:1,blocked:true,fed:2,foodCost:2,colorCost:25,valid:true})}catch(e){failures.push(name+' '+width+' pet lifecycle: '+e.message)}
 try{const mission=await page.evaluate(()=>{let original=db,oldDate=date;try{db=JSON.parse(JSON.stringify(db));db.days={};db.ledger62={openingXP:0,openingCoins:0,entries:{},purchaseOffset:db.purchases.length};db.pet6.type=0;db.pet6.activeDaysHigh7=0;date=today;finish6(2);let blocked=balance()===0&&!day(date).checks[2];toggleHome(0,true);route6.find(r=>r.i===2).s.forEach((_,j)=>step6(2,j,true));finishQuest7(2);let first=balance(),hatch=age63(),done=day(date).checks[2];finish6(2);let duplicate=balance()===first;return {blocked,first,hatch,done,duplicate}}finally{db=original;date=oldDate;save();home64()}});assert.deepEqual(mission,{blocked:true,first:3,hatch:1,done:true,duplicate:true})}catch(e){failures.push(name+' '+width+' learning loop: '+e.message)}
 await page.evaluate(()=>home64());assert.equal(await page.locator('#view').getAttribute('data-room'),'home');await page.reload();await page.waitForSelector('.hud7');
 try{await page.evaluate(async()=>{await navigator.serviceWorker.ready});await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:15000});await disconnect(name,page.context(),true);await page.reload();await page.waitForSelector('.hud7',{timeout:10000});for(const room of rooms){await page.evaluate(r=>go62(r),room);await verifyRoom(page,room);await page.locator('#view img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())))} }catch(e){failures.push(name+' '+width+' offline: '+e.message)}finally{await disconnect(name,page.context(),false)}
 }catch(e){failures.push(name+' '+width+': '+e.message)}finally{failures.push(...errors.map(e=>name+' '+width+': '+e));await page.close()}
 }}finally{await browser.close()}
}fs.writeFileSync('qa-output/results.json',JSON.stringify({failures},null,2));assert.deepEqual(failures,[]);})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill());
