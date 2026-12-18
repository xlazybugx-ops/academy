const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8897'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8897');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.setViewportSize({width:390,height:844});
 for(let i=0;i<6;i++){
  await p.evaluate(i=>{
   db.pet6.type=i;db.pet6.style63={wing:7,horn:3,mantle:2,vest:1,cape:2};
   premium23().worn={3:9};const m=room9();m.skin12=1;m.chain=true;
   m.placed={[beds29[i]]:true};m.bought[beds29[i]]=true;save();home64()
  },i);
  const look=()=>p.evaluate(()=>JSON.stringify([db.pet6.style63,room9().chain,room9().skin12,premium23().worn]));
  const before=await look();
  await tap('Забота');await tap('Уложить спать');
  await p.locator('.sleep34').waitFor();
  await p.reload();
  assert.equal(await p.locator('.model8 svg').count(),0);
  assert.equal(await p.locator('.sleep34').getAttribute('src'),'assets/sleep/'+i+'.webp');
  await tap('Забота');assert.equal(await p.getByText('Уложить спать').count(),0);
  await tap('Разбудить');assert.equal(await look(),before);
  assert.equal(await p.locator('.model8 [data-layer=wing]').count(),1);
  assert.equal(await p.locator('.sleep34').count(),0);
 }
 for(const [width,height] of [[320,568],[390,844],[667,375],[1180,820]]){
  await p.setViewportSize({width,height});
  await p.evaluate(async()=>{
   for(const id of beds29)for(let t=0;t<6;t++){
    db.pet6.type=t;const m=room9();m.placed={[id]:true};m.sleep=true;open11('home');
    const img=document.querySelector('.sleep34');await img.decode();
    const r=img.getBoundingClientRect(),b=document.querySelector('.bed9').getBoundingClientRect();
    const pos=(r.bottom-b.top)/b.height;
    if(r.left<b.left||r.right>b.right||r.top<0||pos<.44||pos>.78)throw Error([id,t,pos,innerWidth]);
   }
  });
 }
 assert.deepEqual(errors,[]);console.log('PASS 144 placements and 6 sleep/wake cycles with reload');
 }finally{await b.close()}
})().finally(()=>server.kill())
