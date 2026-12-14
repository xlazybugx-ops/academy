const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {spawn}=require('node:child_process');
(async()=>{
 const s=spawn('python',['-m','http.server','8837'],{stdio:'ignore'});
 const engine=process.env.BROWSER==='webkit'?webkit:chromium;
 let b;
 fs.mkdirSync('qa-games13',{recursive:true});const errors=[];
 try{
 b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(5000);
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.goto('http://127.0.0.1:8837/');await p.evaluate(()=>{pick6(0);tick8(0,0);go62('games')});
 const cell=j=>p.locator('[data-cell="'+j+'"]');
 async function guard(){await p.evaluate(()=>{window.root13=document.getElementById('trial13');window.panel13=document.querySelector('.panel7');window.buttons13=[...document.querySelectorAll('[data-cell]')];window.shellChanges13=0;window.globalRenders13=0;const actualRender=render;render=function(){globalRenders13++;return actualRender()};window.observer13=new MutationObserver(list=>{shellChanges13+=list.length});observer13.observe(document.getElementById('view'),{childList:true});observer13.observe(panel13,{childList:true})})}
 async function stable(){assert.deepEqual(await p.evaluate(()=>({root:root13===document.getElementById('trial13'),panel:panel13===document.querySelector('.panel7'),buttons:buttons13.every((b,i)=>b===document.querySelectorAll('[data-cell]')[i]),renders:globalRenders13,changes:shellChanges13})),{root:true,panel:true,buttons:true,renders:0,changes:0});await p.evaluate(()=>observer13.disconnect())}
 async function begin(i){await p.evaluate(i=>Trials7.start(i),i);await p.waitForTimeout(20);await guard()}
 async function won(){assert(await p.locator('#trial13').evaluate(e=>e.classList.contains('won13')));await stable()}
 const startGems=await p.evaluate(()=>room9().gems);
 // Memory: uncover every pair, preserving DOM and keyboard focus even for matched cards.
 await begin(0);let known={},matched=new Set();
 while(matched.size<8){
  let first=[0,1,2,3,4,5,6,7].find(j=>!matched.has(j));
  let target=known[first]&&Object.keys(known).map(Number).find(j=>j!==first&&!matched.has(j)&&known[j]===known[first]);
  await cell(first).tap();known[first]=await cell(first).getAttribute('data-face');
  let second=target??[0,1,2,3,4,5,6,7].find(j=>j!==first&&!matched.has(j)&&(!known[j]||known[j]===known[first]));
  if(second==null)second=[0,1,2,3,4,5,6,7].find(j=>j!==first&&!matched.has(j));
  await cell(second).tap();known[second]=await cell(second).getAttribute('data-face');
  if(known[first]===known[second]){matched.add(first);matched.add(second)}else await p.waitForTimeout(950)
 }
 await won();
 // Number sequences and multiplication are solved from the visible question.
 for(const i of [1,4]){
  await begin(i);const nums=(await p.locator('.question13').innerText()).match(/\d+/g).map(Number),answer=i===1?nums[2]+nums[1]-nums[0]:nums[0]*nums[1];
  const wrong=await p.locator('[data-cell]').evaluateAll((bs,a)=>bs.findIndex(b=>Number(b.dataset.face)!==a),answer);await cell(wrong).tap();
  assert.equal(await p.locator('#trial13').evaluate(e=>e.classList.contains('won13')),false);
  await p.getByRole('button',{name:String(answer),exact:true}).tap();await won()
 }
 await begin(2);for(const j of [4,8,12,13,14,15])await cell(j).tap();await won();
 await begin(3);await p.getByRole('button',{name:'Луна',exact:true}).tap();await won();
 await begin(5);const clue=await p.locator('.question13').innerText(),word={'Крылатый сказочный герой':'ДРАКОН','Место, где учатся':'ШКОЛА','Её читают':'КНИГА','Сияет ночью':'ЗВЕЗДА'}[clue];
 for(const char of word){const index=await p.locator('[data-cell]').evaluateAll((bs,char)=>bs.findIndex(b=>b.dataset.face===char&&b.getAttribute('aria-disabled')==='false'),char);await cell(index).tap()}
 await won();
 await begin(6);const cards=await p.locator('[data-cell]').evaluateAll(bs=>bs.map(b=>b.dataset.face));for(const [a,b] of [['bee','honey'],['cow','milk'],['tree','apple']]){await cell(cards.indexOf(a)).tap();await cell(cards.indexOf(b)).tap()}await won();
 await begin(7);const sequence=[];await p.evaluate(()=>{window.flashes13=[];window.flashObserver13=new MutationObserver(()=>{const el=document.querySelector('.lit13');if(el){let n=Number(el.dataset.cell);if(flashes13.at(-1)?.time!==performance.now()){flashes13.push({n,time:performance.now()})}}});flashObserver13.observe(document.querySelector('.board13'),{subtree:true,attributes:true,attributeFilter:['class']})});
 await p.getByRole('button',{name:'Показать порядок',exact:true}).tap();await p.waitForTimeout(3700);
 const seq=await p.evaluate(()=>{flashObserver13.disconnect();return flashes13.map(x=>x.n)});
 assert.equal(seq.length,4);for(const j of seq)await cell(j).tap();await won();
 assert.equal(await p.evaluate(()=>room9().gems),startGems+40);await p.evaluate(()=>{for(let j=0;j<16;j++)Trials7.choose(j)});assert.equal(await p.evaluate(()=>room9().gems),startGems+40);
 await p.reload();assert.equal(await p.evaluate(()=>room9().gems),startGems+40);
 // Delayed mismatch and sequence callbacks cannot affect the next round or revive an exited one.
 await p.evaluate(()=>{go62('games');Trials7.start(6)});
 const visible=await p.locator('[data-cell]').evaluateAll(bs=>bs.map(b=>b.dataset.face));await cell(visible.indexOf('bee')).tap();await cell(visible.indexOf('cow')).tap();
 await p.evaluate(()=>Trials7.start(2));const serial=await p.locator('#trial13').getAttribute('data-serial');await p.waitForTimeout(1000);assert.equal(await p.locator('#trial13').getAttribute('data-serial'),serial);
 await p.evaluate(()=>{Trials7.start(7);Trials7.watch();Trials7.exit()});await p.waitForTimeout(1000);assert.equal(await p.locator('#trial13').count(),0);assert(await p.locator('.hall13').isVisible());
 // All boards must stay within the viewport and retain positions after a move.
 for(const [w,h] of [[375,667],[390,844],[667,375],[844,390],[1180,820]]){
  await p.setViewportSize({width:w,height:h});await p.evaluate(()=>{go62('games');Trials7.exit()});await p.screenshot({path:'qa-games13/hall-'+w+'.png'});
  for(let i=0;i<8;i++){
   await p.evaluate(i=>Trials7.start(i),i);await p.waitForTimeout(40);
   const issues=await p.evaluate(()=>{let r=document.querySelector('#trial13');return [...r.querySelectorAll('.board13,.cell13,.buttons13')].map(e=>{let b=e.getBoundingClientRect();return b.left>=-1&&b.right<=innerWidth+1&&b.top>=-1&&b.bottom<=innerHeight+1&&b.width>=43&&b.height>=43}).filter(v=>!v)});
   assert.deepEqual(issues,[],w+' game '+i);
   if(w>h){const bounds=await p.evaluate(()=>({challenge:document.querySelector('.challenge13').getBoundingClientRect().bottom,footer:document.querySelector('.foot13').getBoundingClientRect().top}));assert(bounds.challenge<=bounds.footer+1,w+' overlapping controls game '+i)}
   const before=await cell(0).boundingBox();await cell(0).focus();await p.evaluate(()=>Trials7.choose(0));assert.equal(await cell(0).evaluate(e=>document.activeElement===e),true);assert.deepEqual(await cell(0).boundingBox(),before);
   await p.screenshot({path:'qa-games13/'+w+'-game'+i+'.png'})
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS '+(process.env.BROWSER||'chromium')+': all 8 games, 40 crystals, duplicate guard, stable DOM/focus, timers, 5 viewport sizes');
 }finally{if(b)await b.close();s.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
