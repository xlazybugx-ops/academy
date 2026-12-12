const {chromium,webkit}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const server=spawn('python3',['-m','http.server','8765'],{stdio:'ignore'});
const rooms=['home','study','main','games','nest','food','wardrobe','shop','console','parents'];
(async()=>{fs.mkdirSync('qa-output',{recursive:true});await new Promise(r=>setTimeout(r,1200));let failures=[];
for(const [name,engine] of Object.entries({chromium,webkit})){
 const browser=await engine.launch();
 try{for(const [width,height] of [[667,375],[932,430],[1180,820]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true});let errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().includes('127.0.0.1'))errors.push(r.status()+' '+r.url())});
 try{await page.goto('http://127.0.0.1:8765/');await page.waitForSelector('.hud7');
 for(const room of rooms){try{await page.evaluate(r=>go62(r),room);await page.waitForTimeout(100);assert.equal(await page.locator('#view').getAttribute('data-room'),room);assert.equal(await page.locator('.hud7').count(),1);assert(await page.locator('#view').isVisible());await page.screenshot({path:'qa-output/'+name+'-'+width+'-'+room+'.png'});const bad=await page.locator('#view img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src));assert.deepEqual(bad,[]);}catch(e){failures.push(name+' '+width+' '+room+': '+e.message)}}
 await page.evaluate(()=>home64());
 for(const [label,target] of [['Обучение','study'],['Столовая','food'],['Гардероб','wardrobe'],['Лавка','shop'],['Гнездо','nest']]){
 try{await page.evaluate(()=>home64());await page.locator('.hot62[aria-label="'+label+'"]').click({timeout:3000});assert.equal(await page.locator('#view').getAttribute('data-room'),target);await page.locator('.hud7 .door7').first().click();assert.equal(await page.locator('#view').getAttribute('data-room'),'home')}catch(e){failures.push(name+' '+width+' object '+label+': '+e.message)}
 }
 try{await page.evaluate(()=>{home64();go62('games');Trials7.start(0)});await page.locator('.hud7 .door7').first().click();assert.equal(await page.locator('#view').getAttribute('data-room'),'games');assert.equal(await page.evaluate(()=>Trials7.active()),false);await page.locator('.hud7 .door7').first().click();assert.equal(await page.locator('#view').getAttribute('data-room'),'home')}catch(e){failures.push(name+' '+width+' nested back: '+e.message)}
 try{const before=await page.evaluate(()=>({coins:balance(),xp:earned(),pet:JSON.stringify(db.pet6)}));await page.reload();await page.waitForSelector('.hud7');assert.deepEqual(await page.evaluate(()=>({coins:balance(),xp:earned(),pet:JSON.stringify(db.pet6)})),before)}catch(e){failures.push(name+' '+width+' persistence: '+e.message)}
 await page.evaluate(()=>home64());assert.equal(await page.locator('#view').getAttribute('data-room'),'home');await page.reload();await page.waitForSelector('.hud7');
 }catch(e){failures.push(name+' '+width+': '+e.message)}finally{failures.push(...errors.map(e=>name+' '+width+': '+e));await page.close()}
 }}finally{await browser.close()}
}fs.writeFileSync('qa-output/results.json',JSON.stringify({failures},null,2));assert.deepEqual(failures,[]);})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill());
