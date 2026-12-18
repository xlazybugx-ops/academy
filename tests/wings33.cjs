const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8893'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 const choose=value=>p.getByLabel('Категория',{exact:true}).selectOption(value);
 await p.goto('http://127.0.0.1:8893');
 await p.evaluate(()=>{pick6(0);tick8(0,0);journal62().openingCoins+=200;save();home64()});
 const stats=await p.evaluate(async()=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=400;
  const g=canvas.getContext('2d',{willReadFrequently:true});
  async function pixels(src,x=0,y=0,w=200,h=200){
   const img=new Image();img.src=src;await img.decode();
   g.clearRect(0,0,400,400);g.drawImage(img,x*2,y*2,w*2,h*2);
   return g.getImageData(0,0,400,400).data
  }
  let minimum=Infinity,checked=0;
  for(let t=0;t<6;t++){
   const body=await pixels('assets/sprites/'+types6[t]+'.webp');
   for(let y=44;y<114;y++)for(let x=123;x<197;x++)
    if(body[(y*800+x*2)*4+3]>16)throw Error('wing residue '+t);
   for(let i=0;i<12;i++){
    const div=document.createElement('div');div.innerHTML=dragon8(t,false,{wing:i});
    const img=div.querySelector('[data-layer=wing] image');
    if(!div.querySelector('[data-layer=body] + [data-layer=wing]'))throw Error("wing behind body");
    const [x,y,w,h]=['x','y','width','height'].map(a=>+img.getAttribute(a));
    if(x+w>200||y<0)throw Error('clipped');
    const wing=await pixels(img.getAttribute('href'),x,y,w,h);
    let common=0;
    for(let row=208;row<257;row++)for(let col=150;col<211;col++){
     const a=(row*400+col)*4+3;
     if(wing[a]>150&&body[a]>150)common++
    }
    if(common<20)throw Error('root '+[t,i,common]);
    minimum=Math.min(minimum,common);checked++;
    for(const k of ['hat','horn']){
     const art=dragon8(t,false,{wing:i,[k]:i%10,mantle:2,cape:0,vest:5,premium:9,skin:1});
     if(art.split('data-layer="wing"').length!==2||!art.includes('data-layer="'+k+'"'))throw Error('layers '+[t,i,k]);
    }
   }
   for(let s=0;s<4;s++)if(!dragon8(t,false,{outfit:s}).includes('data-wing="'+[5,1,10,0][s]+'"'))throw Error('season');
  }
  return {checked,minimum}
 });
 console.log(stats);
 const wing=()=>p.locator('.model8 [data-layer=wing]').count();
 await tap('Одежда');await tap('Магазин');await choose('wing');await tap('Следующий вариант');
 assert.equal(await wing(),1);await tap('Примерочная');assert.equal(await wing(),0);
 const coins=await p.evaluate(()=>balance());
 await tap('Магазин');await choose('wing');await tap('Следующий вариант');await tap('Купить за 15 мон.');
 await tap('В примерочную');assert.equal(await wing(),0);await tap('Надеть');await p.reload();
 assert.equal(await p.evaluate(()=>balance()),coins-15);
 assert.equal(await p.locator('.model8 [data-layer=wing]').getAttribute('data-wing'),'1');
 await p.evaluate(()=>{room9().placed={[beds29[0]]:true};room9().sleep=true;open11("home")});assert.equal(await wing(),0);assert.equal(await p.locator(".sleep34").count(),1);assert.equal(await p.locator(".quilt9").count(),1);
 await p.evaluate(()=>{room9().sleep=false;home64()});await tap('Одежда');await choose('wing');await tap('Снять');await p.reload();
 assert.equal(await wing(),0);assert.deepEqual(errors,[]);console.log('PASS wings');
 }finally{await b.close()}
})().finally(()=>server.kill())
