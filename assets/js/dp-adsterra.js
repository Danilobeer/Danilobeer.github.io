/* Adsterra Native Banner discreto — fonte unica, 1x/pagina, sem popunder/push */
(function(){
 if(window.__dpAdsterra)return;window.__dpAdsterra=1;
 function run(){
  if(document.getElementById('container-d38d5f73082782936397215f11fc5f1c'))return;
  var wrap=document.createElement('div');wrap.className='dp-adsterra';wrap.setAttribute('aria-label','Publicidade');
  wrap.style.cssText='max-width:900px;min-height:130px;margin:20px auto;padding:10px 16px;text-align:center;box-sizing:border-box';
  wrap.innerHTML='<small style="display:block;opacity:.6;margin-bottom:6px">Publicidade</small><div id="container-d38d5f73082782936397215f11fc5f1c"></div>';
  var anchor=document.querySelector('main > section, main > div, main, article');
  if(anchor&&anchor.parentNode&&anchor.tagName!=='MAIN'&&anchor.tagName!=='ARTICLE')anchor.parentNode.insertBefore(wrap,anchor.nextSibling);
  else if(anchor)anchor.insertBefore(wrap,anchor.children[1]||null);
  else{var f=document.querySelector('.dp-rodape-grupo,footer');if(f)f.parentNode.insertBefore(wrap,f);else document.body.appendChild(wrap);}
  var s=document.createElement('script');s.async=true;s.setAttribute('fetchpriority','high');s.setAttribute('data-cfasync','false');
  s.src='https://bauval.org/21/d38d5f73082782936397215f11fc5f1c';document.body.appendChild(s);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
