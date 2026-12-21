const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python3',['-m','http.server','8887','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 await new Promise(r=>setTimeout(r,700));
 const engine=process.env.WK?webkit:chromium;
 const b=await engine.launch(engine===webkit?{}:{executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:393,height:798}});
 await p.goto('http://127.0.0.1:8887');
 const results=await p.evaluate(async()=>{
  pick6(0);tick8(0,0);open11('menu');
  const box=document.createElement('div');document.body.append(box);
  box.style.cssText='position:fixed;left:0;top:0;width:400px;height:434px';
  const cache=new Map();
  async function opaque(art){
   const image=art.querySelector('image'),href=image.getAttribute('href');
   if(!cache.has(href)){
    const img=new Image();img.src=href;await img.decode();
    const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=img.width;c.height=img.height;
    ctx.drawImage(img,0,0);cache.set(href,ctx.getImageData(0,0,c.width,c.height))
   }
   const pixels=cache.get(href),r=art.viewBox.baseVal;
   const mat=art.getScreenCTM(),m=mat.inverse();
   const corners=[0,1,2,3].map(i=>new DOMPoint(r.x+(i%2)*r.width,r.y+(i>>1)*r.height).matrixTransform(mat));
   const xs=corners.map(v=>v.x),ys=corners.map(v=>v.y);
   const bounds={left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys)};
   const set=new Set();
   for(let y=Math.floor(bounds.top);y<bounds.bottom;y++)for(let x=Math.floor(bounds.left);x<bounds.right;x++){
    const u=Math.floor(m.a*x+m.c*y+m.e),v=Math.floor(m.b*x+m.d*y+m.f);
    if(u<r.x||v<r.y||u>=r.x+r.width||v>=r.y+r.height)continue;
    if(pixels.data[4*(v*pixels.width+u)+3]>127)set.add(1024*y+x)
   }
   if(!set.size)throw Error('empty '+art.dataset.art);
   return set
  }
  let minVisible=1,least=[];let heads=0,chains=0,sets=0,worst=0,full=0;
  for(let type=0;type<6;type++){
   const render=(gear)=>{box.innerHTML=dragon8(type,false,gear);return box.querySelector('svg')};
   const halos=[];
   for(let i=6;i<9;i++)halos.push(await opaque(render({premium:i}).querySelector('[data-premium="2"] svg')));
   for(const kind of ['hat','horn'])for(let i=0;i<cuts12[kind].count;i++){
    const svg=render({[kind]:i}),head=await opaque(svg.querySelector('[data-layer='+kind+'] svg'));
    if(kind==='horn')await opaque(svg.querySelector('[data-layer=horn-back] svg'));
    for(const halo of halos){
     let covered=0;for(const k of halo)if(head.has(k))covered++;
     worst=Math.max(worst,covered/halo.size);heads++
    }
   }
   const clothes=async key=>{
    const tiles=[];
    for(let i=0;i<cuts12[key].count;i++)tiles.push(await opaque(render({[key]:i}).querySelector('[data-layer='+(key==='cape'?'scarf':key)+'] svg')));
    return tiles
   };
   const scarves=await clothes('cape'),vests=await clothes('vest');
   for(let outfit=0;outfit<4;outfit++)vests.push(await opaque(render({outfit}).querySelector('[data-layer=vest] svg')));
   for(let i=2;i<6;i++){
    room9().chain=true;box.innerHTML=dragon8(type,true,i===2?{}:{premium:i});
    const pendant=await opaque(box.querySelector('[data-layer=necklace] svg'));
    for(const scarf of scarves)for(const vest of vests){
     chains++;const ratio=[...pendant].filter(k=>!scarf.has(k)&&!vest.has(k)).length/pendant.size;if(!ratio)full++;if(ratio<minVisible){least=[type,i,scarves.indexOf(scarf),vests.indexOf(vest)];minVisible=ratio}
    }
   }
   for(let outfit=0;outfit<4;outfit++){
    const svg=render({outfit,premium:4});
    for(const art of svg.querySelectorAll('svg[data-art]'))await opaque(art);
    const order=[...svg.querySelectorAll('[data-layer]')].map(e=>e.dataset.layer);
    if(!['body','wing','necklace','vest','paws'].every((name,j)=>order[j]===name))throw Error(order);
    sets++
   }
  }
  return {heads,worst,chains,full,sets,minVisible,least}
 });
 console.log(engine.name(),results);assert.equal(results.full,0);assert(results.worst<1)
 }finally{await b.close()}
})().finally(()=>server.kill())
