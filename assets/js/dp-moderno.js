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
/* Paginas de projeto responsivas 24/12/2026: sem coluna estreita, print contido, texto legivel */
(function(){
 if(location.pathname.indexOf('/projetos/')===-1)return;
 if(!document.querySelector('meta[name="viewport"]')){
  var m=document.createElement('meta');m.name='viewport';m.content='width=device-width, initial-scale=1.0';document.head.appendChild(m);}
 var s=document.createElement('style');s.id='dp-projeto-responsivo';s.textContent=`
 html{font-size:16px!important}
 body{font-size:17px!important;line-height:1.65!important;width:100%!important;max-width:100%!important;margin:0!important;overflow-x:hidden!important}
 main,.proj-wrap,.wrap,.contain{width:100%!important;max-width:1240px!important;margin-left:auto!important;margin-right:auto!important;padding:28px clamp(16px,4vw,40px) 72px!important;box-sizing:border-box!important}
 .proj-hero,.hero{padding:clamp(22px,4vw,40px)!important;border-radius:24px!important}
 h1{font-size:clamp(2rem,6vw,3.2rem)!important;line-height:1.12!important}
 h2{font-size:clamp(1.35rem,3.5vw,1.8rem)!important;line-height:1.25!important}
 p,li,td,th{font-size:1.02rem!important;line-height:1.7!important}
 img,video,iframe,pre{max-width:100%!important}
 .proj-cover-box,.proj-cover{text-align:center!important}
 .proj-cover-box img,.proj-cover img{width:auto!important;max-width:min(400px,100%)!important;max-height:min(560px,72vh)!important;height:auto!important;object-fit:contain!important;margin:0 auto!important;display:block!important}
 figure img,.galeria-grid img,.gallery-grid img,.manual-grid img{max-height:560px!important;object-fit:contain!important}
 .galeria-grid,.gallery-grid,.manual-grid,.proj-grid,.feats-grid,.steps-grid,.spec-grid,.scope-grid{grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))!important}
 table{display:block!important;overflow-x:auto!important;max-width:100%!important}
 @media(max-width:760px){
  body{font-size:16.5px!important}
  main,.proj-wrap,.wrap,.contain{padding:18px 14px 56px!important}
  .proj-hero,.hero{padding:22px 18px!important;border-radius:20px!important}
  .proj-cover-box img,.proj-cover img{max-width:100%!important;max-height:62vh!important}
  .manual-grid,.proj-grid,.feats-grid,.steps-grid,.spec-grid,.scope-grid{grid-template-columns:minmax(0,1fr)!important}
  .galeria-grid,.gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 }
 `;
 document.head.appendChild(s);
})();

