/* Adsterra discreto — fonte unica. Nativo SOMENTE embaixo (antes do rodape).
   Laterais 160x600 (zona 33086465) desktop >=1280px (conteudo deslocado, sem cobrir), uma de cada lado. Sem popunder/push. */
(function(){
 if(window.__dpAdsterra)return;window.__dpAdsterra=1;
 function lateral(side){
  var d=document.createElement('div');d.className='dp-ad-lateral dp-ad-'+side;
  d.setAttribute('aria-label','Publicidade');
  d.style.cssText='position:fixed;top:120px;'+side+':8px;width:160px;height:600px;z-index:60;display:none;text-align:center';
  d.innerHTML='<small style="display:block;opacity:.6;font-size:10px">Publicidade</small>';
  var f=document.createElement('iframe');f.width=160;f.height=600;f.title='Publicidade';
  f.style.cssText='border:0;width:160px;height:600px;overflow:hidden';f.setAttribute('scrolling','no');
  f.srcdoc='<!doctype html><html><body style="margin:0"><script>atOptions={\'key\':\'fe65c1fe04c47c64a04555a1a43cfe8f\',\'format\':\'iframe\',\'height\':600,\'width\':160,\'params\':{}};<\/script><script data-cfasync="false" src="https://bauval.org/22/fe65c1fe04c47c64a04555a1a43cfe8f"><\/script></body></html>';
  d.appendChild(f);document.body.appendChild(d);return d;
 }
 function run(){
  if(document.getElementById('container-d38d5f73082782936397215f11fc5f1c'))return;
  var wrap=document.createElement('div');wrap.className='dp-adsterra';wrap.setAttribute('aria-label','Publicidade');
  wrap.style.cssText='max-width:900px;min-height:130px;margin:20px auto;padding:10px 16px;text-align:center;box-sizing:border-box';
  wrap.innerHTML='<small style="display:block;opacity:.6;margin-bottom:6px">Publicidade</small><div id="container-d38d5f73082782936397215f11fc5f1c"></div>';
  var f=document.querySelector('.dp-rodape-grupo,footer');
  if(f&&f.parentNode)f.parentNode.insertBefore(wrap,f);
  else{var m=document.querySelector('main,article');if(m)m.appendChild(wrap);else document.body.appendChild(wrap);}
  var s=document.createElement('script');s.async=true;s.setAttribute('fetchpriority','high');s.setAttribute('data-cfasync','false');
  s.src='https://bauval.org/21/d38d5f73082782936397215f11fc5f1c';document.body.appendChild(s);
  var st=document.createElement('style');st.textContent='@media(min-width:1280px){body{padding-left:176px!important;padding-right:176px!important;box-sizing:border-box}}';
  document.head.appendChild(st);
  var L=lateral('left'),R=lateral('right');
  function vis(){var on=window.innerWidth>=1280;L.style.display=R.style.display=on?'block':'none';}
  vis();window.addEventListener('resize',vis);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
