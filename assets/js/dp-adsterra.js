/* Adsterra discreto — fonte unica. Nativo SOMENTE embaixo (antes do rodape).
   Laterais 160x600 (zona 33086465) desktop >=1700px: UM banner por lado
   (Danilo 25/12: eram 3+ banners e a propaganda cortava o layout da
   Games — o padding lateral no body espremia/deslocava o conteudo).
   Sem padding no body: o banner mora na margem livre fora do conteudo
   (max ~1280px), abaixo do cabecalho/hero, rolando com a pagina.
   Mobile: sem lateral. Sem popunder/push/Social
   Bar/Smartlink. Bloco da home 300x250, link diferente. Adult ads OFF na
   conta; sem controle de aposta na Adsterra — por isso Editora/Games/jogos
   ficam sem anuncio de baixo. Olhar Atento: nenhum anuncio. */
(function(){
 if(window.__dpAdsterra)return;window.__dpAdsterra=1;
 /* Olhar Atento (Danilo 25/12): NENHUM anuncio nesta pagina — nem lateral,
    nem de baixo, nem home. Sai antes de criar qualquer unidade. */
 if(/^\/projetos\/olhar-atento(\.html)?$/.test(location.pathname)||location.pathname==='/olhar-atento.html')return;
 function unidade(w,h,key){
  w=w||160;h=h||600;key=key||'fe65c1fe04c47c64a04555a1a43cfe8f';
  var u=document.createElement('div');
  u.innerHTML='<small style="display:block;opacity:.6;font-size:10px;line-height:14px">Publicidade</small>';
  var f=document.createElement('iframe');f.width=w;f.height=h;f.title='Publicidade';
  f.style.cssText='border:0;width:'+w+'px;height:'+h+'px;overflow:hidden;display:block;margin:0 auto';f.setAttribute('scrolling','no');
  f.srcdoc='<!doctype html><html><body style="margin:0"><script>atOptions={\'key\':\''+key+'\',\'format\':\'iframe\',\'height\':'+h+',\'width\':'+w+',\'params\':{}};<\/script><script data-cfasync="false" src="https://bauval.org/22/'+key+'"><\/script></body></html>';
  u.appendChild(f);return u;
 }
 function coluna(){
  /* UM banner por lado (antes: 2 empilhados por lado = 4 laterais) */
  var c=document.createElement('div');
  c.appendChild(unidade());return c;
 }
 function lateral(side,top){
  var d=document.createElement('div');d.className='dp-ad-lateral dp-ad-'+side;
  d.setAttribute('aria-label','Publicidade');
  d.style.cssText='position:absolute;top:'+top+'px;z-index:60;display:none;text-align:center;gap:8px';
  d.appendChild(coluna());
  document.body.appendChild(d);return d;
 }
 function topoLaterais(){
  /* Editora (Danilo 25/12): os 2 banners comerciais descem — embaixo,
     um de cada lado, junto do catalogo (nao no hero/topo). Sem anuncio
     de baixo na Editora (restricao familiar) e sem lateral no celular. */
  if(/^\/(editora\.html|livros\/)/.test(location.pathname)){
   var cat=document.querySelector('#catalogo,.grid');
   if(cat){var cr=cat.getBoundingClientRect();if(cr.height>0)return Math.max(0,Math.round(cr.top+window.scrollY));}
   return topoAbaixoCabecalho()+640;
  }
  return topoAbaixoCabecalho();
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
     Zona 300x250 propria (link diferente). So desktop (layout 2 colunas). */
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  var demo=document.querySelector('aside .demo-box');
  if(!demo||document.querySelector('.dp-ad-home'))return;
  var w=document.createElement('div');w.className='widget in dp-ad-home';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='padding:14px 12px;box-sizing:border-box;text-align:center;position:sticky;top:90px;align-self:start';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap';
  row.appendChild(unidade(300,250,'dc0b37fe7f040ba669e2f2da75ac5fb4'));
  w.appendChild(row);
  demo.parentNode.insertBefore(w,demo.nextSibling);
  var st=document.createElement('style');
  st.textContent='@media(max-width:1020px){.dp-ad-home{display:none!important}}';
  document.head.appendChild(st);
 }

 function anuncioPiraCidade(){
  /* PiraCidade (Danilo 25/12): muito espaco vazio na coluna lateral —
     propaganda discreta ali: 300x250 abaixo do box Sobre, so desktop
     (grid de 2 colunas), sticky proprio para acompanhar a rolagem sem
     cortar o layout. Mobile: nada extra (ja tem o nativo de baixo). */
  if(!/^\/piracidade(\.html)?$/.test(location.pathname))return;
  var side=document.querySelector('aside.side');
  if(!side||document.querySelector('.dp-ad-piracidade'))return;
  var w=document.createElement('div');w.className='box dp-ad-piracidade';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='padding:12px 10px;box-sizing:border-box;text-align:center;position:sticky;top:64px';
  w.appendChild(unidade(300,250,'dc0b37fe7f040ba669e2f2da75ac5fb4'));
  side.appendChild(w);
  side.style.position='static';
  function vis(){w.style.display=window.innerWidth>=1025?'block':'none';}
  vis();window.addEventListener('resize',vis);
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
  /* Sem padding no body (cortava/espremia o layout, ex. Games --pad usa
     100vw): banner so na margem livre, fora do conteudo de ate ~1280px.
     Em 1700px a margem e 210px/lado, o banner de 160px cabe com folga. */
  var st=document.createElement('style');
  st.textContent=
   '@media(min-width:1700px){'
   +'.dp-ad-left{left:clamp(8px,calc((100vw - 1280px)/2 - 176px),280px)}'
   +'.dp-ad-right{right:clamp(8px,calc((100vw - 1280px)/2 - 176px),280px)}}';
  document.head.appendChild(st);
  var top=topoLaterais();
  /* anti-duplicacao: um par de laterais so, mesmo se o script rodar 2x */
  document.querySelectorAll('.dp-ad-lateral').forEach(function(el){el.remove();});
  var L=lateral('left',top),R=lateral('right',top);
  function vis(){var on=window.innerWidth>=1700;L.style.display=R.style.display=on?'flex':'none';}
  vis();window.addEventListener('resize',vis);
  anuncioHome();
  anuncioPiraCidade();
  /* hero/cabecalho pode assentar depois (fontes/imagens): realinha uma vez */
  window.addEventListener('load',function(){var t=topoLaterais()+'px';L.style.top=t;R.style.top=t;});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
