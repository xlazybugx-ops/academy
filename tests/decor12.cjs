const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {spawn}=require('node:child_process');
(async()=>{
 const s=spawn('python',['-m','http.server','8834'],{stdio:'ignore'});
 const engine=process.env.BROWSER==='webkit'?webkit:chromium;
 const b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
 const errors=[];fs.mkdirSync('qa-decor',{recursive:true});
 try{
 const p=await b.newPage({viewport:{width:1200,height:1480},reducedMotion:'reduce'});
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.goto('http://127.0.0.1:8834/');
 await p.evaluate(()=>{pick6(0);tick8(0,0);journal62().openingCoins+=1000;db.pet6.style63={};room9().chain=true;room9().gems=200;save()});
 const matrices=[['scarves',13,'cape'],['vests',11,'vest'],['cloaks',11,'mantle'],['skins',5,'skin'],['sets',4,'outfit'],['hats',10,'hat'],['horns',10,'horn'],['wings',10,'wing'],['collections',7,'collection']];
 for(const [name,count,key] of matrices){
  await p.setViewportSize({width:1200,height:count*245});
  await p.evaluate(([count,key])=>{
   document.getElementById('proof12')?.remove();const proof=document.createElement('div');proof.id='proof12';proof.style='position:fixed;inset:0;z-index:1000;background:#f3e5ce;display:grid;grid-template-columns:repeat(6,200px);grid-auto-rows:245px;overflow:auto';
   let html='';
   for(let i=0;i<count;i++)for(let t=0;t<6;t++){
    db.pet6.style63={cape:key==='cape'?i:0,vest:key==='vest'?i:['hat','horn'].includes(key)?2:null,mantle:key==='mantle'?i:key==='outfit'||['hat','horn'].includes(key)?0:null,hat:key==='hat'?i:null,horn:key==='horn'?i:null,wing:key==='wing'?i:['hat','horn'].includes(key)?1:null};room9().outfit=key==='outfit'?i:null;
    if(key==='collection')db.pet6.style63={cape:6+i,vest:4+i,mantle:4+i,hat:3+i,wing:3+i};
    html+='<article style="text-align:center;min-height:0;padding:8px;font:14px system-ui;background:url(assets/rooms/attic.webp) center/cover"><div style="height:213px">'+dragon8(t,true,key==='skin'?{skin:i}:{})+'</div><b style="background:#fff5d9;color:#432a3b">'+typeNames6[t]+' · '+(i+1)+'</b></article>'
   }
   proof.innerHTML=html;proof.querySelectorAll('svg').forEach(e=>e.style='width:100%;height:100%');document.body.append(proof)
  },[count,key]);
  await p.waitForTimeout(140);await p.screenshot({path:'qa-decor/'+name+'.png'});
  const invalid=await p.evaluate(()=>[...document.querySelectorAll('#proof12 *')].filter(e=>[...e.attributes].some(a=>/NaN|undefined/.test(a.value))).map(e=>e.outerHTML.slice(0,120)));
  assert.deepEqual(invalid,[],name);
  const missing=await p.evaluate(()=>[...document.querySelectorAll('#proof12 [fill]')].filter(e=>e.getAttribute('fill').startsWith('url(#')).map(e=>{let id=e.getAttribute('fill').slice(5,-1);return e.closest('svg').querySelector('[id="'+id+'"]')?null:id}).filter(Boolean));assert.deepEqual(missing,[],name);
 }
 await p.evaluate(()=>{document.getElementById('proof12').remove();db.pet6.style63={};room9().chain=false;home64()});
 assert(await p.evaluate(()=>{db.pet6.style63={hat:0};const horn=dragon8(0,true,{horn:6});db.pet6.style63={horn:0};const crown=dragon8(0,true,{hat:6});db.pet6.style63={};return horn.includes('data-layer="horn"')&&!horn.includes('data-layer="hat"')&&crown.includes('data-layer="hat"')&&!crown.includes('data-layer="horn"')}));
 let start=await p.evaluate(()=>balance());
 await p.evaluate(()=>{dress8('cape',5);dress8('cape',5);dress8('cape',5)});assert.equal(start-await p.evaluate(()=>balance()),25);
 await p.evaluate(()=>{dress8('vest',0);dress8('mantle',0);skinChoose12(1);skinChoose12(1)});assert.equal(start-await p.evaluate(()=>balance()),75);
 await p.reload();assert.deepEqual(await p.evaluate(()=>[worn8('cape'),worn8('vest'),worn8('mantle'),room9().skin12]),[5,0,0,1]);
 await p.evaluate(()=>{dress8('hat',0);dress8('horn',0)});assert.equal(await p.evaluate(()=>worn8('hat')),null);
 await p.evaluate(()=>{room9().sets[1]=true;set9(1)});assert.equal(await p.evaluate(()=>worn8('vest')),null);
 await p.evaluate(()=>dress8('vest',1));assert.equal(await p.evaluate(()=>room9().outfit),null);
 for(const [width,height] of [[390,844],[667,375],[1180,820]]){
  await p.setViewportSize({width,height});
  await p.evaluate(()=>{for(const id of Object.keys(furniture9))if(!room9().placed[id])furnish9(id);for(const id of ['shelf','fountain','ball','crystals'])db.pet6.equipped[id]=true;room9().chain=true;room9().sleep=false;home64()});
  await p.waitForTimeout(80);await p.screenshot({path:'qa-decor/room-'+width+'.png'});
  const visible=await p.evaluate(()=>[...document.querySelectorAll('.space9 .model8,.space9 .bed9,.space9 .rug9,.space9 .tree9,.space9 .extra10,.space9 .lamp9,.space9 .picture9')].map(e=>{const b=e.getBoundingClientRect(),r=e.closest('.space9').getBoundingClientRect();return b.width>0&&b.height>0&&b.left>=r.left-1&&b.right<=r.right+1&&b.top>=r.top-1&&b.bottom<=r.bottom+1}));assert(visible.every(Boolean));
  await p.evaluate(()=>sleep9());await p.waitForTimeout(80);await p.screenshot({path:'qa-decor/sleep-'+width+'.png'});
  assert(await p.locator('.quilt9').isVisible());assert(await p.locator('.night9').count());
  await p.evaluate(()=>category11('cape'));assert.equal(await p.locator('.preview11 [data-layer="sleep-mask"]').count(),0);assert(await p.evaluate(()=>room9().sleep));await p.evaluate(()=>{sleep9();category11('cape')});await p.screenshot({path:'qa-decor/fitting-'+width+'.png'});
  const cta=await p.locator('.primary11').boundingBox();assert(cta.y+cta.height<=height);
 }
 assert.deepEqual(errors,[]);console.log('PASS 486 model combinations, layering, purchases, persistence, full room and sleep at 3 viewport sizes');
 }finally{await b.close();s.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
