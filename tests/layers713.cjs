const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python3',['-m','http.server','8886','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 await new Promise(r=>setTimeout(r,700));
 const engine=process.env.WK?webkit:chromium;
 const b=await engine.launch(engine===webkit?{}:{executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:393,height:798}});
 await p.goto('http://127.0.0.1:8886');
 const result=await p.evaluate(async()=>{
  pick6(0);tick8(0,0);open11('menu');
  const box=document.createElement('div');document.body.append(box);
  box.style.cssText='position:fixed;left:0;top:0;width:300px;height:326px';
  const cache=new Map(),layers={cape:'scarf',vest:'vest',mantle:'mantle',hat:'hat',horn:'horn'};
  async function pixels(src){
   if(cache.has(src))return cache.get(src);
   const img=new Image();img.src=src;await img.decode();
   const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=img.width;c.height=img.height;
   ctx.drawImage(img,0,0);const data=ctx.getImageData(0,0,c.width,c.height).data;
   const alpha=(x,y)=>data[4*(Math.floor(y)*c.width+Math.floor(x))+3]||0;
   cache.set(src,alpha);return alpha
  }
  let tests=0,sets=0,worst=0,bad=0,items=0,example=null;
  for(let type=0;type<6;type++){
   for(let outfit=0;outfit<4;outfit++){
    box.innerHTML=dragon8(type,false,{outfit});
    for(const key of ['paws','vest','wing'])if(!box.querySelector('[data-layer='+key+']'))throw Error('outfit '+outfit+' '+key);
    sets++
   }
   for(let wing=0;wing<12;wing++){
    const masks={};
    const draw=gear=>{
     box.innerHTML=dragon8(type,false,{wing,...gear});
     return box.querySelector('svg')
    };
    const base=draw({}),joint=base.querySelector('[data-layer=wing]'),tip=joint.querySelector('[data-elbow]');
    const bitmap=tip.querySelector('image'),read=await pixels(bitmap.getAttribute('href'));
    const [u,v]=mount712[wing],ref=new Image();ref.src=bitmap.getAttribute('href');await ref.decode();
    if(read(u*ref.width,v*ref.height)<150)throw Error('transparent wing root');
    const [sx,sy]=shoulder712[type],skin=new Image();skin.src='assets/sprites/'+types6[type]+'.webp';await skin.decode();
    if((await pixels(skin.src))(sx*skin.width/300,sy*skin.height/300)<150)throw Error('outside torso');
    // Eleven samples along the textured ridge, from scapula to the wing root.
    const probes=[-12,0,10].map(angle=>{
     const m=joint.getScreenCTM().rotate(angle);
     return Array.from({length:11},(_,n)=>new DOMPoint(1+n,-2-.65*n).matrixTransform(m))
    });
    for(let skin=0;skin<skins12.length;skin++){
     const svg=draw({skin});
     const tint=svg.querySelector('[data-layer=body]').getAttribute('filter');
     if(svg.querySelector('[data-shoulder]').getAttribute('filter')!==tint||!!tint!==!!skin)throw Error('skin '+skin);
    }
    for(const [key,name] of Object.entries(layers)){
     masks[key]=[];
     for(let i=0;i<cuts12[key].count;i++){
      const svg=draw({[key]:i}),art=svg.querySelector('[data-layer='+name+'] svg[data-art]');
      if(!art||!(svg.querySelector('[data-layer=wing]').compareDocumentPosition(art)&4))throw Error(key+i);
      const alpha=await pixels(art.querySelector('image').getAttribute('href'));
      const inv=art.getScreenCTM().inverse(),r=art.viewBox.baseVal;
      const samples=probes.map(points=>{
      let bits=0;
      points.forEach((point,j)=>{
       const {x,y}=point.matrixTransform(inv);
       if(x>=r.x&&x<r.x+r.width&&y>=r.y&&y<r.y+r.height&&alpha(x,y)>130)bits|=1<<j
      });
      if((key==='hat'||key==='horn')&&bits)throw Error('headgear covers shoulder');
      return bits});masks[key].push(samples);items++
     }
    }
    for(let i=0;i<12;i++){
     const svg=draw({premium:i});
     if(!svg.querySelector('[data-premium="'+Math.floor(i/3)+'"]'))throw Error('premium '+i);
     for(const image of svg.querySelectorAll('[data-premium] image'))await pixels(image.getAttribute('href'));
     items++
    }
    for(const a of masks.cape)for(const b of masks.vest)for(const c of masks.mantle)for(let k=0;k<3;k++){
     const n=(a[k]|b[k]|c[k]).toString(2).replaceAll('0','').length;
     if(n>worst){worst=n;example=[type,wing,k,a[k],b[k],c[k]]}
     if(n>=11)bad++;
     tests++
    }
   }
  }
  return {tests,items,sets,worst,bad,example}
 });
 console.log(engine.name(),result);assert.equal(result.bad,0)
 }finally{await b.close()}
})().finally(()=>server.kill())
