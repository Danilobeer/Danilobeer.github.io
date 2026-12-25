/* Adsterra discreto — fonte unica. Nativo SOMENTE embaixo (antes do rodape).
   Laterais 160x600 (zona 33086465) desktop >=1280px, mais para dentro (junto
   ao conteudo, sem cobrir), abaixo do cabecalho/hero, rolando com a pagina
   (nao cobrem Configuracoes): 1280-1727px uma coluna com 2 empilhados por
   lado; >=1728px DUPLAS lado a lado (2 colunas x 2 empilhados por lado).
   Mobile: sem lateral. Sem popunder/push/Social Bar/Smartlink.
   ZONA DISTINTA PENDENTE (Danilo 25/12): 2a coluna e bloco da home ainda
   reusam a zona 160x600 — Adsterra so permitiu uma 160x600 distinta e nao
   existe terceira zona; criar Banner 120x600 (2a coluna) e 300x250 (home)
   na conta e trocar os codigos aqui. Pedidos Danilo 25/12/2026. */
(function(){
 if(window.__dpAdsterra)return;window.__dpAdsterra=1;
 function unidade(){
  var u=document.createElement('div');
  u.innerHTML='<small style="display:block;opacity:.6;font-size:10px;line-height:14px">Publicidade</small>';
  var f=document.createElement('iframe');f.width=160;f.height=600;f.title='Publicidade';
  f.style.cssText='border:0;width:160px;height:600px;overflow:hidden;display:block';f.setAttribute('scrolling','no');
  f.srcdoc='<!doctype html><html><body style="margin:0"><script>atOptions={\'key\':\'fe65c1fe04c47c64a04555a1a43cfe8f\',\'format\':\'iframe\',\'height\':600,\'width\':160,\'params\':{}};<\/script><script data-cfasync="false" src="https://bauval.org/22/fe65c1fe04c47c64a04555a1a43cfe8f"><\/script></body></html>';
  u.appendChild(f);return u;
 }
 function coluna(extra){
  var c=document.createElement('div');if(extra)c.className='dp-ad-col2';
  var a=unidade(),b=unidade();b.style.marginTop='18px';
  c.appendChild(a);c.appendChild(b);return c;
 }
 function lateral(side,top){
  var d=document.createElement('div');d.className='dp-ad-lateral dp-ad-'+side;
  d.setAttribute('aria-label','Publicidade');
  d.style.cssText='position:absolute;top:'+top+'px;z-index:60;display:none;text-align:center;gap:8px';
  d.appendChild(coluna(false));d.appendChild(coluna(true));
  document.body.appendChild(d);return d;
 }
 function topoAbaixoCabecalho(){
  var main=document.querySelector('main');
  if(main){var r=main.getBoundingClientRect();if(r.height>0)return Math.max(0,Math.round(r.top+window.scrollY));}
  var h=document.querySelector('.dp-topo-padrao,.dp-strip,header,.site-header,.main-header,.topbar');
  if(h){var hr=h.getBoundingClientRect();return Math.max(0,Math.round(hr.bottom+window.scrollY))+16;}
  return 140;
 }
 function anuncioHome(){
  /* Home: espaco vazio abaixo do card Demonstracao, ao lado das Ultimas.
     Zona 160x600 (distinta do nativo de baixo); nao existe terceira zona —
     criar 300x250 exige sessao Adsterra. So desktop (layout 2 colunas). */
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  var demo=document.querySelector('aside .demo-box');
  if(!demo||document.querySelector('.dp-ad-home'))return;
  var w=document.createElement('div');w.className='widget in dp-ad-home';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='padding:14px 12px;box-sizing:border-box;text-align:center;position:sticky;top:90px;align-self:start';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap';
  row.appendChild(unidade());row.appendChild(unidade());
  w.appendChild(row);
  demo.parentNode.insertBefore(w,demo.nextSibling);
  var st=document.createElement('style');
  st.textContent='@media(max-width:1020px){.dp-ad-home{display:none!important}}';
  document.head.appendChild(st);
 }
 function run(){
  if(document.getElementById('container-d38d5f73082782936397215f11fc5f1c'))return;
  /* Restricao familiar (Danilo 25/12): Editora/livraria infantil e Games —
     sem anuncio de baixo, pois a zona nao restringe criativo por pagina (so
     adult ads off na conta); ficam so as laterais. Zona familiar de verdade
     exige criar/restringir categorias na conta Adsterra. */
  var JOGOS=['banana-voadora','bate-toupeira','bolhas-do-ceu','caminho-curto','campo-limpo','cesta-certa','cinco-em-linha','corre-dino','damas-da-feira','defende-a-horta','desarma','desliza','dobra','empilha','empurra-caixa','girassol-calmo','grade-nove','lembra','libera-o-rei','liga-pecas','linha-certa','mesa-de-jogos','nove-certo','paciencia-boa','palavra-do-dia','pares-do-quintal','peixe-faminto','pingue-pongue','pinta-grade','quatro-em-linha','quebra-muro','rebate','rei-da-praca','sabe-mais','saida-certa','soma','sucuri','trilha-verde','trinca-doce','vira-vira','voo-curto','vida-de-cavaleiro','subsolo-13','descida-em-cartas','tumba-dos-arquitetos','antimateria-viva','imperio-do-tubarao'];
  var mp=location.pathname.match(/^\/projetos\/([a-z0-9-]+)\.html$/);
  var infantil=/^\/(editora\.html|livros\/|games\.html$)/.test(location.pathname)||(mp&&JOGOS.indexOf(mp[1])>=0);
  if(!infantil){
   var wrap=document.createElement('div');wrap.className='dp-adsterra';wrap.setAttribute('aria-label','Publicidade');
   wrap.style.cssText='max-width:900px;min-height:130px;margin:20px auto;padding:10px 16px;text-align:center;box-sizing:border-box';
   wrap.innerHTML='<small style="display:block;opacity:.6;margin-bottom:6px">Publicidade</small><div id="container-d38d5f73082782936397215f11fc5f1c"></div>';
   var f=document.querySelector('.dp-rodape-grupo,footer');
   if(f&&f.parentNode)f.parentNode.insertBefore(wrap,f);
   else{var m=document.querySelector('main,article');if(m)m.appendChild(wrap);else document.body.appendChild(wrap);}
   var s=document.createElement('script');s.async=true;s.setAttribute('fetchpriority','high');s.setAttribute('data-cfasync','false');
   s.src='https://bauval.org/21/d38d5f73082782936397215f11fc5f1c';document.body.appendChild(s);
  }
  var st=document.createElement('style');
  st.textContent=
   '@media(min-width:1280px){body{padding-left:176px!important;padding-right:176px!important;box-sizing:border-box;position:relative}'
   +'.dp-ad-col2{display:none}'
   /* mais para dentro: encosta no conteudo (max 1260px) com folga, sem cobrir */
   +'.dp-ad-left{left:clamp(12px,calc((100vw - 1260px)/2 - 176px),260px)}'
   +'.dp-ad-right{right:clamp(12px,calc((100vw - 1260px)/2 - 176px),260px)}}'
   +'@media(min-width:1728px){body{padding-left:344px!important;padding-right:344px!important}'
   +'.dp-ad-col2{display:block}'
   +'.dp-ad-left{left:clamp(12px,calc((100vw - 1260px)/2 - 344px),320px)}'
   +'.dp-ad-right{right:clamp(12px,calc((100vw - 1260px)/2 - 344px),320px)}}';
  document.head.appendChild(st);
  var top=topoAbaixoCabecalho();
  var L=lateral('left',top),R=lateral('right',top);
  function vis(){var on=window.innerWidth>=1280;L.style.display=R.style.display=on?'flex':'none';}
  vis();window.addEventListener('resize',vis);
  anuncioHome();
  /* hero/cabecalho pode assentar depois (fontes/imagens): realinha uma vez */
  window.addEventListener('load',function(){var t=topoAbaixoCabecalho()+'px';L.style.top=t;R.style.top=t;});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
