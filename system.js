(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
// Colors: read the live tokens and work out contrast against the page
const rgb=h=>{h=h.trim().slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const lum=h=>{const [r,g,b]=rgb(h).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const paint=()=>{const c=getComputedStyle(root), bg=c.getPropertyValue('--slate6').trim();
  $$('.swatch').forEach(s=>{const t=s.dataset.token, hex=c.getPropertyValue('--'+t).trim(), r=ratio(hex,bg);
    s.querySelector('code').textContent=hex;
    s.querySelector('small').textContent=t==='slate6'?'Background':r.toFixed(1)+':1 · '+(r>=4.5?'text OK':r>=3?'large text only':'not for text')});};
new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['class']}); paint();
$$('.swatch').forEach(s=>s.addEventListener('click',()=>{const hex=s.querySelector('code').textContent, say=m=>$('.copied').textContent=m;
  (navigator.clipboard?navigator.clipboard.writeText(hex):Promise.reject()).then(()=>say('Copied '+hex),()=>say('Copy this: '+hex))}));
// Type
const type=()=>{const size=$('#t-size').value, w=$('input[name=w]:checked').value, el=$('#t-sample');
  el.textContent=$('#t-text').value||'Elegant systems'; el.style.fontSize=size+'px'; el.style.fontWeight=w;
  $('#t-size-out').textContent=size+'px'; $('#t-css').textContent=`font: ${w} ${size}px/1.2 Inter, sans-serif;`};
['#t-text','#t-size'].forEach(s=>$(s).addEventListener('input',type)); $$('input[name=w]').forEach(i=>i.addEventListener('change',type)); type();
// Shape
const shape=()=>{const r=$('#r').value, p=$('#p').value, el=$('.demo-card');
  el.style.borderRadius=r+'px'; el.style.padding=p+'px'; $('#r-out').textContent=r+'px'; $('#p-out').textContent=p+'px';
  $('#s-css').textContent=`border-radius: ${r}px; padding: ${p}px;`};
['#r','#p'].forEach(s=>$(s).addEventListener('input',shape)); shape();
// Numbers
let n=1; $('.count').addEventListener('click',()=>{n=n%4+1; const s=$('.count span'); s.textContent=n; s.className='num '+['pink','yellow','pink','yellow'][n-1]});
})();
