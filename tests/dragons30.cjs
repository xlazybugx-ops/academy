const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8889'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8889');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 for(let t=0;t<6;t++){
  await p.evaluate(async t=>{
   db.pet6.type=t;db.pet6.style63={};home64();
   const img=new Image();img.src='assets/sprites/'+types6[t]+'.webp';await img.decode();
   if(img.width!==1024||img.height!==1024)throw Error('sprite size');
   const c=document.createElement('canvas');c.width=c.height=200;
   const g=c.getContext('2d');g.drawImage(img,0,0,200,200);
   if(g.getImageData(141,90,1,1).data[3])throw Error('baked wing');
   for(const [x,y] of [[61,65],[59,100],[61,117],[76,54]]){
    if(g.getImageData(x,y,1,1).data[3]<245)throw Error([t,x,y]);
   }
  },t);
  assert.equal(await p.locator('.model8 [data-layer]').count(),1);
  await p.evaluate(()=>category11('horn'));
  const shapes=new Set();
  for(let i=0;i<10;i++){
   const layers=await p.locator('.model8 [data-layer]').evaluateAll(nodes=>nodes.map(n=>n.dataset.layer));
   assert.deepEqual(layers,['horn-back','body','horn']);
   shapes.add(await p.locator('[data-layer=horn] [data-art]').first().getAttribute('data-art'));
   await p.getByRole('button',{name:'Следующий вариант',exact:true}).click();
  }
  assert.equal(shapes.size,10);
 }
 await p.evaluate(()=>{dress8('horn',0);room9().chain=true;room9().skin12=1;premium23().worn={2:6};open11('jewels12')});
 const before=await p.evaluate(()=>JSON.stringify([balance(),db.pet6.owned63,room9().skin12]));
 await p.getByRole('button',{name:'Снять всё'}).click();await p.reload();
 assert.equal(await p.locator('.model8 [data-layer=horn],.model8 [data-premium],.model8 [data-layer=necklace]').count(),0);
 assert.equal(await p.evaluate(()=>JSON.stringify([balance(),db.pet6.owned63,room9().skin12])),before);
 assert.deepEqual(errors,[]);console.log('PASS 6 bases, 60 horn previews, removal and persistence');
 }finally{await b.close()}
})().finally(()=>server.kill());
