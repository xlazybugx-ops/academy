const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8881'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8881');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64();const m=room9();m.gems=30;m.bought.plant=true;m.placed.plant=true;save();open11('furniture')});
 const before=await p.evaluate(()=>JSON.stringify(db));
 await p.getByRole('button',{name:'Магазин',exact:true}).click();await p.getByLabel('Категория').selectOption('showcase');
 assert(await p.locator('.case31').isVisible());
 assert.equal(await p.evaluate(()=>JSON.stringify(db)),before);
 await p.getByRole('button',{name:/Купить за 10/}).click();
 assert(await p.evaluate(()=>room9().placed.plant&&!room9().placed.showcase));
 await p.getByRole('button',{name:'К своим вещам'}).click();await p.getByRole('button',{name:'Поставить'}).click();
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>{const m=room9();return [m.gems,m.bought.plant,m.placed.plant,m.placed.showcase]}),[20,true,false,true]);
 for(const [width,height] of [[390,844],[320,568],[667,375],[1180,820],[844,390],[768,1024]]){
  await p.setViewportSize({width,height});
  await p.evaluate(()=>{
   for(const id of beds29)for(let t=-1;t<=8;t++){
    const m=room9();m.placed={[id]:true,picture:true,lamp:true,showcase:true,rug:true};roomDesign24().theme=t;open11('home');
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    const box=rect('.space9'),bed=rect('.bed9'),pic=rect('.picture9'),cab=rect('.case31'),dock=rect('.dock27');
    const old=Math.min(box.width*(innerWidth>innerHeight?.58:1)*.47,box.height*.50);
    if(Math.abs(bed.width-old*1.3)>.1||bed.bottom>dock.top+1||pic.bottom>cab.top||cab.right>bed.left+1||Math.abs(pic.x+pic.width/2-box.x-Math.max(.23*box.width,Math.min(.32*box.width,.34*box.width-.035*box.height)))>1)throw Error(JSON.stringify({id,t,box,bed,pic,cab,dock}));
   }
  });
  await p.locator('.model8').click();
 }
 assert.deepEqual(errors,[]);console.log('PASS 360 layouts, +30% width, frame and showcase, preview, purchase, reload');
 }finally{await b.close()}
})().finally(()=>server.kill());
