/* visor.js: tarjetas-retrato en el tubo, luz e inclinación que siguen al puntero y un visor del autor apuntado. */
(function(){
  var orb=document.querySelector('.orb'),grid=document.getElementById('grid');if(!orb||!grid)return;
  var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var O='html:root body .orb .oc';
  var st=document.createElement('style');
  st.textContent=
   O+'{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:12px;border:0;border-radius:14px;transform:perspective(600px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}'
  +O+' .foto{inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;opacity:1;mix-blend-mode:normal;filter:saturate(.85) contrast(1.05);-webkit-mask-image:none;mask-image:none;transition:scale .6s cubic-bezier(.2,.8,.2,1),filter .4s}'
  +O+':hover .foto,'+O+':focus-visible .foto{scale:1.08;filter:none}'
  +O+'::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(to top,rgba(4,10,20,.94) 0,rgba(4,10,20,.6) 30%,transparent 58%)}'
  +O+' .foto+*{position:relative}'
  +O+'::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(150px circle at var(--mx,50%) var(--my,30%),rgba(255,255,255,.28),transparent 70%)}'
  +O+':hover::after{opacity:1}'
  +O+' h3{order:1;max-width:100%;margin:0;color:#fff;font-size:1.2rem;text-shadow:0 1px 8px #000;hyphens:manual;overflow-wrap:break-word}'
  +O+' .yrs{order:2;margin-top:4px;color:rgba(255,255,255,.88)}'
  +O+' .mono{right:auto;left:12px;bottom:auto;top:14px;font-size:92px}'
  +'html:root body .orb .fuente{position:absolute;left:12px;top:-80px;padding:5px 9px;border-radius:99px;background:rgba(4,10,20,.78);color:#fff;font:500 11px/1 var(--body,Georgia,serif);text-decoration:none;backface-visibility:hidden;transform:translateZ(2px)}'
  +'html:root body .orb .fuente:hover,html:root body .orb .fuente:focus-visible{background:#fff;color:#07111f}'
  +'html:root body .orb.succion .fuente{visibility:hidden}'
  +'.visor [hidden]{display:none!important}.visor .v-mono{width:88px;height:112px;display:grid;place-items:center;background:var(--v,#26405f);color:#fff;font:italic 2.5rem/1 var(--display,Georgia,serif)}.visor{position:sticky!important;bottom:8px;z-index:12!important;box-shadow:0 18px 40px -18px rgba(0,0,0,.6);display:grid;grid-template-columns:88px 1fr;gap:14px;align-items:center;max-width:640px;min-height:136px;margin:12px auto 0;padding:12px;border:1px solid var(--line);background:var(--card);color:var(--ink)}'
  +'.visor .v-img{width:88px;height:112px;object-fit:cover;object-position:50% 18%;background:var(--v,#26405f)}'
  +'.visor h3{margin:0;font:400 1.4rem/1.05 var(--display,Georgia,serif)}'
  +'.visor p{margin:6px 0 0;color:var(--muted);font-size:.9rem;line-height:1.45}'
  +'.visor .v-d{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
  +'.visor .v-acc{display:flex;gap:16px;align-items:center;margin-top:10px}'
  +'@media (max-width:719px){.visor{bottom:76px!important}}'
  +'.visor button{min-height:44px;padding:0 18px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:inherit;cursor:pointer}'
  +'.visor a{color:inherit;display:inline-block;line-height:44px;text-underline-offset:3px}';
  document.head.appendChild(st);

  var v=document.createElement('aside');v.className='visor';v.setAttribute('aria-label','Autor destacado');
  v.innerHTML='<img class="v-img" alt="" referrerpolicy="no-referrer"><span class="v-mono" aria-hidden="true"></span><div><h3></h3><p class="v-y"></p><p class="v-d"></p><div class="v-acc"><button type="button">Abrir ficha</button><a href="creditos/">Fuente</a></div></div>';
  orb.insertAdjacentElement('afterend',v);
  var img=v.querySelector('img'),actual=null;
  function muestra(f){
    if(!f)return;var foto=f.querySelector('.foto'),src=foto?foto.getAttribute('src'):'';
    if(actual===f.dataset.id&&img.getAttribute('src')===(src||null))return;actual=f.dataset.id;
    var c=grid.querySelector('.card[data-id="'+actual+'"]'),d=c&&c.querySelector('p');
    v.style.setProperty('--v',f.style.getPropertyValue('--e')||'#26405f');
    if(src)img.src=src;else img.removeAttribute('src');
    img.hidden=!src;var mo=v.querySelector('.v-mono');mo.hidden=!!src;mo.textContent=f.dataset.ini||'';v.querySelector('a').hidden=!src;
    v.querySelector('h3').textContent=f.querySelector('h3').textContent;
    v.querySelector('.v-y').textContent=f.querySelector('.yrs').textContent;
    v.querySelector('.v-d').textContent=d?d.textContent.trim():'';
  }
  v.querySelector('button').addEventListener('click',function(){if(actual&&typeof openA==='function')openA(actual)});
  function suelta(f){['--rx','--ry','--mx','--my'].forEach(function(p){f.style.removeProperty(p)})}
  orb.addEventListener('pointermove',function(e){
    var f=e.target.closest('.oc');if(!f||e.pointerType==='touch')return;
    var r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    f.style.setProperty('--mx',(x*100).toFixed(1)+'%');f.style.setProperty('--my',(y*100).toFixed(1)+'%');
    if(!quieto){f.style.setProperty('--ry',((x-.5)*14).toFixed(1)+'deg');f.style.setProperty('--rx',((.5-y)*12).toFixed(1)+'deg')}
    muestra(f);
  });
  orb.addEventListener('pointerout',function(e){var f=e.target.closest('.oc');if(f&&!f.contains(e.relatedTarget))suelta(f)});
  orb.addEventListener('focusin',function(e){var f=e.target.closest('.oc');if(f)muestra(f)});
  /* sin puntero encima, el visor sigue a la tarjeta que pasa más al frente y al centro de la pantalla */
  var visible=false;new IntersectionObserver(function(x){visible=x[0].isIntersecting}).observe(orb);
  function frente(){
    if(orb.matches(':hover')||orb.contains(document.activeElement)||v.matches(':hover')||v.contains(document.activeElement))return;
    var o=orb.getBoundingClientRect(),cx=o.left+o.width/2,cy=Math.max(o.top,Math.min(o.bottom,innerHeight/2)),mejor=null,m=1e9;
    orb.querySelectorAll('.oc').forEach(function(f){
      if(+f.style.opacity<.8)return;var r=f.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx)+Math.abs(r.top+r.height/2-cy);
      if(d<m){m=d;mejor=f}
    });
    muestra(mejor);
  }
  setInterval(function(){if(visible&&!document.hidden)frente()},2600);
  setTimeout(frente,600);
  new MutationObserver(function(){actual=null;setTimeout(frente,500)}).observe(grid,{childList:true});
})();
