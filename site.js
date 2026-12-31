(()=>{
const $=(s,r=document)=>[...r.querySelectorAll(s)];

// Side nav: mark the section being read
const links=$('.side a[href^="#"]'), secs=links.map(a=>document.querySelector(a.hash));
if(links.length){
  const spy=()=>{
    let i=0; secs.forEach((s,n)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.35)i=n});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=links.length-1;
    links.forEach((a,n)=>n===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  };
  addEventListener('scroll',spy,{passive:true}); addEventListener('resize',spy); spy();
}

// Before / after slider
$('.ba').forEach(f=>{const r=f.querySelector('input');const set=()=>f.style.setProperty('--pos',r.value+'%');r.addEventListener('input',set);set()});

// Zoom viewer (without JavaScript the link still opens the image)
const zoomable=$('figure>a').filter(a=>a.querySelector('img'));
if(zoomable.length&&window.HTMLDialogElement){
  const d=document.createElement('dialog'); d.className='zoom'; d.setAttribute('aria-label','Image viewer');
  d.innerHTML='<div class="zoom-bar"><button type="button" data-z aria-pressed="false">Actual size</button><button type="button" data-x>Close</button></div><div class="zoom-pane" tabindex="0"><img alt=""></div>';
  document.body.append(d);
  const img=d.querySelector('img'), z=d.querySelector('[data-z]');
  const zoom=on=>{d.classList.toggle('full',on);z.setAttribute('aria-pressed',on)};
  z.onclick=()=>zoom(!d.classList.contains('full')); img.onclick=z.onclick;
  d.querySelector('[data-x]').onclick=()=>d.close();
  d.addEventListener('close',()=>document.body.style.overflow='');
  zoomable.forEach(a=>a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault(); img.src=a.href; img.alt=a.querySelector('img').alt; zoom(false);
    document.body.style.overflow='hidden'; d.showModal();
  }));
}

// Designer mode
const btns=$('.dm');
if(btns.length){
  const tip=document.createElement('div'); tip.className='dm-tip'; tip.setAttribute('aria-hidden','true'); document.body.append(tip);
  // Column overlay, measured from the page's own layout
  const grid=document.createElement('div'); grid.className='dm-grid'; grid.setAttribute('aria-hidden','true'); document.body.append(grid);
  const draw=()=>{
    grid.textContent=''; if(!document.documentElement.classList.contains('design'))return;
    const seen=new Set();
    $('.case>*, .work>.card').forEach(el=>{
      const r=el.getBoundingClientRect(), x=Math.round(r.left), w=Math.round(r.width);
      if(!w||seen.has(x+':'+w))return; seen.add(x+':'+w);
      const col=document.createElement('i'); col.style.left=x+'px'; col.style.width=w+'px'; grid.append(col);
    });
  };
  addEventListener('resize',draw); addEventListener('load',draw);
  const apply=on=>{document.documentElement.classList.toggle('design',on);draw();btns.forEach(b=>b.setAttribute('aria-pressed',on));if(!on)tip.style.display='none';
    try{localStorage.setItem('design',on?'1':'')}catch(e){}};
  const show=el=>{
    if(!document.documentElement.classList.contains('design')||!el||!el.closest||el===document.body)return;
    const c=getComputedStyle(el), r=el.getBoundingClientRect();
    tip.textContent=`${el.tagName.toLowerCase()} · ${parseFloat(c.fontSize)}px / ${c.fontWeight} · ${Math.round(r.width)}×${Math.round(r.height)}`;
    tip.style.display='block';
    tip.style.left=Math.max(8,Math.min(r.left,innerWidth-tip.offsetWidth-8))+'px';
    tip.style.top=Math.max(8,r.top-28)+'px';
  };
  addEventListener('pointerover',e=>show(e.target)); addEventListener('focusin',e=>show(e.target));
  addEventListener('scroll',()=>tip.style.display='none',{passive:true});
  btns.forEach(b=>{b.addEventListener('click',()=>apply(!document.documentElement.classList.contains('design')));b.hidden=false});
  try{if(localStorage.getItem('design'))apply(true)}catch(e){}
}
})();
