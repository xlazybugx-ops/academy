const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8864'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8864');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const {PNG}=require('pngjs');
 const q=await b.newPage({viewport:{width:1200,height:217}});
 let total=0;
 for(const [key,n] of Object.entries({vest:11,mantle:11,cape:13,hat:10,horn:10,wing:12,outfit:4,premium:12})){
  const body=await p.evaluate(({key,n})=>{
   let html='';
   for(let i=-1;i<n;i++)for(let t=0;t<6;t++)
    html+='<div>'+dragon8(t,false,i<0?{}:{[key]:i})+'</div>';
   return html
  },{key,n});
  await q.setContent('<base href="http://127.0.0.1:8864/"><style>body{display:grid;grid-template-columns:repeat(6,200px);margin:0;background:#493757}div>svg{display:block;width:200px;height:217px}</style>'+body);
  const png=PNG.sync.read(await q.screenshot({fullPage:true}));
  await q.evaluate(()=>document.querySelectorAll('div>svg').forEach(svg=>{
   for(const node of [...svg.children])if(node.dataset.layer!=='body')node.remove()
  }));
  const bare=PNG.sync.read(await q.screenshot({fullPage:true}));
  const seen=new Set();
  for(let t=0;t<6;t++)for(let i=0;i<n;i++){
   let changed=0,hash=0;
   for(let y=0;y<217;y++)for(let x=0;x<200;x++){
    const a=4*(y*1200+t*200+x),d=a+4*(i+1)*217*1200;
    if(Math.abs(bare.data[d]-png.data[d])+Math.abs(bare.data[d+1]-png.data[d+1])+Math.abs(bare.data[d+2]-png.data[d+2])<24)continue;
    changed++;hash=(Math.imul(hash,31)+png.data.readUInt32LE(d))|0;
    if((key==="outfit"?x<81:true)&&["vest","mantle","cape","outfit"].includes(key))assert(y>98,'face '+[key,t,i,x,y]);
    if(['horn','hat'].includes(key))assert(y<74,'eye '+[key,t,i,x,y]);
   }
   assert(changed>25,'invisible '+[key,t,i,changed]);
   assert(!seen.has(t+':'+hash),'duplicate '+[key,t,i]);seen.add(t+':'+hash);total++;
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS',total,'rendered looks, visibility and protected face regions');
 }finally{await b.close()}
})().finally(()=>server.kill())
