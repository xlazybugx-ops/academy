const assert=require('node:assert/strict'),R=require('../rig64.js');
let frames=0;
for(let type=0;type<6;type++){
 const g=R.geometry(type,type>3?128:135,130,101),bind=g.xy.slice();
 for(let state=0;state<12;state++)for(let i=0;i<11;i++)for(let j=0;j<4;j++){
  const t=i*Math.PI/5+state;
  assert(g.solve({a:[-14,14,0,8][j],dx:6*Math.sin(t),dy:6*Math.cos(t),l:i/10,b:2*Math.sin(t),s:12*Math.cos(t),time:t,e:6*Math.cos(t)}),'inversion '+[type,state,i,j]);
  const chain=g.joints;
  for(const leg of g.legs){const [x,y,a,b,u,v]=leg.pose;assert(Math.abs(Math.hypot(x-a,y-b)-leg.upper)<1e-5);assert(Math.abs(Math.hypot(u-a,v-b)-leg.lower)<1e-5);if(leg!==g.legs[0]||i===0)assert.deepEqual([u,v],[leg.px,leg.py])}
  for(let n=1;n<8;n++){
   const a=chain[n-1],b=chain[n];
   assert(Math.abs(Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(a.X-b.X,a.Y-b.Y))<1e-6)
  }
  assert.equal(chain[0].x,chain[0].X);assert.equal(chain[0].y,chain[0].Y);frames++
 }
 g.solve();assert.deepEqual(g.xy,bind)
}
console.log('PASS',frames,'mesh poses, root lock, length and reset')
