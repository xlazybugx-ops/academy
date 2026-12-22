// Bind coordinates are in the same 300 x 300 space as portraits63.
const Rig64=(()=>{
 const tails=[
 [[167,237],[186,247],[204,258],[221,261],[239,254],[254,240],[250,217],[267,198]],
 [[166,239],[189,250],[205,257],[224,258],[240,254],[251,246],[257,232],[263,213]],
 [[168,237],[187,245],[207,255],[226,259],[249,253],[258,234],[250,213],[223,199]],
 [[165,226],[186,228],[210,232],[235,242],[244,254],[233,265],[209,268],[180,275]],
 [[161,227],[179,231],[205,231],[234,235],[251,245],[248,258],[219,265],[174,272]],
 [[164,245],[183,251],[205,260],[228,261],[245,254],[252,244],[247,232],[232,218]]
 ];
 const N=60,S=N+1,rad=Math.PI/180,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const uv=[],idx=[];
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  uv.push(i/N,j/N);let k=j*S+i;
  if(i<N&&j<N)idx.push(k,k+1,k+S,k+S,k+1,k+S+1)
 }
 // The seated three-quarter pose exposes two forelegs and one hind leg.
 function leg(x,y,mx,my,px,py){
  const upper=Math.hypot(mx-x,my-y),lower=Math.hypot(px-mx,py-my);
  const sign=Math.sign((px-x)*(my-y)-(py-y)*(mx-x))||1;
  return {x,y,mx,my,px,py,upper,lower,solve(breath,lift){
   const X=x,Y=y+breath,tx=px-6*lift,ty=py-5*lift;
   const d=Math.hypot(tx-X,ty-Y),ux=(tx-X)/d,uy=(ty-Y)/d;
   const along=(d*d+upper*upper-lower*lower)/(2*d);
   const h=Math.sqrt(Math.max(0,upper*upper-along*along))*sign;
   this.pose=[X,Y,X+along*ux-h*uy,Y+along*uy+h*ux,tx,ty];
   this.ax=this.pose[2]-mx;this.ay=this.pose[3]-my
  }}
 }
 function geometry(type,jaw,ax,ay){
  const offset=[0,3,2,1,-1,1][type],floor=[0,1,1,3,0,1][type];
  const legs=[leg(125,179,122,225,91+offset,266+floor),leg(84,186,60,217,47+offset,259+floor),leg(162,212,176,242,150+offset,264+floor)];
  const previous=new Float32Array(uv.length),areas=new Float32Array(idx.length/3);
  const chain=tails[type],points=[],xy=new Float32Array(uv.length),joints=[];
  for(let k=0;k<uv.length;k+=2){
   const x=uv[k]*300,y=uv[k+1]*300;
   let best=Infinity,bone=0,u=0;
   for(let n=0;n<7;n++){
    const [a,b]=chain[n],dx=chain[n+1][0]-a,dy=chain[n+1][1]-b;
    const f=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy));
    const d=(x-a-dx*f)**2+(y-b-dy*f)**2;
    if(d<best){best=d;bone=n;u=f}
   }
   const head=1-smooth((y-jaw-3)/59);
   const tail=smooth((x-178)/57)*smooth((y-142)/52);
   const foot=smooth((y-210)/45)*smooth((x-55)/28)*smooth((143-x)/31);
   const ear=type===1?0:smooth((x-ax+8)/38)*head;
   const joint=x<81?1:x>146?2:0,L=legs[joint];
   const bend=(1-smooth(Math.abs(x-L.mx)/24))*(1-smooth(Math.abs(y-L.my)/(joint===2?18:26)));
   points.push({x,y,joint,bend,head,tail,foot,ear,bone,u,chest:(1-head)*(1-tail)*(1-smooth((y-187)/50))*smooth((162-x)/50)})
  }
  function solve({a=0,dx=0,dy=0,s=0,b=0,l=0,e=0,time=0,edit=[]}={}){
   let angle=0;
   a=Math.max(-16,Math.min(16,a));dx=Math.max(-14,Math.min(14,dx));dy=Math.max(-12,Math.min(12,dy));
   const co=Math.cos(a*rad),si=Math.sin(a*rad),pivot=jaw-4;
   for(let n=0;n<8;n++){
    const [x,y]=chain[n],p=joints[n-1];
    let X=x,Y=y;
    if(n){X=p.X+(x-p.x)*p.c-(y-p.y)*p.s;Y=p.Y+(y-p.y)*p.c+(x-p.x)*p.s}
    const wave=s*[0,.07,.10,.12,.14,.16,.17,.19][n]*[1,.53,1.05,.72,.83,1][type]*(.78+.22*Math.cos(time*3-n*.54));
    angle+=Math.max(-3,Math.min(3,wave+(edit[n]||0)))*rad;
    joints[n]={X,Y,x,y,c:Math.cos(angle),s:Math.sin(angle)}
   }
   legs[0].solve(b*.5,l);legs[1].solve(b*.32,0);legs[2].solve(b*.16,0);
   let i=0;
   for(const p of points){
    const {x,y,head,tail,foot,ear,bone,u,chest}=p;
    const hx=Math.max(-65,Math.min(68,x-106));let X=x+head*(dx+(co-1)*hx-si*(y-pivot))-ear*e*rad*(y-ay)-foot*l*6,
        Y=y+head*(dy+(co-1)*(y-pivot)+si*hx)+ear*e*rad*Math.min(50,x-ax)-foot*l*5+chest*b;
    if(p.bend){X+=legs[p.joint].ax*p.bend;Y+=legs[p.joint].ay*p.bend}
    if(tail){
     const m=joints[bone],n=joints[bone+1];
     X+=tail*((1-u)*(m.X-m.x+(m.c-1)*(x-m.x)-m.s*(y-m.y))+u*(n.X-n.x+(n.c-1)*(x-n.x)-n.s*(y-n.y)));
     Y+=tail*((1-u)*(m.Y-m.y+(m.c-1)*(y-m.y)+m.s*(x-m.x))+u*(n.Y-n.y+(n.c-1)*(y-n.y)+n.s*(x-n.x)))
    }
    xy[i++]=X;xy[i++]=Y
   }
   // Backtrack toward the last valid frame. All neighbouring triangles share their vertices.
   for(let pass=0;pass<8;pass++){
    let valid=true;
    for(let i=0;i<idx.length;i+=3){
     const a=idx[i]*2,b=idx[i+1]*2,c=idx[i+2]*2;
     const area=((xy[b]-xy[a])*(xy[c+1]-xy[a+1])-(xy[c]-xy[a])*(xy[b+1]-xy[a+1]))/25;
     areas[i/3]=area;
     if(!(area>.12)){valid=false;break}
    }
    if(valid){previous.set(xy);return true}
    for(let q=0;q<xy.length;q++)xy[q]=.5*(xy[q]+previous[q])
   }
   xy.set(previous);return false
  }
  solve();return {solve,xy,joints,points,areas,legs}
 }
 let shared;
 function renderer(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=640;
  const g=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true});
  if(!g)return;
  const program=g.createProgram();
  function shader(type,src){
   const h=g.createShader(type);g.shaderSource(h,src);g.compileShader(h);g.attachShader(program,h)
  }
  shader(g.VERTEX_SHADER,'attribute vec2 pos,uv;varying vec2 tex;void main(){tex=uv;gl_Position=vec4((pos/150.-1.)*vec2(1.,-1.),0.,1.);}');
  shader(g.FRAGMENT_SHADER,'precision mediump float;varying vec2 tex;uniform sampler2D skin;void main(){gl_FragColor=texture2D(skin,tex);}');
  g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))return;
  g.useProgram(program);
  function attr(name,data){
   const buf=g.createBuffer(),loc=g.getAttribLocation(program,name);
   g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array(data),g.DYNAMIC_DRAW);
   g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0)
  }
  attr('uv',uv);attr('pos',uv);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),g.STATIC_DRAW);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
  for(const z of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,z,g.CLAMP_TO_EDGE);
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  return {canvas,g,load(im){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im)},
   paint(xy){g.bufferSubData(g.ARRAY_BUFFER,0,xy);g.clear(g.COLOR_BUFFER_BIT);g.drawElements(g.TRIANGLES,idx.length,g.UNSIGNED_SHORT,0)}}
 }
 function mount(root,type,src,jaw,ax,ay){
  if(!shared||shared.g.isContextLost())shared=renderer();
  const r=shared,mesh=geometry(type,jaw,ax,ay);
  const fallback=root.querySelector('[data-fallback]'),svg=root.ownerSVGElement;
  let slot=root.querySelector('foreignObject'),under=null;
  // WebKit composites GPU canvases inside foreignObject outside the SVG transform.
  // Keep the body on an HTML plane mapped to the square portrait in the 200 x 217 viewBox.
  const care=svg.parentElement.matches('.model8,.bather714')&&svg.closest('.space9[data-activity],#view[data-page=home] .space9');
  if(r&&care){
   under=document.createElementNS(svg.namespaceURI,'svg');
   under.setAttribute('viewBox',svg.getAttribute('viewBox'));
   under.setAttribute('aria-hidden','true');
   under.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
   for(const node of [...svg.children]){
    if(node===root)break;
    if(node.localName!=='defs')under.append(node)
   }
   slot.remove();slot=document.createElement('div');
   slot.dataset.portrait='';slot.style.cssText='position:absolute;inset:0;pointer-events:none';
   svg.before(under,slot)
  }
  let ready=false;
  if(r){
   slot.append(r.canvas);
   r.canvas.style.cssText=care?
    'position:absolute;display:block;left:'+850/217+'%;top:'+1700/217+'%;width:'+20000/217+'%;height:'+20000/217+'%;pointer-events:none':
    'display:block;width:300px;height:300px;pointer-events:none';
   if(care&&root.hasAttribute('filter'))r.canvas.style.filter=root.getAttribute('filter');
   const image=new Image();
   let attempts=0;
   async function upload(){
    if(!slot.isConnected||r.canvas.parentNode!==slot)return;
    try{
     if(!attempts)r.load(image);
     else{
      // Decode a fresh copy from the service worker cache, bypassing WebKit's
      // cached HTMLImageElement surface on a transparent texture upload.
      const source=await createImageBitmap(await (await fetch(src)).blob());
      if(!slot.isConnected||r.canvas.parentNode!==slot){source.close();return}
      try{r.load(source)}finally{source.close()}
     }
     r.paint(mesh.xy);
     // A successfully loaded WebP can yield a transparent first upload in WebKit.
     // Keep the SVG visible until the opaque chest pixel reaches the framebuffer.
     const gl=r.g,pixel=new Uint8Array(4);
     gl.readPixels(210,250,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
     if(pixel[3]){
      ready=true;fallback.style.display='none';return
     }
    }catch{}
    if(++attempts<4)setTimeout(upload,32*attempts)
   }
   image.src=src;image.decode().then(upload,upload)
  }
  return {mesh,dispose(){if(under){under.remove();slot.remove()}},paint(p){
   if(!ready||r.canvas.parentNode!==slot||r.g.isContextLost()){fallback.style.display='';return false}
   const ok=mesh.solve(p);r.paint(mesh.xy);return ok
  }}
 }
 function sleep(img){
  if(!shared||shared.g.isContextLost())shared=renderer();
  const r=shared;
  if(!r)return;
  let frame=0,live=true,prev=0;
  const xy=new Float32Array(uv.length),canvas=r.canvas;
  const draw=t=>{
   if(!live||!img.isConnected||canvas.parentNode!==img.parentNode)return;
   frame=requestAnimationFrame(draw);
   if(r.g.isContextLost()){img.style.visibility='';canvas.remove();return}
   if(document.hidden||t-prev<32)return;
   prev=t;
   const wave=(1-Math.cos(t/760))*.5*(.92+.08*Math.sin(t/1900));
   for(let i=0;i<uv.length;i+=2){
    const x=uv[i],y=uv[i+1];
    const quilt=Math.exp(-((x-.61)**2*24+(y-.45)**2*5));
    xy[i]=300*x;xy[i+1]=300*y-7*wave*quilt
   }
   r.paint(xy)
  };
  img.decode().then(()=>{
   if(!live||!img.isConnected)return;
   r.load(img);canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
   img.after(canvas);img.style.visibility='hidden';img.style.animation='none';draw(performance.now())
  }).catch(()=>{img.style.visibility=''});
  return {destroy(){live=false;cancelAnimationFrame(frame);img.style.visibility='';if(img.parentNode===canvas.parentNode)canvas.remove()}}
 }
 return {geometry,mount,tails,sleep}
})();
if(typeof module!=='undefined')module.exports=Rig64;
