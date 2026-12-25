/* DPCorp padrao moderno interativo 24/12/2026: logo animado, barra rolante animada,
   revelacao suave, progresso, voltar ao topo. Leve, reduced-motion respeitado. */
(function(){"use strict";if(window.__dpModerno)return;window.__dpModerno=1;
var css=document.createElement('style');css.id='dp-moderno-css';css.textContent=`
.dp-scroll-progress{position:fixed;inset:0 auto auto 0;height:3px;width:0;z-index:1000;background:linear-gradient(90deg,#00f2fe,#818cf8,#e879f9);box-shadow:0 0 14px rgba(0,242,254,.7)}
@keyframes dpFloat{0%,100%{transform:translateY(0) scale(1);filter:drop-shadow(0 0 14px rgba(0,242,254,.25))}50%{transform:translateY(-7px) scale(1.03);filter:drop-shadow(0 12px 26px rgba(0,242,254,.45))}}
.brand-logo,.dp-logo-animado{animation:dpFloat 4.5s ease-in-out infinite;will-change:transform,filter}
.dp-barra-animada{display:flex!important;gap:16px;overflow-x:auto;overflow-y:hidden;padding:8px 2px 18px;scrollbar-width:none;cursor:grab;-webkit-overflow-scrolling:touch}
.dp-barra-animada::-webkit-scrollbar{display:none}
.dp-barra-animada>*{flex:0 0 min(340px,86vw)}
.dp-barra-animada.dragging{cursor:grabbing}
.dp-social-cover{width:100%;height:130px;object-fit:cover;border-radius:14px;margin-bottom:12px;display:block}
.dp-social-card h3 img{width:44px;height:44px;object-fit:contain;border-radius:10px;vertical-align:middle;margin-right:10px;animation:dpFloat 4.5s ease-in-out infinite}
.dp-reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
.dp-reveal.dp-visible{opacity:1;transform:none}
.dp-back-top{position:fixed;right:18px;bottom:18px;z-index:990;width:48px;height:48px;border-radius:50%;border:1px solid rgba(0,242,254,.5);background:rgba(3,6,13,.92);color:#00f2fe;font-size:1.3rem;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(12px);transition:.25s}
.dp-back-top.on{opacity:1;pointer-events:auto;transform:none}
.dp-duas-linhas{display:grid;gap:12px;margin:6px 0 26px}
.dp-linha{display:flex;gap:12px;overflow-x:auto;overflow-y:hidden;padding:6px 2px 12px;scrollbar-width:none;cursor:grab}
.dp-linha::-webkit-scrollbar{display:none}
.dp-linha-rotulo{font:700 .78rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;opacity:.85;margin:2px 0 0}
.dp-mini-card{flex:0 0 210px;display:flex;gap:12px;align-items:center;padding:12px;border-radius:16px;border:1px solid rgba(127,160,200,.25);background:rgba(127,160,200,.07);color:inherit;text-decoration:none;transition:transform .25s,box-shadow .25s}
.dp-mini-card:hover{transform:translateY(-4px);box-shadow:0 14px 34px rgba(0,0,0,.35)}
.dp-mini-card img{width:52px;height:52px;border-radius:13px;object-fit:cover;animation:dpFloat 5s ease-in-out infinite}
.dp-mini-card strong{display:block;font-size:.95rem;line-height:1.2}
.dp-mini-card span{font-size:.78rem;opacity:.75}
@media(prefers-reduced-motion:reduce){.brand-logo,.dp-logo-animado,.dp-social-card h3 img,.dp-mini-card img{animation:none!important}.dp-reveal{opacity:1;transform:none;transition:none}}
`;
document.head.appendChild(css);
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function marquee(el,speed){
  if(!el||el.dataset.dpMarquee)return;el.dataset.dpMarquee='1';el.classList.add('dp-barra-animada');
  if(reduced)return;
  var orig=[].slice.call(el.children);if(orig.length<3)return;
  orig.forEach(function(c){var k=c.cloneNode(true);k.classList.add('dp-clone');k.setAttribute('aria-hidden','true');el.appendChild(k);});
  var pauseUntil=0,half=0;
  function measure(){half=el.scrollWidth/2;}
  measure();addEventListener('resize',measure);
  ['pointerenter','touchstart','focusin'].forEach(function(e){el.addEventListener(e,function(){pauseUntil=Date.now()+4000;},{passive:true});});
  el.addEventListener('pointerdown',function(){pauseUntil=Date.now()+6000;el.classList.add('dragging');});
  addEventListener('pointerup',function(){el.classList.remove('dragging');});
  var last=performance.now();
  (function tick(now){var dt=Math.min(50,now-last);last=now;
    if(Date.now()>pauseUntil&&!document.hidden){var r=el.getBoundingClientRect();
      if(r.bottom>0&&r.top<innerHeight){el.scrollLeft+=speed*dt/16.7;if(half&&el.scrollLeft>=half)el.scrollLeft-=half;}}
    requestAnimationFrame(tick);})(last);
}
function init(){
  document.querySelectorAll('.dp-social-grid,.frentes-grid').forEach(function(el,i){marquee(el,.55+i*.12);});
  document.querySelectorAll('.dp-linha').forEach(function(el,i){marquee(el,i%2?-.5:.5);el.classList.remove('dp-barra-animada');});
  var bar=document.createElement('div');bar.className='dp-scroll-progress';document.body.appendChild(bar);
  var top=document.createElement('button');top.type='button';top.className='dp-back-top';top.textContent='↑';top.setAttribute('aria-label','Voltar ao topo');
  top.onclick=function(){scrollTo({top:0,behavior:reduced?'auto':'smooth'});};document.body.appendChild(top);
  addEventListener('scroll',function(){var h=document.documentElement;var max=h.scrollHeight-innerHeight;
    bar.style.width=(max>0?(scrollY/max*100):0)+'%';top.classList.toggle('on',scrollY>700);},{passive:true});
  if(!reduced&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('dp-visible');io.unobserve(e.target);}});},{threshold:.08});
    document.querySelectorAll('section,.project-card,.frente-card,.dp-social-card,.card,.news-card,.upd-card').forEach(function(el){
      if(el.getBoundingClientRect().top>innerHeight*.92){el.classList.add('dp-reveal');io.observe(el);}});
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
