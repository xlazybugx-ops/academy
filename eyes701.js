// Dimensions in portrait coordinates. Near and foreshortened eyes have different pivots.
const Eyes701=(()=>{
 const sizes=[[1,1,.34,.83],[1,1,.35,.84],[1.04,1,.37,.84],[1,1,.34,.82],[1,1,.36,.83],[1,1,.35,.85]];
 function markup(uid,type,id,x,y,far){
  const [a,b,c,d]=sizes[type],w=far?c:a,h=far?d:b;
  return `<g data-eye="${id}" transform="translate(${x} ${y}) scale(${w} ${h})">
  <clipPath id="${uid+id}iris"><ellipse rx="13.8" ry="10.2"/></clipPath>
  <g clip-path="url(#${uid+id}iris)"><g data-gaze=""><use href="#${uid}art" transform="scale(${1/w} ${1/h}) translate(${-x} ${-y})"/></g></g>
  <g data-lid="" fill="url(#${uid}lid)"><path/><path/><path fill="none" stroke="#432131" stroke-width="${far?3:2}" stroke-linecap="round"/></g></g>`
 }
 function bind(body){
  const eyes=[...body.querySelectorAll('[data-eye]')].map(e=>[e.querySelector('[data-gaze]'),e.querySelector('[data-lid]')]);
  return (closure,x,y,far=closure)=>eyes.forEach(([iris,lid],i)=>{
   const u=Math.min(1,Math.max(0,i?far:closure)),v=1-u;
   const tr='translate('+(x*(i?1.8:2.25)*v).toFixed(2)+' '+(y*1.6*v).toFixed(2)+')';
   if(iris.getAttribute('transform')!==tr)iris.setAttribute('transform',tr);
   const key=u.toFixed(3);if(lid.dataset.u===key)return;
   lid.dataset.u=key;lid.style.display=u<.005?'none':'';
   if(u<.005)return;
   const [upper,lower,line]=lid.children;
   const edge='M-17 8Q-4 '+(15-44*v)+' 18 2';
   upper.setAttribute('d',edge+'L33 -8Q24 -6 19 -13C3 -24 -14 -16 -17 8Z');
   lower.setAttribute('d','M-17 8Q-4 '+(15+13*v)+' 18 2L27 -5C21 12 7 22 -17 8Z');
   line.setAttribute('d',edge+'q5 -3 9 -5');
   lid.setAttribute('opacity',Math.min(1,u*7))
  })
 }
 return {markup,bind}
})();
