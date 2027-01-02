/* Adsterra discreto — fonte unica. Nativo SOMENTE embaixo (antes do rodape).
   Enderecamento 02/01/2027 (Danilo: "colocar o enderecamento dos outros
   espacos que esta pendente"): site dpcorp.com.br ID 6328532. Laterais
   160x300 = zona 160x300_1 (33199188); 160x600 = zona 160x600_1
   (33199189). Antes TODA lateral chamava a chave antiga fe65... (160x600
   do site anterior) e a URL do invoke ia sem /invoke.js — nao preenchia.
   02/01/2027: 300x250/nativo com as chaves do painel (c520.../b112...)
   e PiraCidade (site 6335444) com zonas proprias por dominio; invoke
   como o painel exibe (src termina na chave). Banner final 728x90:
   nao ha zona 728 no site 6328532; segue house Muse (28/12/2026).
   Laterais 160x600 (zona 33086465) desktop >=1700px: UM banner por lado
   (Danilo 25/12: eram 3+ banners e a propaganda cortava o layout da
   Games — o padding lateral no body espremia/deslocava o conteudo).
   Sem padding no body: o banner mora na margem livre fora do conteudo
   (max ~1280px), abaixo do cabecalho/hero, rolando com a pagina.
   Mobile: sem lateral. Sem popunder/push/Social
   Bar/Smartlink. Bloco da home 300x250, link diferente. Adult ads OFF na
   conta; sem controle de aposta na Adsterra — por isso Editora/Games/jogos
   ficam sem anuncio de baixo. Olhar Atento: nenhum anuncio.
   Muse da Meta (Danilo 28/12/2026): house ad no espaco existente, sem
   caixa nova nem mudar layout/proporcao — banner final 728x90 (antes do
   nativo de baixo) na maioria das paginas; home no 300x250 do meio;
   Look Beer na 1a faixa 300x250; Games/jogos no 300x250 do fluxo (sem
   banner final/nativo, restricao familiar). Laterais e nativo seguem
   Adsterra. Olhar Atento e livros/Editora infantil: sem Muse tambem. */
(function(){
 if(window.__dpAdsterra)return;window.__dpAdsterra=1;
 /* DPCorp loja3: anuncio so apos consentimento de cookies (PiraCidade intacto) */
 var __ehPira=/piracidade\.com\.br$/.test(location.hostname)||!!document.getElementById('pira-exato');
 var __c=null;try{__c=localStorage.getItem('dp-cookies')}catch(e){}var __consentido=(__c==='aceito'); /* terceiro so apos consentimento nos dois portais (02/01/2027) */ /* house proprio preenche sem consentimento; iframe de terceiro so apos aceite (30/12/2026) */
 document.documentElement.style.overflowX='clip';if(document.body)document.body.style.overflowX='clip';
 var KEY728='9cb8da2d0a07de980a0ee2e1e31d2e7e'; /* zona 728x90_1 ID 33129482 reservada: banner final virou house Muse em 28/12/2026 */
 /* Zonas proprias por dominio, codigos conferidos no painel 02/01/2027.
    DPCorp site 6328532; PiraCidade site 6335444 (aprovado). So banner/nativo,
    adult ads OFF, sem popunder/push/Social Bar/Smartlink. */
 var ZONA160300=__ehPira?'efafdd452c8dc15a11caf4882bec6368':'7d53e695a2ed8751b340b32943ba0e16';
 var ZONA160600=__ehPira?'bf0ae8d50d652ff3f2e29ea986b8f310':'6248d3fa1ec974fe77ed6f9de20d1a33';
 var ZONA300250=__ehPira?'f2452f45bf2cc18fed1966884a1d5b89':'c520ea1b31958cfc9f0fd9be33952ddc';
 var ZONANATIVE=__ehPira?'70d248fa11cfba903dc71a9b316f1bd5':'b112a1d11687aeffdb82785d53b47917';
 var JOGOS_FAM=['banana-voadora','bate-toupeira','bolhas-do-ceu','caminho-curto','campo-limpo','cesta-certa','cinco-em-linha','corre-dino','damas-da-feira','defende-a-horta','desarma','desliza','dobra','empilha','empurra-caixa','girassol-calmo','grade-nove','lembra','libera-o-rei','liga-pecas','linha-certa','mesa-de-jogos','nove-certo','paciencia-boa','palavra-do-dia','pares-do-quintal','peixe-faminto','pingue-pongue','pinta-grade','quatro-em-linha','quebra-muro','rebate','rei-da-praca','sabe-mais','saida-certa','soma','sucuri','trilha-verde','trinca-doce','vira-vira','voo-curto','vida-de-cavaleiro','subsolo-13','descida-em-cartas','tumba-dos-arquitetos','antimateria-viva','imperio-do-tubarao'];
 /* Seguranca 29/12/2026: pagina sensivel/familiar/institucional nao carrega
   script de terceiro (Adsterra/AdSense). Slot existente mostra so house
   proprio do grupo, sem iframe nem nativo externo. */
 function semTerceirosPath(){
  var p=location.pathname;
  if(/piracidade\.com\.br$/.test(location.hostname)||document.getElementById('pira-exato'))return false;
  if(/^\/(conta|solicitar-demonstracao|editora|games|rbctc|glossario-rbctc|termos|privacidade|contato|404)(\.html)?$/.test(p))return true;
  if(/^\/(admin|hub|modulos|app|iphone|livros|artigos-rbctc)\//.test(p))return true;
  if(/olhar-atento|kids|infantil/.test(p))return true;
  var m=p.match(/^\/projetos\/([a-z0-9-]+)(\.html)?$/);
  return !!(m&&JOGOS_FAM.indexOf(m[1])>=0);
 }
 var semBannerFinal=(((location.pathname==='/'||location.pathname==='/index.html')&&!/piracidade\.com\.br$/.test(location.hostname))||/^\/(projetos\/)?look-beer(\.html)?$/.test(location.pathname)||(/^\/livros\//.test(location.pathname)&&!/cerveja-artesanal/.test(location.pathname)));
 /* Olhar Atento (Danilo 25/12): NENHUM anuncio nesta pagina — nem lateral,
    nem de baixo, nem home. Sai antes de criar qualquer unidade. */
 if(/olhar-atento|girassol-calmo|kids|infantil/.test(location.pathname)){document.querySelectorAll('.ad,.adbar,.adnat,.rail,.lateral,[data-slot]').forEach(function(e){e.style.display='none'});return;}
 if(/^\/livros\//.test(location.pathname)&&!/cerveja-artesanal/.test(location.pathname)){document.querySelectorAll('.ad,.adbar,.adnat,.rail,.lateral').forEach(function(e){e.style.display='none'});return;} /* Olhar Atento: nenhum anuncio, incl. -cartoes (26/12) */
 var __houseIdx=0;var __houseReservados=(semBannerFinal&&!semTerceirosPath())?{}:{'Muse':1}; if(document.querySelector('[data-slot^="home-lateral"]'))__houseReservados={'PiraCidade':1,'Novelinhas':1,'Editora DPCorp':1,'Games DPCorp':1,'Arquivo Oculto':1}; /* home: fallback nao repete frente ja na lateral */var __houseUsados=Object.assign({},__houseReservados); /* Muse ja mora no banner final/fluxo: nao repete na lateral */
 function houseAd(w,h){
  var ads=[
   {n:'Muse',s:'da Meta',t:'Seu assistente pessoal de IA',cta:'muse.ai/join · Código S7FBUF',href:'https://muse.ai/join',g:'linear-gradient(160deg,#0A2A6B,#3b1d7a)'},
   {n:'PiraCidade',s:'',t:'Piracicaba e região, notícia todo dia',cta:'Acesse www.piracidade.com.br',href:'https://piracidade.com.br/',g:'linear-gradient(160deg,#062a4a,#0A2A6B 60%,#0e5a3a)'},
   {n:'Novelinhas',s:'Verticais',t:'Novelas verticais todo dia',cta:'Assistir',href:'/novelinhas.html',g:'linear-gradient(160deg,#3b0764,#831843)'},
   {n:'Editora DPCorp',s:'',t:'Livros para toda a família',cta:'Conhecer',href:'/editora.html',g:'linear-gradient(160deg,#123a8f,#0A2A6B 65%,#7a4a00)'},
   {n:'Games DPCorp',s:'',t:'Jogos para celular e Fire TV',cta:'Jogar',href:'/games.html',g:'linear-gradient(160deg,#12082e,#1d0b4a 60%,#0b4a5a)'},
   {n:'Arquivo Oculto',s:'',t:'Curiosidades e mistérios',cta:'Descobrir',href:'/arquivo-oculto.html',g:'linear-gradient(160deg,#030712,#1e1b4b)'},
   {n:'Look Beer',s:'',t:'Cerveja artesanal de Piracicaba',cta:'Conhecer',href:'/look-beer.html',g:'linear-gradient(160deg,#111111,#3a2a00)'},
   {n:'RBCTC',s:'',t:'Revista científica cervejeira',cta:'Ler',href:'/rbctc.html',g:'linear-gradient(160deg,#062a4a,#0e5a3a)'},
   {n:'Nomeiaê',s:'',t:'Concursos: material grátis e simulado',cta:'Estudar',href:'/nomeiae.html',g:'linear-gradient(160deg,#3b0764,#123a8f)'},
   {n:'Começa Certo',s:'',t:'Para pequenos comerciantes, sem comissão',cta:'Conhecer',href:'/projetos/comeca-certo.html',g:'linear-gradient(160deg,#7a4a00,#831843)'}
  ];
  var ad=null;
  for(var __hi=0;__hi<ads.length;__hi++){var __cand=ads[__houseIdx++%ads.length];if(!__houseUsados[__cand.n]){ad=__cand;break;}}
  if(!ad){__houseUsados=Object.assign({},__houseReservados);for(var __hj=0;__hj<ads.length;__hj++){var __c2=ads[__houseIdx++%ads.length];if(!__houseUsados[__c2.n]){ad=__c2;break;}}} /* so repete depois de esgotar as 6 frentes */
  __houseUsados[ad.n]=1;
  var a=document.createElement('a');a.className='dp-house-unit';
  a.href=ad.href;if(ad.href.indexOf('http')===0){a.target='_blank';a.rel='noopener sponsored';}
  a.setAttribute('aria-label','Publicidade: '+ad.n+' — '+ad.t);
  var alto=h>=500,medio=h>=200;
  a.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:'+(alto?'14px':'8px')
   +';color:#fff;text-align:center;padding:14px 12px;box-sizing:border-box;text-decoration:none;font-family:system-ui,sans-serif;background:'+ad.g;
  a.innerHTML='<span style="position:absolute;top:5px;left:8px;font-size:9px;letter-spacing:.08em;text-transform:uppercase;opacity:.65">Publicidade</span>'
   +'<span style="font-size:'+(w>=300?'34px':alto?'27px':'22px')+';font-weight:800;line-height:1.08">'+ad.n
   +(ad.s?'<span style="display:block;font-size:.55em;font-weight:600;opacity:.85">'+ad.s+'</span>':'')+'</span>'
   +'<span style="font-size:'+(medio?'14px':'12px')+';line-height:1.35;opacity:.94;max-width:92%">'+ad.t+'</span>'
   +'<span style="background:#FFD23F;color:#0A2A6B;font-weight:800;font-size:13px;padding:6px 14px;border-radius:999px;line-height:1.25">'+ad.cta+'</span>';
  return a;
 }
 function unidade(w,h,key,semRotulo){
  w=w||160;h=h||600;key=key||(w===300&&h===250?ZONA300250:(h<=300?ZONA160300:ZONA160600)); /* chave pela zona do tamanho do slot */
  var u=document.createElement('div');
  u.style.cssText='position:relative;margin:0 auto;width:'+w+'px;height:'+h+'px;flex:none;background:linear-gradient(160deg,#0A2A6B,#050B18 70%);border-radius:8px;overflow:hidden';
  /* Fallback real (Danilo 28/12/2026): se a Adsterra nao preencher,
     o espaco mostra propaganda propria do grupo/Muse clicavel —
     nunca caixa vazia 'DPCorp Publicidade'. Atras do iframe: se a
     Adsterra preencher, cobre; se nao, o house aparece e clica. */
  var semTerceiros=semTerceirosPath(); var house=houseAd(w,h);
  u.appendChild(house);
  if(!semRotulo){var rot=document.createElement('small');rot.style.cssText='display:block;opacity:.75;font-size:10px;line-height:14px;color:#93a7c9;position:relative';rot.textContent='Publicidade';u.appendChild(rot);}
  var f=document.createElement('iframe');f.width=w;f.height=h;f.title='Publicidade';
  f.style.cssText='border:0;background:transparent;width:'+w+'px;height:'+h+'px;overflow:hidden;display:block;margin:0 auto;position:relative';f.setAttribute('scrolling','no');f.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox');f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
  f.srcdoc='<!doctype html><html><head><style>html,body{background:transparent;margin:0}</style></head><body style="margin:0;background:transparent"><script>atOptions={\'key\':\''+key+'\',\'format\':\'iframe\',\'height\':'+h+',\'width\':'+w+',\'params\':{}};new MutationObserver(function(){if(document.querySelector("img,iframe,video,canvas,a[href]"))parent.postMessage("dp-ad-filled","*")}).observe(document.documentElement,{childList:true,subtree:true});<\/script><script data-cfasync="false" src="https://bauval.org/22/'+key+'"><\/script></body></html>';
  if(!semTerceiros&&__consentido)u.appendChild(f);
  var __preencheu=false;
  function __ouvir(ev){if(ev.source===f.contentWindow&&ev.data==='dp-ad-filled'){__preencheu=true;window.removeEventListener('message',__ouvir);}}
  window.addEventListener('message',__ouvir);
  setTimeout(function(){
   window.removeEventListener('message',__ouvir);
   if(!__preencheu)f.style.display='none'; /* vazio: house proprio assume */
  },__consentido?6000:800);
  return u;
 }
 function unidadeMuse(w,h){
  /* House ad Muse (Meta), indicacao Danilo 28/12/2026: ocupa o espaco
     existente no tamanho exato dele (728x90, 300x250 ou lateral), sem
     iframe/pop-up. Link + codigo sempre visiveis, desktop e celular. */
  var a=document.createElement('a');a.className='dp-muse-unit';
  a.href='https://muse.ai/join';a.target='_blank';a.rel='noopener sponsored';
  a.setAttribute('aria-label','Publicidade: Muse, da Meta — muse.ai/join, código de indicação S7FBUF');
  var largo=w>=600,estreito=w<=170;
  a.style.cssText='position:relative;display:flex;flex-direction:column'
   +';align-items:center;justify-content:center;gap:'+(largo?'6px':'7px')
   +';width:'+w+'px;height:'+h+'px;box-sizing:border-box;overflow:hidden;margin:0 auto;flex:none'
   +';padding:'+(largo?'10px 18px':'16px 12px')+';border-radius:8px;text-decoration:none;text-align:center'
   +';background:linear-gradient(135deg,#0A2A6B,#123a8f 55%,#3b1d7a);color:#fff;font-family:system-ui,sans-serif';
  /* 728x90 em 2 linhas: no celular o banner escala p/ ~384px e o
     codigo continua legivel, sem mudar a caixa/proporcao atual. */
  a.innerHTML='<span style="position:absolute;top:4px;left:8px;font-size:9px;letter-spacing:.08em;text-transform:uppercase;opacity:.65">Publicidade</span>'
   +'<span style="font-size:'+(largo?'28px':estreito?'27px':'36px')+';font-weight:800;line-height:1.05;white-space:nowrap">Muse <span style="font-size:.52em;font-weight:600;opacity:.85">da Meta</span>'
   +(largo?'<span style="font-size:16px;font-weight:600;opacity:.92"> — Seu assistente pessoal de IA</span>':'')+'</span>'
   +(largo?'':'<span style="font-size:'+(estreito?'12.5px':'15px')+';line-height:1.3;opacity:.92">Seu assistente pessoal de IA</span>')
   +'<span style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">'
   +'<span style="background:#FFD23F;color:#0A2A6B;font-weight:800;font-size:'+(largo?'15px':'13.5px')+';padding:5px 14px;border-radius:999px;white-space:nowrap">muse.ai/join</span>'
   +'<span style="font-size:'+(largo?'15px':'13px')+';white-space:nowrap">Código: <strong style="letter-spacing:.06em">S7FBUF</strong></span></span>';
  return a;
 }
 function encherMuse(el,w,h){
  if(!el||el.querySelector('.dp-muse-unit'))return;
  el.innerHTML='';el.style.padding='0';el.style.overflow='hidden';
  el.appendChild(unidadeMuse(w,h));
 }
 function coluna(){
  /* Danilo 26/12/2026: propaganda vertical, TRES anuncios empilhados
     de cada lado no desktop, tamanho fixo reservado 160x300 cada,
     fora do conteudo, sem reduzir a pagina nem alterar proporcao. */
  /* Danilo 27/12/2026 (print x exemplo): UM espaco 160x600 por lado,
     fora do conteudo, sem descer empilhado tirando a proporcao. */
  var c=document.createElement('div');
  var slot=document.createElement('div');
  slot.className='dp-ad-slot-vertical';
  slot.style.cssText='width:176px;height:640px;box-sizing:border-box;overflow:hidden;background:#050B18;border:1.5px dashed rgba(127,160,255,.38);border-radius:14px;padding-top:6px';
  slot.appendChild(unidade(160,600));
  c.appendChild(slot);
  return c;
 }
 function lateral(side,top){
  var d=document.createElement('div');d.className='dp-ad-lateral dp-ad-'+side;
  d.setAttribute('aria-label','Publicidade');
  d.style.cssText='position:absolute;top:'+top+'px;z-index:60;display:none;text-align:center;gap:8px';
  d.appendChild(coluna());
  document.body.appendChild(d);return d;
 }
 function topoLaterais(){var hero=document.querySelector('.dp-hero');if(hero){var r=hero.getBoundingClientRect();if(r.height>0)return Math.round(r.bottom+window.scrollY)+18;}return topoAbaixoCabecalho()+24;}
 function topoLateraisSeguro(){
  /* Danilo 25/12: lateral nao pode estourar por cima do rodape
     (faixa de marcas coberta). Termina antes do rodape, sem subir
     para o topo: so recua o necessario. */
  var t=topoLaterais();
  var f=document.querySelector('.dp-rodape-grupo,footer');
  if(f){var fr=f.getBoundingClientRect();
   if(fr.height>0){var limite=Math.round(fr.top+window.scrollY)-660;
    if(limite>=0&&t>limite)t=limite;}}
  return Math.max(0,t);
 }
 function topoAbaixoCabecalho(){
  var main=document.querySelector('main');
  if(main){var r=main.getBoundingClientRect();if(r.height>0)return Math.max(0,Math.round(r.top+window.scrollY));}
  var h=document.querySelector('.dp-topo-padrao,.dp-strip,header,.site-header,.main-header,.topbar');
  if(h){var hr=h.getBoundingClientRect();return Math.max(0,Math.round(hr.bottom+window.scrollY))+16;}
  return 140;
 }
 function anuncioHome(){
  if(/piracidade\.com\.br$/.test(location.hostname)||document.getElementById('pira-exato'))return; /* PiraCidade tem slots proprios: logica da home DPCorp (pathname '/') duplicava o banner Muse abaixo do rodape (Danilo 29/12/2026) */
  /* Home: espaco vazio abaixo do card Demonstracao, ao lado das Ultimas.
     Zona 300x250 propria (link diferente). So desktop (layout 2 colunas). */
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  var demo=document.querySelector('aside .demo-box');
  if(!demo||document.querySelector('.dp-ad-home'))return;
  var w=document.createElement('div');w.className='widget in dp-ad-home';
  w.setAttribute('aria-label','Publicidade');
  /* Danilo 25/12: sem sticky — o banner fica embaixo, no fim da
     coluna; sticky grudava no topo ao rolar ('nao desceu'). */
  w.style.cssText='padding:14px 12px;box-sizing:border-box;text-align:center;position:static';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap';
  row.appendChild(unidade(300,250,ZONA300250));
  w.appendChild(row);
  demo.parentNode.appendChild(w); /* fim da coluna: embaixo */
  var st=document.createElement('style');
  st.textContent='@media(max-width:1020px){.dp-ad-home{position:static!important}}';
  document.head.appendChild(st);
 }


 function anuncioHomeMeio(){
  if(/piracidade\.com\.br$/.test(location.hostname)||document.getElementById('pira-exato'))return; /* PiraCidade tem slots proprios: logica da home DPCorp (pathname '/') duplicava o banner Muse abaixo do rodape (Danilo 29/12/2026) */
  /* Home (Danilo 25/12): mais propaganda discreta no meio da pagina —
     300x250 rotulado no meio de baixo, apos as Ultimas do
     portal (Danilo 25/12: os 3 primeiros banners descem). Celular: 300px cabe em
     412px sem cortar o layout. Anti-duplicacao pela classe. */
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  /* Layout aprovado 26/12/2026: banner entre secoes mora no slot
     reservado da home (tamanho fixo no HTML); sem slot, nao insere
     (nada de caixa nova deslocando o layout). */
  var slot=document.querySelector('[data-dp-ad-slot="banner"]');
  if(slot){if(!slot.querySelector('.dp-muse-unit,iframe'))slot.appendChild(unidadeMuse(300,250));return;} /* home sem banner final: Muse mora neste 300x250 do meio */
  var main=document.querySelector('main.layout,main.wrap,main');
  if(!main||document.querySelector('.dp-ad-home-meio'))return;
  var w=document.createElement('div');w.className='dp-ad-home-meio';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='width:fit-content;max-width:calc(100vw - 28px);margin:30px auto 6px;padding:14px 16px 10px;box-sizing:border-box;text-align:center;border:1px solid rgba(127,160,255,.20);border-radius:16px;background:rgba(10,22,48,.35)';
  w.appendChild(unidadeMuse(300,250)); /* home: Muse no 300x250 do meio (sem banner final) */
  /* Danilo 25/12: meio de baixo — depois das Ultimas, nao antes.
     Antes do nativo (ultimo) quando o slot do nativo mora no main. */
  var natHome=document.querySelector('[id^="container-"]');
  var natWrapHome=natHome?natHome.closest('.ad,.dp-adsterra'):null;
  if(natWrapHome&&main.contains(natWrapHome))natWrapHome.parentNode.insertBefore(w,natWrapHome);
  else main.parentNode.insertBefore(w,main.nextSibling);
 }

 function anuncioHomeVazio(){
  if(/piracidade\.com\.br$/.test(location.hostname)||document.getElementById('pira-exato'))return; /* PiraCidade tem slots proprios: logica da home DPCorp (pathname '/') duplicava o banner Muse abaixo do rodape (Danilo 29/12/2026) */
  /* Home (Danilo 25/12): propaganda no espaco vazio de baixo, entre
     o bloco do grupo e a prateleira descida (antes do rodape).
     Faixa discreta rotulada 2x300x250; celular: so 1 unidade, sem
     cortar nem encolher o layout. Anti-duplicacao pela classe. */
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  if(document.querySelector('.dp-ad-home-vazio'))return;
  var alvo=document.querySelector('.brandbar')||document.getElementById('prateleira');
  if(!alvo||!alvo.parentNode)return;
  var st=document.createElement('style');
  st.textContent='@media(max-width:700px){.dp-ad-home-vazio .dp-ad-2{display:none!important}}'
   +'.dp-ad-home-vazio iframe{max-width:100%}';
  document.head.appendChild(st);
  var w=document.createElement('div');w.className='dp-ad-home-vazio';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='box-sizing:border-box;text-align:center;margin:22px auto 2px;'
   +'padding:12px 10px;border:1px solid rgba(127,160,255,.20);border-radius:14px;'
   +'background:rgba(10,22,48,.35);max-width:760px;width:calc(100% - 28px)';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:16px;justify-content:center;flex-wrap:wrap';
  row.appendChild(unidade(300,250,ZONA300250));
  var segunda=unidade(300,250,ZONA300250);
  segunda.className='dp-ad-2';
  row.appendChild(segunda);w.appendChild(row);
  alvo.parentNode.insertBefore(w,alvo);
 }
 function anuncioPiraCidade(){
  /* PiraCidade (Danilo 25/12): muito espaco vazio na coluna lateral —
     propaganda discreta ali: 300x250 abaixo do box Sobre, so desktop
     (grid de 2 colunas), sticky proprio para acompanhar a rolagem sem
     cortar o layout. Mobile: nada extra (ja tem o nativo de baixo). */
  if(!/^\/piracidade(\.html)?$/.test(location.pathname))return;
  if(document.getElementById('pira-exato'))return; /* design exato: slots proprios, sem anuncio na pagina antiga oculta */
  var side=document.querySelector('aside.side');
  if(!side||document.querySelector('.dp-ad-piracidade'))return;
  var w=document.createElement('div');w.className='box dp-ad-piracidade';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='padding:12px 10px;box-sizing:border-box;text-align:center;position:sticky;top:64px';
  w.appendChild(unidade(300,250,ZONA300250));
  side.appendChild(w);
  side.style.position='static';
  function vis(){w.style.display=window.innerWidth>=1025?'block':'none';}
  vis();window.addEventListener('resize',vis);
 }

 function anuncioModalPiraCidade(){
  /* Danilo 28/12/2026: trafego da campanha cai direto no modal da
     materia — modal tinha ZERO anuncio (laterais/banner/nativo ficam
     atras). Reforco no fim da folha do modal, antes do Fechar:
     2x 300x250 Adsterra c/ fallback proprio/Muse em rotacao.
     Sem pop-up novo, sem mudar layout/proporcao da pagina. */
  if(!(/piracidade/.test(location.pathname)||/piracidade\.com\.br$/.test(location.hostname)))return;
  var sheet=document.querySelector('#modal .sheet');
  if(!sheet||sheet.querySelector('.dp-ad-modal'))return;
  var w=document.createElement('div');w.className='dp-ad-modal';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin:18px 0 6px';
  w.appendChild(unidade(300,250,ZONA300250));
  var m=document.createElement('div');m.style.cssText='position:relative;width:300px;height:250px;flex:none;overflow:hidden;border-radius:8px';
  m.appendChild(unidadeMuse(300,250));w.appendChild(m);
  var close=document.getElementById('mClose');
  if(close&&close.parentNode===sheet)sheet.insertBefore(w,close);else sheet.appendChild(w);
 }
 function anuncioAppsJogos(){
  /* Apps/jogos/projetos (Danilo 25/12): paginas extensas e fora do
     padrao — encurtar (CSS compacto, mesmo conteudo/identidade) e
     mais propaganda discreta: +1 banner 300x250 no fluxo (celular
     incluido). Jogos/Games seguem SEM nativo de baixo (restricao
     familiar); Olhar Atento nem chega aqui. Anti-duplicacao. */
  var path=location.pathname;
  var isLista=/^\/(aplicativos|games)(\.html)?$/.test(path);
  var isProj=/^\/projetos\/[a-z0-9-]+\.html$/.test(path);
  if(!isLista&&!isProj)return;
  if(document.querySelector('.dp-ad-apps'))return;
  var st=document.createElement('style');st.id='dp-apps-compacto';
  st.textContent=
   '.proj-hero{padding-top:18px!important;padding-bottom:14px!important}'
  +'.proj-card{padding:16px!important;margin-bottom:14px!important}'
  +'.proj-grid{gap:14px!important}'
  +'.galeria-grid,.manual-grid{gap:10px!important}'
  +'.gal-card img{max-height:220px;object-fit:cover;width:100%}'
  +'.manual-step img{max-height:260px;object-fit:contain}'
  +'main section{padding-top:18px!important;padding-bottom:18px!important}'
  +'.wrap .grid{gap:12px!important}.wrap .card{padding:14px!important}'
  +'.page-link,.demo,.btn{opacity:1!important;visibility:visible!important}'
  +'@media(max-width:640px){.gal-card img{max-height:160px}'
  +'.manual-step img{max-height:200px}.proj-card{padding:12px!important}}';
  document.head.appendChild(st);
  var w=document.createElement('div');w.className='dp-ad-apps';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='max-width:min(340px,100vw);margin:18px auto;padding:10px;'
   +'box-sizing:border-box;text-align:center;overflow:hidden';
  /* Games/jogos (familiar, sem banner final/nativo): este 300x250 do
     fluxo e' o Muse, visivel tambem no celular. Apps: segue Adsterra
     aqui e o Muse vai no banner final. */
  var mpApps=path.match(/^\/projetos\/([a-z0-9-]+)\.html$/);
  var familiarApps=/^\/games(\.html)?$/.test(path)||(mpApps&&JOGOS_FAM.indexOf(mpApps[1])>=0);
  w.appendChild(familiarApps?unidadeMuse(300,250):unidade(300,250,ZONA300250));
  /* Danilo 28/12/2026: banner no FINAL da pagina, nao no topo/meio. */
  var f=document.querySelector('.dp-ad-banner-970,.dp-adsterra,.dp-rodape-grupo,footer');
  if(f&&f.parentNode)f.parentNode.insertBefore(w,f);
  else document.body.appendChild(w);
 }

 function faixaAd(classe,comMuse){
  var w=document.createElement('div');w.className=classe;
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='box-sizing:border-box;text-align:center;margin:22px auto 2px;'
   +'padding:12px 10px;border:1px solid #f0e5c3;border-radius:14px;background:#faf6e9;max-width:760px';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:16px;justify-content:center;flex-wrap:wrap';
  /* Look Beer sem banner final: 1a faixa leva o Muse na 1a unidade
     (a que fica visivel no celular); 2a unidade segue Adsterra. */
  row.appendChild(comMuse?unidadeMuse(300,250):unidade(300,250,ZONA300250));
  var segunda=unidade(300,250,ZONA300250);
  segunda.className='dp-ad-2';
  row.appendChild(segunda);w.appendChild(row);return w;
 }
 function anuncioLookBeer(){
  /* Look Beer (Danilo 25/12): pagina extensa — mais propaganda discreta:
     faixa 2x300x250 apos o catalogo e 1 apos o manual (celular: 1 por
     faixa, segunda unidade some). Nativo de baixo e laterais >=1700px
     continuam. Sem pop-up/push. */
  if(!/^\/(projetos\/)?look-beer(\.html)?$/.test(location.pathname))return;
  if(document.querySelector('.dp-ad-lookbeer'))return;
  var cat=document.getElementById('catalogo-look-beer');
  if(!cat||!cat.parentNode){
   var alvoL=document.querySelector('.dp-adsterra,.dp-rodape-grupo,footer');
   if(alvoL&&alvoL.parentNode)alvoL.parentNode.insertBefore(faixaAd('dp-ad-lookbeer',true),alvoL);
   return;
  }
  var st=document.createElement('style');
  st.textContent='@media(max-width:700px){.dp-ad-lookbeer .dp-ad-2,'
   +'.dp-ad-lookbeer-manual .dp-ad-2{display:none!important}}'
   +'.dp-ad-lookbeer iframe,.dp-ad-lookbeer-manual iframe{max-width:100%}';
  document.head.appendChild(st);
  cat.parentNode.insertBefore(faixaAd('dp-ad-lookbeer',true),cat.nextSibling);
  var man=document.getElementById('manual');
  if(man&&man.parentNode)
   man.parentNode.insertBefore(faixaAd('dp-ad-lookbeer-manual'),man.nextSibling);
 }

 function anuncioSobre(){
  /* Sobre (Danilo 25/12): mais propaganda — faixa 2x 300x250 apos a
     secao das frentes, sem cortar o layout (celular: so 1 unidade).
     Zona 300x250 existente; nativo de baixo e laterais >=1700px
     continuam como estao. */
  if(!/^\/sobre(\.html)?$/.test(location.pathname))return;
  if(document.querySelector('.dp-ad-sobre'))return;
  var alvo=document.getElementById('frentes');
  if(!alvo||!alvo.parentNode)return;
  var w=document.createElement('div');w.className='dp-ad-sobre';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='box-sizing:border-box;text-align:center;margin:26px auto 4px;'
   +'padding:12px 10px;border:1px solid #12344a;border-radius:14px;background:#0a1622;max-width:760px';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:16px;justify-content:center;flex-wrap:wrap';
  row.appendChild(unidade(300,250,ZONA300250));
  var segunda=unidade(300,250,ZONA300250);
  segunda.className='dp-ad-sobre-2';
  row.appendChild(segunda);
  w.appendChild(row);
  var st=document.createElement('style');
  st.textContent='@media(max-width:700px){.dp-ad-sobre-2{display:none!important}}'
   +'.dp-ad-sobre iframe{max-width:100%}';
  document.head.appendChild(st);
  alvo.parentNode.insertBefore(w,alvo.nextSibling);
 }

 function anuncioNovelinhas(){
  /* Novelinhas (Danilo 25/12): muito espaco vazio -> mais propaganda.
     1) Coluna lateral do catalogo: o painel de ranking e curto e a lista
        de novelas e longa; o anuncio mora abaixo do painel, sticky
        proprio, preenchendo o vazio sem cortar o layout.
     2) Entre as novelas (apos a 4a): 300x250 centrado no fluxo.
     Zona 300x250 existente; mobile cabe (300px) e nao corta. */
  if(!/^\/novelinhas(\.html)?$/.test(location.pathname))return;
  if(document.querySelector('.dp-ad-novelinhas'))return;
  function caixa(extra){
   var w=document.createElement('div');w.className='dp-ad-novelinhas';
   w.setAttribute('aria-label','Publicidade');
   w.style.cssText='box-sizing:border-box;text-align:center;padding:12px 10px;'
    +'border:1px solid #4b256e;border-radius:20px;background:#211036;'+extra;
   w.appendChild(unidade(300,250,ZONA300250));
   return w;
  }
  var aside=document.querySelector('.layout > aside.panel');
  if(aside&&aside.parentNode){
   var col=document.createElement('div');col.className='dp-ad-novelinhas-col';
   col.style.cssText='min-width:0';
   aside.parentNode.insertBefore(col,aside);col.appendChild(aside);
   aside.style.position='static';
   var w=caixa('margin-top:18px;position:sticky;top:150px');
   col.appendChild(w);
   function vis(){var desk=window.innerWidth>900;
    w.style.position=desk?'sticky':'static';
    w.style.maxWidth=desk?'none':'340px';
    w.style.marginLeft=desk?'0':'auto';w.style.marginRight=desk?'0':'auto';}
   vis();window.addEventListener('resize',vis);
  }
  var novelas=document.querySelectorAll('.layout .novela');
  if(novelas.length>=5){
   var meio=caixa('margin:4px auto 20px;max-width:340px');
   novelas[3].parentNode.insertBefore(meio,novelas[4]);
  }
 }

 function anuncioPrivacidade(){
  /* Privacidade (Danilo 25/12): mais propaganda — 300x250 como celula
     da grade de secoes, apos a 5a secao, sem cortar o layout (cabe no
     celular: 300px). Zona 300x250 existente; nativo de baixo e
     laterais >=1700px continuam como estao. */
  if(!/^\/privacidade(\.html)?$/.test(location.pathname))return;
  if(document.querySelector('.dp-ad-privacidade'))return;
  var secs=document.querySelectorAll('main.wrap > section');
  if(secs.length<6)return;
  var w=document.createElement('div');w.className='dp-ad-privacidade';
  w.setAttribute('aria-label','Publicidade');
  w.style.cssText='box-sizing:border-box;text-align:center;padding:12px 10px;'
   +'border:1px solid #12344a;border-radius:14px;background:#0a1622;'
   +'align-self:center;justify-self:center;width:100%;max-width:340px';
  w.appendChild(unidade(300,250,ZONA300250));
  secs[4].parentNode.insertBefore(w,secs[5]);
 }
 function criarBannerFinal(){
  if(semBannerFinal||document.querySelector('.dp-ad-banner-970'))return;
  var bw2=document.createElement('div');bw2.className='dp-ad-banner-970';bw2.setAttribute('aria-label','Publicidade');
  bw2.style.cssText='width:728px;max-width:calc(100vw - 28px);height:118px;box-sizing:border-box;overflow:hidden;margin:22px auto;text-align:center;display:flex;flex-direction:column;align-items:flex-start;background:#050B18;border:1.5px dashed rgba(127,160,255,.38);border-radius:14px;color:#93a7c9';
  bw2.innerHTML='<small style="display:block;opacity:.75;font-size:10px;line-height:16px;color:#93a7c9;align-self:center">Publicidade · 728 × 90</small>';
  var alvoB=document.querySelector('.dp-adsterra,.ad.native,.ad.ad-nativo,.adnat,.dp-rodape-grupo,footer');
  if(alvoB&&alvoB.parentNode)alvoB.parentNode.insertBefore(bw2,alvoB);else document.body.appendChild(bw2);
  bw2.appendChild(unidadeMuse(728,90)); /* banner final = house Muse (28/12/2026), mesmo tamanho de antes */
  var fb=bw2.querySelector('.dp-muse-unit');
  function escB(){if(!fb)return;var e2=Math.min(1,(window.innerWidth-28)/728);fb.style.transform='scale('+e2+')';fb.style.transformOrigin='left top';bw2.style.height=Math.round(118*e2)+'px';}
  escB();window.addEventListener('resize',escB);
 }
 function preencherNovos(){
  /* Paginas novas aprovadas 27/12/2026 (home/Games/Apps/Novelinhas/
     Look Beer): os espacos reservados ja existem no HTML com tamanho
     fixo, mas as paginas perderam o include do dp-padrao/dp-adsterra
     e os anuncios nao abriam (so placeholder). Aqui preenche os
     espacos existentes sem criar caixa nova nem alterar proporcao;
     empilha unidade extra onde sobra vazio lateral (Look Beer e
     Novelinhas, pedido Danilo 27/12). Games: restricao familiar
     mantida — laterais sim, 970/nativo de baixo nao. */
  var lat=document.querySelectorAll('.lateral .ad,.rail .ad,.side.l,.side.r,.lat .adbox,.ad-rail .ad-slot');
  /* Cidades PiraCidade: banner e' class="ad banner" (sem .ad-970) e
     nunca era preenchido; data-dp-ad e' a marca confiavel do slot. */
  /* 27/12/2026: apresentacoes/conta/portfolio usam .ad.banner/.ad.native
     (31 paginas) e nao casavam com o seletor — ficava "Espaco reservado"
     visivel, parecendo anuncio nao configurado. Nativo explicito tem
     prioridade sobre o generico main .ad (que pegava slot errado). */
  var b970=document.querySelector('.ad.ad-970,.adbar,.dp-ad-970,[data-dp-ad="970x90"],.ad.banner,.banner.dp-ad-970');
  var nat=document.querySelector('.ad.ad-nativo,.adnat,.dp-ad-native,.ad.native,.native[data-dp-ad-slot],[data-dp-ad="nativo"]')
   ||document.querySelector('main .ad:not(.ad-970):not(.ad-nativo):not(.dp-ad-extra):not(.banner)');
  if(!lat.length&&!b970&&!nat)return false;
  var path=location.pathname;
  var mpF=path.match(/^\/projetos\/([a-z0-9-]+)\.html$/);
  var familiar=semTerceirosPath(); /* livros/Editora infantil: 970/nativo reservados */
  function encher(el,w,h,key){
   if(!el||el.querySelector('iframe')||el.querySelector('.dp-house-unit'))return;
   el.innerHTML='';el.style.padding='0';el.style.overflow='hidden';
   var u=unidade(w,h,key,true);
   el.appendChild(u);
  }
  function extra(mae,h,classe){
   var d=document.createElement('div');d.className=classe||'ad dp-ad-extra';
   d.setAttribute('aria-label','Publicidade');
   d.style.cssText='width:160px;height:'+h+'px;flex:none;box-sizing:border-box';
   mae.appendChild(d);return d;
  }
  /* Empilhados nos vazios laterais (fora do conteudo) */
  if(/look-beer/.test(path)){
   document.querySelectorAll('.rail').forEach(function(r){
    r.style.maxHeight='calc(100vh - 104px)';r.style.overflow='hidden';
    if(!r.querySelector('.dp-ad-extra'))extra(r,200);
   });
  }
  if(/^\/novelinhas(\.html)?$/.test(path)){
   document.querySelectorAll('.lateral').forEach(function(l){
    if(!l.querySelector('.dp-ad-extra')){extra(l,300);extra(l,300);}
   });
  }
  if((path==='/'||path==='/index.html')&&!/piracidade\.com\.br$/.test(location.hostname)&&!document.getElementById('pira-exato')&&!document.querySelector('[data-slot^="home-lateral"]')){
   var st=document.createElement('style');
   st.textContent='.dp-side-extra{position:fixed;top:734px;width:160px;height:200px;'
    +'display:none;z-index:5;border:1px dashed #2a3a66;border-radius:10px;'
    +'background:#060d22;overflow:hidden}'
    +'.dp-side-extra.l{left:calc(50% - 790px)}.dp-side-extra.r{right:calc(50% - 790px)}'
    +'@media(min-width:1540px){.dp-side-extra{display:block}}';
   document.head.appendChild(st);
   document.querySelectorAll('.side').forEach(function(s){
    var lado=s.classList.contains('l')?'l':'r';
    if(!document.querySelector('.dp-side-extra.'+lado)){
     var d=document.createElement('div');
     d.className='dp-side-extra '+lado;d.setAttribute('aria-label','Publicidade');
     document.body.appendChild(d);
    }
   });
  }
  function visivel(el){
   var r=el.getBoundingClientRect();
   return r.width>0&&r.height>0&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
  }
  function encherLaterais(){
   var stR=document.getElementById('dp-rail-fix');if(!stR){stR=document.createElement('style');stR.id='dp-rail-fix';stR.textContent='.rail{flex-direction:column}html,body{overflow-x:clip!important}';document.head.appendChild(stR);}
   document.querySelectorAll('.rail,.lateral').forEach(function(r){var ads=r.querySelectorAll(':scope > .ad, :scope > .adbox');ads.forEach(function(a,i){if(i>=6)a.style.display='none';});});
   document.querySelectorAll('.lateral .ad,.rail .ad,.lat .adbox,.ad-rail .ad-slot').forEach(function(el){
    if(!visivel(el))return;
    var h=parseInt(el.style.height,10)||(el.classList.contains('adbox')?200:600);
    encher(el,160,h);
   });
   document.querySelectorAll('.side.l,.side.r').forEach(function(el){if(visivel(el))encher(el,160,600);});
   document.querySelectorAll('.dp-side-extra').forEach(function(el){if(visivel(el))encher(el,160,200);});
  }
  encherLaterais();window.addEventListener('resize',encherLaterais);
  if(!familiar){
   if(b970){
    /* Banner final 728x90 = house Muse (Danilo 28/12/2026), no slot
       existente, antes do nativo de baixo. Zona Adsterra 728 (KEY728)
       fica reservada; laterais/nativo seguem Adsterra. */
    if(semBannerFinal){b970.style.display='none';}
    else{
     /* Danilo 27/12: banner largo 728x90 no FINAL da pagina, antes do
        nativo (ultimo) e do rodape, um so, sem duplicar. */
     var alvoF=nat||document.querySelector('.dp-rodape-grupo,footer');
     if(alvoF&&alvoF.parentNode&&b970.nextSibling!==alvoF)alvoF.parentNode.insertBefore(b970,alvoF);
     b970.style.width='728px';b970.style.maxWidth='calc(100vw - 28px)';
     b970.style.height='90px';b970.style.margin='22px auto';
     /* 27/12/2026: flex center + scale cortava o banner no celular
        (iframe 728 centrado num slot de 384 vazava p/ esquerda,
        x=-154 em Aplicativos/Novelinhas). Alinhar a esquerda antes
        de escalar: no desktop o slot tem 728 exatos, nada muda. */
     b970.style.display='flex';b970.style.alignItems='flex-start';b970.style.justifyContent='flex-start';b970.style.overflow='hidden';
     encherMuse(b970,728,90);
     var f728=b970.querySelector('.dp-muse-unit');
     function esc728(){if(!f728)return;var esc=Math.min(1,(window.innerWidth-28)/728);f728.style.transform='scale('+esc+')';f728.style.transformOrigin='left top';b970.style.height=Math.round(90*esc)+'px';}
     esc728();window.addEventListener('resize',esc728);
    }
   }
   if(nat&&!document.getElementById('container-'+ZONANATIVE+'')){
    nat.innerHTML='<small style="display:block;opacity:.6;font-size:10px;line-height:14px">Publicidade</small>'
     +'<div id="container-'+ZONANATIVE+'"></div>';
    nat.style.padding='0';nat.style.overflow='hidden';nat.style.justifyContent='flex-start';
    var s=document.createElement('script');s.async=true;
    s.setAttribute('fetchpriority','high');s.setAttribute('data-cfasync','false');
    s.src='https://bauval.org/21/'+ZONANATIVE+'';
    if(__consentido)document.body.appendChild(s);
   }
  }else{
   /* Familiar (Games/jogos/livros): 970/nativo nao preenchem por
      restricao — esconder a caixa "Espaco reservado" vazia em vez de
      parecer anuncio nao configurado. Conteudo/proporcao intactos. */
   if(b970)b970.style.display='none';
   if(nat)nat.style.display='none';
  }
  if(!familiar&&!b970)criarBannerFinal();
  if(!lat.length)lateraisGenericas();
  /* anuncioPrivacidade removido: pagina legal sem anuncio (30/12/2026) */anuncioSobre();anuncioLookBeer();anuncioHomeMeio();anuncioPiraCidade();anuncioModalPiraCidade();anuncioNovelinhas();anuncioAppsJogos();
  if(!familiar&&!nat&&!document.getElementById('container-'+ZONANATIVE+'')){
   var nw=document.createElement('div');nw.className='dp-adsterra';nw.setAttribute('aria-label','Publicidade');
   nw.style.cssText='max-width:900px;margin:20px auto;padding:10px 16px;text-align:center;box-sizing:border-box';
   nw.innerHTML='<small style="display:block;opacity:.6">Publicidade</small><div id="container-'+ZONANATIVE+'"></div>';
   var ft=document.querySelector('.dp-rodape-grupo,footer');if(ft&&ft.parentNode)ft.parentNode.insertBefore(nw,ft);else document.body.appendChild(nw);
   var sn=document.createElement('script');sn.async=true;sn.setAttribute('data-cfasync','false');sn.src='https://bauval.org/21/'+ZONANATIVE+'';if(__consentido)document.body.appendChild(sn);
  }
  return true;
 }
 function lateraisGenericas(){
  if(document.querySelector('.dp-ad-lateral'))return;
  var st=document.createElement('style');
  st.textContent='@media(min-width:1650px){.dp-ad-left{left:clamp(8px,calc((100vw - 1280px)/2 - 176px),280px)}.dp-ad-right{right:clamp(8px,calc((100vw - 1280px)/2 - 176px),280px)}}';
  document.head.appendChild(st);
  var top=topoLateraisSeguro();
  var L=lateral('left',top),R=lateral('right',top);
  function vis(){
   var cont=document.querySelector('main,.wrap,.layout');
   var cw=cont?Math.min(cont.getBoundingClientRect().width,1280):1020;
   var on=(window.innerWidth-cw)/2>=192;
   L.style.display=R.style.display=on?'flex':'none';
   if(on){var m=Math.max(8,Math.round((window.innerWidth-cw)/2)-184);
    L.style.left=m+'px';R.style.right=m+'px';}
  }
  vis();window.addEventListener('resize',vis);
  function realinha(){var t=topoLateraisSeguro()+'px';L.style.top=t;R.style.top=t;}
  window.addEventListener('load',realinha);window.addEventListener('resize',realinha);setTimeout(realinha,1200);
 }
 function fallbackNativo(){
  setTimeout(function(){
   var c=document.getElementById('container-'+ZONANATIVE+'');
   if(!c||c.innerHTML.replace(/\s/g,'').length>80)return;
   var card=function(href,nome,txt,grad){
    return '<a href="'+href+'" style="flex:1 1 180px;max-width:260px;color:#fff;text-decoration:none;border-radius:12px;padding:16px 14px;background:'+grad+';font-family:system-ui,sans-serif;text-align:left">'
     +'<strong style="display:block;font-size:17px;line-height:1.2">'+nome+'</strong>'
     +'<span style="display:block;font-size:13px;opacity:.92;margin-top:5px;line-height:1.4">'+txt+'</span></a>';
   };
   /* proprio sem repetir: fallback so com frentes ainda nao usadas na pagina */
   var cards=[
    ['Muse','https://muse.ai/join','Muse da Meta','Seu assistente pessoal de IA · muse.ai/join · Código S7FBUF','linear-gradient(135deg,#0A2A6B,#3b1d7a)'],
    ['PiraCidade','https://piracidade.com.br/','PiraCidade','Piracicaba e região, notícia todo dia','linear-gradient(135deg,#062a4a,#0e5a3a)'],
    ['Novelinhas','/novelinhas.html','Novelinhas Verticais','Novelas verticais todo dia','linear-gradient(135deg,#3b0764,#831843)'],
    ['Editora DPCorp','/editora.html','Editora DPCorp','Livros para toda a família','linear-gradient(135deg,#123a8f,#7a4a00)'],
    ['Games DPCorp','/games.html','Games DPCorp','Jogos para celular e Fire TV','linear-gradient(135deg,#12082e,#0b4a5a)'],
    ['Arquivo Oculto','/arquivo-oculto.html','Arquivo Oculto','Curiosidades e mistérios','linear-gradient(135deg,#030712,#1e1b4b)']
   ].filter(function(x){return !__houseUsados[x[0]];});
   if(!cards.length)return;
   c.innerHTML='<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;padding:14px">'
    +cards.map(function(x){return card(x[1],x[2],x[3],x[4]);}).join('')
    +'</div>';
  },6000);
 }
 function dedupBanner(){
  /* Danilo 29/12/2026: banner ainda duplicado — trava dura: UM banner
     Muse visivel por pagina (fora do modal) e UM slot 728; extras
     (home-meio/lateral/fallback/cache) sao removidos. */
  var muses=[].slice.call(document.querySelectorAll('.dp-muse-unit')).filter(function(m){return !m.closest('#modal')});
  var pref=muses.filter(function(m){return m.closest('.ad.banner,.ad-970,[data-dp-ad="970x90"]')})[0]||muses[0];
  muses.forEach(function(m){
   if(m===pref)return;
   var box=m.closest('.dp-ad-home-meio,.dp-ad-banner-970,.ad.banner,.ad-970')||m;
   box.remove();
  });
  /* fallback nativo traz card Muse: duplicava com o banner final */
  if(pref)document.querySelectorAll('#container-'+ZONANATIVE+' a[href*="muse.ai/join"]').forEach(function(a){a.remove()});
  var slots=document.querySelectorAll('[data-dp-ad="970x90"],.dp-ad-banner-970');
  slots.forEach(function(el,i){if(i>0)el.remove();});
 }
 function run(){
  if(document.getElementById('container-'+ZONANATIVE+''))return;
  if(preencherNovos()){dedupBanner();setTimeout(dedupBanner,6500);return;}
  /* Restricao familiar (Danilo 25/12): Editora/livraria infantil e Games —
     sem anuncio de baixo, pois a zona nao restringe criativo por pagina (so
     adult ads off na conta); ficam so as laterais. Zona familiar de verdade
     exige criar/restringir categorias na conta Adsterra. */
  var mp=location.pathname.match(/^\/projetos\/([a-z0-9-]+)\.html$/);
  var infantil=semTerceirosPath();
  if(!infantil){
   var wrap=document.createElement('div');wrap.className='dp-adsterra';wrap.setAttribute('aria-label','Publicidade');
   wrap.style.cssText='max-width:900px;min-height:130px;margin:20px auto;padding:10px 16px;text-align:center;box-sizing:border-box';
   wrap.innerHTML='<small style="display:block;opacity:.6;margin-bottom:6px">Publicidade</small><div id="container-'+ZONANATIVE+'"></div>';
   var slotN=document.querySelector('[data-dp-ad-slot="nativo"]');
   if(slotN){wrap.style.margin='0 auto';wrap.style.minHeight='0';slotN.appendChild(wrap);}
   else{var f=document.querySelector('.dp-rodape-grupo,footer');
   if(f&&f.parentNode)f.parentNode.insertBefore(wrap,f);
   else{var m=document.querySelector('main,article');if(m)m.appendChild(wrap);else document.body.appendChild(wrap);}}
   var s=document.createElement('script');s.async=true;s.setAttribute('fetchpriority','high');s.setAttribute('data-cfasync','false');
   s.src='https://bauval.org/21/'+ZONANATIVE+'';if(__consentido)document.body.appendChild(s); /* terceiro so apos consentimento */
   /* Layout aprovado 26/12/2026: espaco reservado nao some se nao
      preencher — sumir deslocava o layout (CLS). */
  }
  /* Sem padding no body (cortava/espremia o layout, ex. Games --pad usa
     100vw): banner so na margem livre, fora do conteudo de ate ~1280px.
     Em 1700px a margem e 210px/lado, o banner de 160px cabe com folga. */
  lateraisGenericas();
  if(!infantil)criarBannerFinal();
  /* anuncioPrivacidade removido: pagina legal sem anuncio (30/12/2026) */
  anuncioSobre();
  anuncioLookBeer();
  anuncioHomeMeio();
  anuncioPiraCidade();
  anuncioModalPiraCidade();
  anuncioNovelinhas();
  anuncioAppsJogos();dedupBanner();setTimeout(dedupBanner,6500);
 }
 function bannerCookiesPira(){
  if(!__ehPira||__c)return;
  var bar=document.createElement('div');bar.setAttribute('role','dialog');bar.setAttribute('aria-label','Cookies');
  bar.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;background:#fff;color:#0f172a;border:1px solid #cbd5e1;border-radius:14px;padding:14px 18px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;box-shadow:0 12px 32px rgba(15,23,42,.2);font-family:system-ui,sans-serif';
  bar.innerHTML='<span>Usamos cookies para melhorar sua experiência e exibir publicidade. Você aceita?</span>';
  var ok=document.createElement('button');ok.textContent='Aceitar';ok.style.cssText='border-radius:999px;padding:9px 16px;cursor:pointer;font-weight:700;background:#071f3d;color:#fff;border:0';
  ok.addEventListener('click',function(){try{localStorage.setItem('dp-cookies','aceito')}catch(e){}location.reload()});
  var no=document.createElement('button');no.textContent='Recusar';no.style.cssText='border-radius:999px;padding:9px 16px;cursor:pointer;font-weight:700;background:#fff;color:#071f3d;border:1px solid #cbd5e1';
  no.addEventListener('click',function(){try{localStorage.setItem('dp-cookies','recusado')}catch(e){}bar.remove()});
  bar.appendChild(ok);bar.appendChild(no);document.body.appendChild(bar);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();fallbackNativo();bannerCookiesPira();});else{run();fallbackNativo();bannerCookiesPira();}
})();

/* PiraCidade — correcoes auditoria Salvaltion 29/12/2026 (global, so PiraCidade) */
(function(){
 if(window.__piraAuditoria)return;window.__piraAuditoria=1;
 var host=location.hostname;
 if(!/piracidade\.com\.br$/.test(host)&&!document.getElementById('pira-exato'))return;
 function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
 ready(function(){
  var css=document.createElement('style');css.id='pira-auditoria-css';css.textContent=[
   '.topbar{white-space:normal!important;line-height:1.7}',
   '#pira-exato header{height:auto!important;min-height:64px;flex-wrap:wrap;padding-top:8px;padding-bottom:8px;row-gap:6px}',
   '#pira-exato nav{overflow-x:auto;max-width:100%;scrollbar-width:thin;padding-bottom:4px;-webkit-overflow-scrolling:touch}',
   '#pira-exato nav a:focus-visible,#pira-exato a:focus-visible,button:focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}',
   '#pira-exato .search{min-width:0!important;flex:0 1 150px;overflow:hidden;text-overflow:ellipsis}',
   '#pira-exato .chips{overflow-x:auto!important;-webkit-overflow-scrolling:touch}',
   '#pira-exato .meta{font-size:13px!important;color:#dbeafe!important}',
   '#pira-exato .chips .lab{color:#bfdbfe!important}',
   '@media(min-width:1025px){.bottombar{display:none!important}}',
   '@media(max-width:640px){#pira-exato header{gap:10px}#pira-exato nav{order:3;width:100%;margin-left:0}#pira-exato .search{display:none}.topbar a{margin:0 6px}}',
   '.pira-vazio{padding:28px 16px;text-align:center;color:#dbeafe;font-size:16px}',
   '[class*="modal"]{max-width:min(760px,96vw)!important}',
   '[class*="modal"] p,[class*="modal"] h1,[class*="modal"] h2{padding-right:28px}'
  ].join('\n');document.head.appendChild(css);
  /* rota antiga #/noticia/<slug> -> #<slug> */
  var m=location.hash.match(/^#\/noticia\/([A-Za-z0-9_-]+)/);
  if(m)location.hash='#'+m[1];
  /* textos/titulos errados + padronizacao 25 cidades */
  document.querySelectorAll('h1,h2,h3,.muted,.sub,p,span,div').forEach(function(e){
   if(e.children.length)return;var t=e.textContent;
   var n=t.replace('Cultura por cidade','Notícias por cidade')
          .replace(/(\d+) notícia\(s\) de notícias/g,'$1 notícias')
          .replace(/(\d+) notícia\(s\)/g,'$1 notícias')
          .replace(/(\d+) item\(ns\)/g,'$1 itens');
   if(n!==t)e.textContent=n;
  });
  if(/24 cidades da RMP/.test(document.title))document.title=document.title.replace('das 24 cidades da RMP','de Piracicaba e das outras 24 cidades da RMP');
  /* Ver todas: nao prometer arquivo na home; aponta p/ noticias e rotula limite */
  document.querySelectorAll('a').forEach(function(a){
   var t=(a.textContent||'').trim();
   if(/^Ver todas/.test(t)){
     var href=a.getAttribute('href')||'';
     if(href==='/'||href===''||href==='index.html'||/piracidade\.com\.br\/?$/.test(href))a.setAttribute('href','/noticias.html');
     if(location.pathname==='/noticias.html'){a.textContent='Arquivo na página inicial →';a.setAttribute('href','/#noticias');}
   }
   if(!a.getAttribute('aria-label')&&!(a.textContent||'').trim())a.setAttribute('aria-label','Publicidade');
   if((a.getAttribute('href')||'')==='//')a.removeAttribute('href');
  });
  /* contador: explicar limite carregado vs total do topo */
  var topTxt=document.body.textContent.match(/(\d{2,4}) notícias/);
  var total=topTxt?parseInt(topTxt[1],10):0;
  document.querySelectorAll('.pira-conta').forEach(function(c){
   var mm=c.textContent.match(/Mostrando (\d+) de (\d+)/);
   if(mm&&total>parseInt(mm[2],10))c.textContent='Mostrando '+mm[1]+' de '+mm[2]+' carregadas nesta página (total no acervo: '+total+')';
  });
  /* busca: contador + estado vazio + esconder mostrar mais */
  var q=document.getElementById('q');
  if(q){
   var vazio=document.createElement('p');vazio.className='pira-vazio';vazio.style.display='none';
   vazio.textContent='Nenhuma notícia encontrada para essa busca. Limpe o campo para ver a lista completa.';
   var grid=document.getElementById('grid')||document.querySelector('.grid');
   if(grid)grid.after(vazio);
   q.addEventListener('input',function(){
    setTimeout(function(){
     var cards=[].slice.call(document.querySelectorAll('#grid .noticia, .grid .noticia'));
     var vis=cards.filter(function(c){return c.style.display!=='none'});
     var conta=document.querySelector('.pira-conta'),btn=document.querySelector('.pira-mais');
     if(q.value.trim()){
       if(conta)conta.textContent=vis.length?('Mostrando '+vis.length+' resultado(s) da busca'):'';
       if(btn)btn.style.display='none';
       vazio.style.display=vis.length?'none':'';
     }else{vazio.style.display='none';if(btn)btn.style.display='';}
    },0);
   });
  }
  /* destaque repetido na lista seguinte: esconder duplicado exato de href na 2a ocorrencia fora de mais-lidas */
  var seen={};
  document.querySelectorAll('.card.noticia').forEach(function(c){
   var k=c.getAttribute('href');if(!k)return;
   if(seen[k]&&!c.closest('.rank'))c.style.display='none';else seen[k]=1;
  });
  /* widget laranja fixo cortado cobrindo texto: esconder fixo pequeno laranja sem rotulo */
  setTimeout(function(){
   document.querySelectorAll('body>*').forEach(function(e){
    var s=getComputedStyle(e),r=e.getBoundingClientRect();
    if(s.position==='fixed'&&r.width>0&&r.width<90&&r.height<60&&r.bottom>innerHeight-90&&r.left<40){
      var bg=s.backgroundColor;if(/rgb\(2[0-9]{2},\s*(9[0-9]|1[0-4][0-9]),/.test(bg))e.style.display='none';
    }
   });
   /* anuncios laterais nunca sobre rodape: limitar altura/z-index */
   document.querySelectorAll('.rail,.ad-rail').forEach(function(e){e.style.zIndex='1';e.style.pointerEvents='auto'});
   var f=document.querySelector('footer');if(f){f.style.position='relative';f.style.zIndex='6';}
  },800);
  /* fechar noticia volta a posicao anterior na subpagina (29/12) */
  try{var rr=JSON.parse(sessionStorage.getItem('piraRestaurar')||'null');
   if(rr&&rr.url&&location.pathname===new URL(rr.url,location.origin).pathname){
    sessionStorage.removeItem('piraRestaurar');
    [0,250,700,1400,2600].forEach(function(t){setTimeout(function(){scrollTo({top:rr.y||0,behavior:'instant'})},t)});
   }}catch(e){}
  /* modal noticia: titulo da aba acompanha manchete aberta */
  var tituloOriginal=document.title;
  new MutationObserver(function(){
   var h=document.querySelector('[class*="modal"] h1,[class*="modal"] h2,.materia h1');
   document.title=h&&h.textContent.trim()?(h.textContent.trim()+' | PiraCidade'):tituloOriginal;
  }).observe(document.body,{childList:true,subtree:true});
 });
})();

/* Novo layout loja3 29/12/2026 — adaptado ao portal real (template era placeholder):
   preserva logo sapucaia+Pensil, noticias, modal/retorno, um banner rotulado. */
(function(){
 if(!/piracidade\.com\.br$/.test(location.hostname)&&!document.getElementById('pira-exato'))return;
 if(window.__piraNovoLayout)return;window.__piraNovoLayout=1;
 var css=[
  ':root{--pira-azul:#0b2a4a;--pira-laranja:#f97316;--pira-raio:14px}',
  'body{line-height:1.55}',
  '.card,.noticia{border-radius:var(--pira-raio)!important;overflow:hidden}',
  '.card img,.noticia img{aspect-ratio:16/10;object-fit:cover}',
  '.categoria,[class*=categoria]{color:var(--pira-laranja)!important;font-weight:800;text-transform:uppercase;letter-spacing:.06em}',
  '.meta{font-size:13px!important}',
  'a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid var(--pira-laranja)!important;outline-offset:2px}',
  '.publicidade:empty,.ad:empty{display:none!important}',
  '@media(max-width:640px){.card h3,.noticia h3{font-size:17px;line-height:1.3}button,a{min-height:0}}',
  '@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}',
  '.pira-enquete{max-width:1240px;margin:26px auto;padding:20px;border:1px solid rgba(125,211,252,.35);border-radius:14px;background:rgba(11,42,74,.55);color:#eaf4ff}',
  '.pira-enquete button{min-height:44px;padding:10px 18px;margin-right:8px;border-radius:999px;border:1px solid #7dd3fc;background:transparent;color:#fff;font-weight:700;cursor:pointer}',
  '.pira-acoes{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.pira-acoes button{min-height:44px;padding:9px 16px;border-radius:999px;border:0;background:#1faa55;color:#fff;font-weight:700;cursor:pointer}.pira-acoes button:last-child{background:#12467c}'
 ].join('\n');
 var st=document.createElement('style');st.id='pira-novo-layout';st.textContent=css;document.head.appendChild(st);
 document.addEventListener('DOMContentLoaded',function(){
  /* Ver todas internas nao voltam home: apontam listagem da propria pagina/editoria */
  document.querySelectorAll('a').forEach(function(a){
   var t=(a.textContent||'').trim();
   if(/^Ver todas/.test(t)&&(/^\/?$|index\.html$/.test(a.getAttribute('href')||''))&&location.pathname!=='/')a.href='/noticias.html';
   if(t==='Arquivo na página inicial')a.href='/noticias.html';
  });
  /* Enquete do dia (interatividade.js loja3, voto local) */
  if(location.pathname==='/'||location.pathname==='/index.html'){
   var f=document.querySelector('footer');
   if(f&&!document.querySelector('.pira-enquete')){
    var s=document.createElement('section');s.className='pira-enquete';s.setAttribute('aria-label','Enquete do dia');
    s.innerHTML='<h2>Enquete do dia</h2><p>Você acompanha as notícias da sua cidade todo dia?</p><button type="button">Sim</button><button type="button">Não</button><p class="meta" aria-live="polite"></p>';
    f.parentNode.insertBefore(s,f);
    s.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
     try{localStorage.setItem('piracidade-enquete-'+new Date().toISOString().slice(0,10),b.textContent)}catch(e){}
     s.querySelectorAll('button').forEach(function(x){x.disabled=true});b.textContent+=' ✓ seu voto';
     s.querySelector('[aria-live]').textContent='Voto registrado neste aparelho.';
    })});
   }
  }
  /* Compartilhar/salvar na materia aberta (modal) */
  new MutationObserver(function(){
   var m=document.querySelector('[class*="modal"]');if(!m||m.querySelector('.pira-acoes'))return;
   var h=m.querySelector('h1,h2');if(!h)return;
   var d=document.createElement('div');d.className='pira-acoes';
   d.innerHTML='<button type="button">Compartilhar</button><button type="button">Salvar para ler depois</button>';
   h.after(d);
   d.children[0].addEventListener('click',function(){var dados={title:document.title,url:location.href};
    if(navigator.share)navigator.share(dados);else window.open('https://wa.me/?text='+encodeURIComponent(dados.title+' '+dados.url),'_blank','noopener');});
   d.children[1].addEventListener('click',function(){try{var k='piracidade-salvas',v=JSON.parse(localStorage.getItem(k)||'[]');
    if(!v.includes(location.href))v.push(location.href);localStorage.setItem(k,JSON.stringify(v));this.textContent='Salvo ✓';}catch(e){}});
  }).observe(document.body,{childList:true,subtree:true});
 });
})();

/* PiraCidade layout branco v2 fiel loja3 — aprovado Danilo 29/12/2026 "pode subir".
   Todas as paginas: fundo branco, topo fino azul-marinho, cabecalho branco logo
   sapucaia+Pensil, cards brancos foto em cima, materia (modal) branca, rodape
   azul-marinho. Noticias reais intactas (so tema). XV mantem preto-e-branco.
   Anuncios mapa loja3: home/noticias/editorias 3, cidades/cidade/videos/clubes 2,
   materia 2 (modal existente), institucional 1, 404 0 — discretos rotulados
   Publicidade, nunca sobre menu/titulo/foto/texto/rodape, sem pop-up. */
(function(){
 if(!/piracidade\.com\.br$/.test(location.hostname)&&!document.getElementById('pira-exato'))return;
 if(window.__piraV2)return;window.__piraV2=1;
 var path=location.pathname;
 var eh404=/404\.html$/.test(path);
 var ehXV=/\/xv\.html$/.test(path);
 var institucional=/\/(sobre|contato|termos|privacidade)\.html$/.test(path);
 var tres=(path==='/'||path==='/index.html'||/\/(noticias|esporte|saude|policia|emprego|cultura|economia|educacao|agricultura|transito|eventos)\.html$/.test(path));
 var css=[
  'html,body{background:#fff!important;color:#0b2a4a!important}','#pira-open{display:none!important}',
  '#pira-exato{background:#fff!important;color:#0b2a4a!important}',
  'body>main#conteudo,#pira-legado-busca{background:#fff!important;color:#0b2a4a!important}',
  '.topbar{background:#071f3d!important;color:#fff!important}',
  '.topbar a{color:#fff!important}',
  '#pira-exato header{background:#fff!important;border-bottom:1px solid #e5eaf1!important;color:#0b2a4a!important}',
  '#pira-exato nav a{color:#0b2a4a!important;font-weight:700}',
  '#pira-exato nav .on{border-bottom:3px solid #0284c7!important;color:#0284c7!important}',
  '#pira-exato .search{border-color:#cbd5e1!important;color:#64748b!important;background:#f8fafc!important}',
  '#pira-exato .hero:before{background:linear-gradient(90deg,#fffffff5 0%,#ffffffd9 55%,#ffffff99 100%)!important}',
  '#pira-exato h1{color:#0b2a4a!important}#pira-exato h1 span{color:#0284c7!important}',
  '#pira-exato .sub{color:#475569!important}#pira-exato .pill{color:#0369a1!important;background:#e0f2fe!important;border-color:#7dd3fc!important}',
  '#pira-exato .btn.ghost{background:#fff!important;border-color:#cbd5e1!important;color:#0b2a4a!important}',
  '#pira-exato .chips .lab{color:#64748b!important}',
  '#pira-exato .chip{background:#fff!important;border-color:#e2e8f0!important;color:#0b2a4a!important}',
  '#pira-exato .chip.on{background:#0284c7!important;color:#fff!important;border-color:#0284c7!important}',
  '#pira-exato h2{color:#0b2a4a!important;border-left:5px solid #0284c7;padding-left:10px}',
  '#pira-exato .muted{color:#64748b!important}#pira-exato .sec a{color:#0284c7!important;font-weight:700}',
  '#pira-exato header img{background:#071f3d;border-radius:10px;padding:4px}',
  '#pira-exato .hero .wrap{justify-content:flex-start!important}#pira-exato .hero .txt{text-align:left!important}',
  '#pira-exato .card{min-height:0!important;height:auto!important;background-color:#fff!important;background-size:100% 150px!important;background-position:top center!important;background-repeat:no-repeat!important;border:1px solid #e5eaf1!important;align-items:stretch!important;padding-top:0!important}',
  '#pira-exato .card:before{display:none!important;background:none!important;content:none!important}',
  '#pira-exato .card>img{width:100%!important;height:150px!important;object-fit:cover!important;display:block!important}',
  '#pira-exato .g4 .card>img{height:120px!important}',
  '#pira-exato .card .in{margin-top:0;background:#fff;color:#0b2a4a;width:100%}',
  '#pira-exato .g4 .card{background-size:100% 120px!important;padding-top:0!important}',
  '#pira-exato .card h3{color:#0b2a4a!important}#pira-exato .meta{color:#64748b!important}',
  '#pira-exato .video{border-color:#e5eaf1!important}',
  '#pira-exato .rank{background:#fff!important;border:1px solid #e5eaf1!important;color:#0b2a4a!important}',
  '#pira-exato .rank li{border-top-color:#e5eaf1!important}#pira-exato .rank b.num{color:#0284c7!important}',
  '#pira-exato .allcities a{background:#fff!important;border-color:#e5eaf1!important;color:#0b2a4a!important}',
  '#pira-exato footer,footer{background:#071f3d!important;color:#dbe7f5!important;border-top:0!important}',
  'footer a{color:#dbe7f5!important}',
  '#logoFoot{background:#fff!important}',
  '.card,.noticia,.box{background-color:#fff!important;color:#0b2a4a!important;border-color:#e5eaf1!important}',
  '.card h2,.card h3,.noticia h2,.noticia h3{color:#0b2a4a!important}',
  '.modal{background:rgba(7,31,61,.62)!important}',
  '.modal .sheet{background:#fff!important;color:#0b2a4a!important}',
  '.modal .sheet h1,.modal .sheet h2,.modal .sheet p{color:#0b2a4a!important}',
  '.bottombar{background:#fff!important;color:#0b2a4a!important;border-top:1px solid #e5eaf1!important}',
  '.bottombar a{color:#0b2a4a!important}',
  '.pira-enquete{background:#fff!important;color:#0b2a4a!important;border-color:#e5eaf1!important}',
  '.pira-enquete button{color:#0b2a4a!important;border-color:#0284c7!important}',
  '.pira-vazio{color:#475569!important}',
  /* anuncios discretos no fluxo; laterais fora do mapa v2 */
  '#pira-exato .rail,.ad-rail,.dp-ad-lateral,.lateral{display:none!important}',
  '.ad,.dp-ad-banner-970{background:#f8fafc!important;border:1px solid #e2e8f0!important;color:#64748b!important}',
  '.pira-v2-ad{max-width:970px;margin:14px auto;padding:10px 16px;border:1px solid #e2e8f0;background:#f8fafc;color:#64748b;text-align:center;font-size:11px;letter-spacing:.12em;text-transform:uppercase;border-radius:10px}',
  '.pira-v2-ad a{color:#0369a1;font-weight:800;letter-spacing:0;text-transform:none;font-size:15px;text-decoration:none;display:block;margin-top:4px}',
  '.pira-v2-agora{display:flex;gap:14px;align-items:center;background:#f4f6f9;padding:8px 22px;font-size:13px;color:#0b2a4a}',
  '.pira-v2-agora b{background:#dc2626;color:#fff;padding:5px 12px;border-radius:5px;white-space:nowrap}',
  '.pira-v2-agora span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '@media(max-width:700px){.pira-v2-agora span{display:none}#pira-exato header{justify-content:center}}'
 ].join('\n');
 if(ehXV){css='.pira-v2-ad{max-width:970px;margin:14px auto;padding:10px 16px;border:1px solid #333;background:#111;color:#aaa;text-align:center;font-size:11px;letter-spacing:.12em;text-transform:uppercase}.pira-v2-ad a{color:#fff;font-weight:800;letter-spacing:0;text-transform:none;font-size:15px;text-decoration:none;display:block;margin-top:4px}#pira-exato .rail,.ad-rail,.dp-ad-lateral,.lateral{display:none!important}';}
 var st=document.createElement('style');st.id='pira-v2-branco';st.textContent=css;document.head.appendChild(st);
 function aplicar(){
  document.querySelectorAll('#pira-exato .card').forEach(function(c){
   c.style.setProperty('background-size','100% 150px','important');
   c.style.setProperty('background-position','top center','important');
   c.style.setProperty('background-repeat','no-repeat','important');
   c.style.setProperty('background-color','#fff','important');
  });
  document.querySelectorAll('#pira-exato .hero h1,#pira-exato .hero .sub').forEach(function(e){e.style.setProperty('text-shadow','none','important')});
  if(eh404){document.querySelectorAll('.ad,.dp-ad-banner-970,.dp-adsterra,.rail,.ad-rail,.dp-ad-lateral,.lateral,.dp-ad-modal').forEach(function(e){e.style.display='none'});return;}
  if(institucional){document.querySelectorAll('.ad.native,.ad.ad-nativo,.adnat,.dp-adsterra').forEach(function(e){e.style.display='none'});}
  /* faixa AGORA NA REGIAO na home, manchete real da pagina */
  if((path==='/'||path==='/index.html')&&!document.querySelector('.pira-v2-agora')){
   var h=document.querySelector('#pira-exato .hero h1,main h1,h1');
   var hd=document.querySelector('#pira-exato header,header,.topbar');
   if(h&&hd){var ag=document.createElement('div');ag.className='pira-v2-agora';
    ag.innerHTML='<b>⚡ AGORA NA REGIÃO</b><span></span><a href="/noticias.html">Ver mais ›</a>';
    ag.querySelector('span').textContent=h.textContent.trim();
    hd.after(ag);}
  }
  /* 3o espaco do mapa (home/noticias/editorias): house discreto no fluxo,
     abaixo do cabecalho/faixa, rotulado Publicidade */
  if(tres&&!document.querySelector('.pira-v2-ad')){
   var ref=document.querySelector('.pira-v2-agora')||document.querySelector('#pira-exato header,header,.topbar');
   if(ref){var ad=document.createElement('div');ad.className='pira-v2-ad';ad.setAttribute('aria-label','Publicidade');
    ad.innerHTML='Publicidade<a href="/contato.html">Anuncie no PiraCidade — sua marca para Piracicaba e região</a>';
    ref.after(ad);}
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',aplicar);else aplicar();
 setTimeout(aplicar,1200);
})();

/* DPCorp — pacote final loja 3 (Danilo aprovou previa 29/12/2026).
   Camada SO DPCorp: nunca roda no PiraCidade. Seguranca primeiro:
   sem eval, sem chamadas externas novas, anuncio so apos consentimento. */
(function(){
 if(/piracidade\.com\.br$/.test(location.hostname)||document.getElementById('pira-exato'))return;
 if(window.__dpLoja3)return;window.__dpLoja3=1;
 var path=location.pathname;
 var semAnuncio=/\/(conta|solicitar-demonstracao|editora|games|rbctc|glossario-rbctc|termos|privacidade|contato|404)(\.html)?$/.test(path)||/olhar-atento|kids|infantil/.test(path)||/^\/(admin|hub|modulos|app|iphone|livros|artigos-rbctc)\//.test(path);
 function pronto(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
 pronto(function(){
  /* splash: home mantem (sai sozinha via CSS/JS, clique dispensa); demais paginas removem (sem saida automatica, travaria) */
  if(!/^\/(index\.html)?$/.test(path))document.querySelectorAll('#splash,.splash,[id*="splash" i]').forEach(function(e){e.remove()});
  /* descricoes */
  if(!document.querySelector('meta[name="description"]')){
   var m=document.createElement('meta');m.name='description';
   m.content=(document.title||'DPCorp')+' — Grupo DP: aplicativos, games, livros e marcas em um so lugar.';
   document.head.appendChild(m);
  }
  /* 0% -> 10% (Olhar Atento) so em texto visivel standalone */
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  var nos=[];while(walker.nextNode())nos.push(walker.currentNode);
  nos.forEach(function(n){if(/^\s*0%\s*$/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace('0%','10%')});
  /* cabecalho/rodape padrao home (navy), logo oficial sem filtro branco */
  var css=document.createElement('style');css.id='dp-loja3-css';
  css.textContent='header,footer{background:#071633!important;color:#fff}header a,footer a{color:#e2e8f0}header img,footer img{filter:none!important;object-fit:contain}.dp-l3-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-left:auto}.dp-l3-tools input{border-radius:999px;border:1px solid #ffffff55;background:#ffffff14;color:#fff;padding:8px 14px;min-height:40px}.dp-l3-tools input::placeholder{color:#cbd5e1}.dp-l3-lang button{background:transparent;color:#fff;border:1px solid #ffffff55;border-radius:999px;padding:5px 9px;cursor:pointer;min-height:34px}.dp-l3-lang button[aria-current]{background:#fff;color:#071633;font-weight:700}.dp-l3-login{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(90deg,#7c3aed,#ec4899);color:#fff!important;border-radius:999px;padding:9px 15px;font-weight:700;text-decoration:none;min-height:40px}.dp-l3-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:14px;padding:14px 18px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;box-shadow:0 12px 32px #0f172a33}.dp-l3-cookies button{border-radius:999px;padding:9px 16px;cursor:pointer;font-weight:700}.dp-l3-aceitar{background:#071633;color:#fff;border:0}.dp-l3-recusar{background:#fff;color:#071633;border:1px solid #cbd5e1}:focus-visible{outline:3px solid #ec4899;outline-offset:2px}';
  document.head.appendChild(css);
  var header=document.querySelector('header');
  if(header&&!header.querySelector('.dp-l3-tools')){
   var tools=document.createElement('div');tools.className='dp-l3-tools';
   var busca=document.createElement('input');busca.type='search';busca.placeholder='Buscar no portal';busca.setAttribute('aria-label','Buscar no portal');
   busca.addEventListener('input',function(){
    var q=busca.value.trim().toLowerCase();
    document.querySelectorAll('main .card,main article,main li,main [class*="card"]').forEach(function(el){
     el.style.display=(!q||el.textContent.toLowerCase().indexOf(q)>-1)?'':'none';
    });
   });
   var lang=document.createElement('span');lang.className='dp-l3-lang';lang.setAttribute('aria-label','Idioma');
   ['PT','EN','ES'].forEach(function(l){
    var b=document.createElement('button');b.type='button';b.textContent=l;
    if(l==='PT')b.setAttribute('aria-current','true');
    b.addEventListener('click',function(){
     try{localStorage.setItem('dp-idioma',l.toLowerCase())}catch(e){}
     lang.querySelectorAll('button').forEach(function(x){x.removeAttribute('aria-current')});
     b.setAttribute('aria-current','true');
     document.documentElement.lang=l==='PT'?'pt-BR':l.toLowerCase();
    });
    lang.appendChild(b);
   });
   var login=document.createElement('a');login.className='dp-l3-login';login.href='/conta.html';
   login.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" fill="currentColor"/></svg>Entrar';
   if(!header.querySelector('input[type="search"],.search'))tools.appendChild(busca);if(!/PT/.test(header.textContent)||!/EN/.test(header.textContent))tools.appendChild(lang);tools.appendChild(login);tools.style.cssText='max-width:1280px;margin:0 auto;padding:0 16px 10px;justify-content:flex-end';
   header.appendChild(tools);
  }
  /* anuncios: rotulo, maximo 2, zero nas paginas excluidas */
  var ads=[].slice.call(document.querySelectorAll('.ad,.adbar,.adnat,[data-dp-ad],.dp-house,.rail,.lateral'));
  ads.forEach(function(el,i){
   if(semAnuncio){el.style.display='none';return} /* sem teto: espacos aprovados laterais/banner/nativo (01/01/2027) */
   el.setAttribute('aria-label','Publicidade');
   if(!/Publicidade/.test(el.textContent)&&el.children.length===0)el.textContent='Publicidade';
  });
  /* cookies: anuncio so depois do consentimento (gate no topo do arquivo) */
  var escolha=null;try{escolha=localStorage.getItem('dp-cookies')}catch(e){}
  if(!escolha&&!semAnuncio){
   var bar=document.createElement('div');bar.className='dp-l3-cookies';bar.setAttribute('role','dialog');bar.setAttribute('aria-label','Cookies');
   bar.innerHTML='<span>Usamos cookies para melhorar sua experiência e exibir publicidade. Você aceita?</span>';
   var ok=document.createElement('button');ok.className='dp-l3-aceitar';ok.textContent='Aceitar';
   ok.addEventListener('click',function(){try{localStorage.setItem('dp-cookies','aceito')}catch(e){}location.reload()});
   var no=document.createElement('button');no.className='dp-l3-recusar';no.textContent='Recusar';
   no.addEventListener('click',function(){try{localStorage.setItem('dp-cookies','recusado')}catch(e){}bar.remove()});
   bar.appendChild(ok);bar.appendChild(no);document.body.appendChild(bar);
  }
 });
})();
