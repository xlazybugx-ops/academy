// Check actual GPU output rather than the visibility of the surrounding SVG.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const server=require('child_process').spawn('python3',['-m','http.server','8871','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:375,height:667}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8871/');
  await p.evaluate(()=>{pick6(0);tick8(0,0);go62('parents');parent=true;studio64()});
  await p.click('#pause64');
  for(let i=0;i<6;i++){
   await p.selectOption('#type64',{index:i});
   await p.waitForFunction(()=>document.querySelector('#studio64 [data-fallback]')?.style.display==='none',null,{timeout:5000});
   const result=await p.evaluate(()=>{
    const canvas=document.querySelector('#studio64 canvas'),gl=canvas.getContext('webgl'),w=canvas.width,h=canvas.height;
    const rgba=new Uint8Array(w*h*4),seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
    function components(){
     gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,rgba);seen.fill(0);
     const sizes=[];
     for(let i=0;i<w*h;i++){
      if(seen[i]||rgba[i*4+3]<90)continue;
      let start=0,end=1;seen[i]=1;queue[0]=i;
      while(start<end){
       const a=queue[start++];
       for(const n of [a-1,a+1,a-w,a+w]){
        if(n<0||n>=seen.length||seen[n]||rgba[n*4+3]<90)continue;
        seen[n]=1;queue[end++]=n
       }
      }
      if(end>150)sizes.push(end)
     }
     return sizes.sort((a,b)=>b-a)
    }
    const areas=[];
    for(const angle of [-3,0,3]){
     for(let j=3;j<=9;j++){
      const b=document.querySelector('#bone64'),a=document.querySelector('#angle64');
      b.selectedIndex=j;b.onchange();a.value=angle;a.dispatchEvent(new Event('input'))
     }
     areas.push(components())
    }
    return areas
   });
   console.log(i,result);
   for(const a of result){assert(a[0]>35000);assert.equal(a.length,1)}
  }
  await p.click('#close64');await p.waitForSelector('#studio64',{state:'detached'});
  await p.evaluate(async()=>{
   parent=false;
   for(let i=0;i<100;i++){
    home64();await Promise.resolve();open11('menu');await Promise.resolve()
   }
   home64()
  });
  await p.waitForSelector('canvas');assert.equal(await p.locator('canvas').count(),1);
  assert.deepEqual(errors,[]);console.log('PASS 18 connected silhouettes and 100 round trips')
 }finally{await b.close()}
})().finally(()=>server.kill())
