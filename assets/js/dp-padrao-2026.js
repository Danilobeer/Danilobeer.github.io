/* Padronização portal 25/12/2026 */
(function(){
 var GAMES=["banana-voadora", "bate-toupeira", "bolhas-do-ceu", "caminho-curto", "campo-limpo", "cesta-certa", "cinco-em-linha", "corre-dino", "damas-da-feira", "defende-a-horta", "desarma", "desliza", "dobra", "empilha", "empurra-caixa", "girassol-calmo", "grade-nove", "lembra", "libera-o-rei", "liga-pecas", "linha-certa", "mesa-de-jogos", "nove-certo", "paciencia-boa", "palavra-do-dia", "pares-do-quintal", "peixe-faminto", "pingue-pongue", "pinta-grade", "quatro-em-linha", "quebra-muro", "rebate", "rei-da-praca", "sabe-mais", "saida-certa", "soma", "sucuri", "trilha-verde", "trinca-doce", "vira-vira", "voo-curto", "vida-de-cavaleiro", "subsolo-13", "descida-em-cartas"];
 function clock(el){function tick(){try{el.textContent=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'})+' BRT';}catch(e){}}tick();setInterval(tick,30000);}
 document.querySelectorAll('[data-dp-clock]').forEach(clock);
 var m=location.pathname.match(/\/projetos\/([a-z0-9-]+)/);
 if(m&&!document.querySelector('.dp-strip')){
   var isGame=GAMES.indexOf(m[1])>=0;
   var d=document.createElement('nav');d.className='dp-strip'+(isGame?' games':'');
   d.setAttribute('aria-label',isGame?'DP Games — marca do Grupo DP':'Portal DPCorp');
   d.innerHTML='<a class="dp-brand" href="'+(isGame?'/games':'/')+'">'+(isGame?'🎮 DP <b>Games</b> · marca do Grupo DP':'<b>DPCorp</b> · Grupo DP')+'</a>'
     +'<a href="/">Início</a><a href="/aplicativos">Aplicativos</a><a href="/games">Games</a>'
     +'<a href="/piracidade">Notícias</a><a href="/portfolio.html">Marcas</a><a href="/sobre.html">Sobre</a>'
     +'<span class="dp-sp">São Paulo, SP, Brasil · <span data-dp-clock></span></span>';
   document.body.insertBefore(d,document.body.firstChild);
   clock(d.querySelector('[data-dp-clock]'));
 }
})();
/* Configurações padrão (idioma/tema) em páginas sem controle próprio */
(function(){
 function hasOwn(){return !!document.querySelector('.settings-btn,#settingsBtn,.cfg-btn,.dp-cfg-btn');}
 function applyTheme(t){try{localStorage.setItem('dp-theme',t);}catch(e){}
  if(t==='auto'){document.documentElement.removeAttribute('data-theme');}
  else document.documentElement.setAttribute('data-theme',t);
  document.documentElement.style.colorScheme=(t==='dark'?'dark':(t==='light'?'light':''));
  document.querySelectorAll('[data-dp-theme]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-dp-theme')===t));});}
 function applyLang(l){try{localStorage.setItem('dp-lang',l);}catch(e){}
  document.documentElement.lang=(l==='pt'?'pt-BR':l);
  document.querySelectorAll('[data-dp-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-dp-lang')===l));});
  var lbl=document.querySelector('[data-dp-cfg-label]');
  if(lbl)lbl.textContent=(l==='en'?'⚙ Settings':(l==='es'?'⚙ Ajustes':'⚙ Configurações'));}
 document.addEventListener('DOMContentLoaded',function(){
  var savedT='auto',savedL='pt';
  try{savedT=localStorage.getItem('dp-theme')||'auto';savedL=localStorage.getItem('dp-lang')||'pt';}catch(e){}
  if(hasOwn()){return;}
  var wrap=document.createElement('div');wrap.className='dp-cfg';
  wrap.innerHTML='<button type="button" class="dp-cfg-btn" aria-expanded="false" data-dp-cfg-label>⚙ Configurações</button>'+
   '<div class="dp-cfg-panel" hidden><strong>Idioma / Language / Idioma</strong><div class="dp-cfg-row">'+
   '<button type="button" data-dp-lang="pt">Português</button><button type="button" data-dp-lang="en">English</button><button type="button" data-dp-lang="es">Español</button></div>'+
   '<strong>Tema / Theme / Tema</strong><div class="dp-cfg-row">'+
   '<button type="button" data-dp-theme="light">Claro</button><button type="button" data-dp-theme="dark">Escuro</button><button type="button" data-dp-theme="auto">Automático</button></div></div>';
  document.body.appendChild(wrap);
  var btn=wrap.querySelector('.dp-cfg-btn'),panel=wrap.querySelector('.dp-cfg-panel');
  btn.addEventListener('click',function(){panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));});
  wrap.querySelectorAll('[data-dp-lang]').forEach(function(b){b.addEventListener('click',function(){applyLang(b.getAttribute('data-dp-lang'));});});
  wrap.querySelectorAll('[data-dp-theme]').forEach(function(b){b.addEventListener('click',function(){applyTheme(b.getAttribute('data-dp-theme'));});});
  applyTheme(savedT);applyLang(savedL);
 });
})();
/* Rodapé padrão "Sobre o grupo" em todas as páginas */
(function(){
 document.addEventListener('DOMContentLoaded',function(){
  if(document.querySelector('.dp-rodape-grupo'))return;
  /* um rodapé só: remove rodapés antigos da página */
  document.querySelectorAll('footer').forEach(function(old){old.remove();});
  var f=document.createElement('footer');f.className='dp-rodape-grupo';
  var item=function(logo,nome){return '<span style="display:inline-flex;align-items:center;gap:9px"><img src="'+logo+'" alt="Logo '+nome+'" width="34" height="34" style="border-radius:10px;object-fit:cover;background:#fff">'+nome+'</span>';};
  var faixa=item('/assets/logo-dpcorp.webp','DPCorp')+item('/assets/logo-dpcorp.webp','Portal')+item('/assets/dp-jogos.webp','DP Games')+item('/assets/logo-dpcorp.webp','Aplicativos')+item('/assets/look-beer.webp','Look Beer®')+item('/assets/rbctc-logo.webp','RBCTC')+item('/assets/piracidade-logo.webp','PiraCidade')+item('/assets/novelinhas-logo.webp','Novelinhas')+item('/assets/editora/dpcorp-livros-logo.webp','DPCorp Livros')+item('/assets/galeria/look-beer/selo-olhar-atento.webp','Olhar Atento')+item('data:image/webp;base64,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','Arquivo Oculto')+item('/assets/logo-dpcorp.webp','Fire TV');
  f.innerHTML='<div class="dp-contadores-faixa" aria-label="Contadores do grupo"><div class="dp-contadores-trilho">'+faixa+faixa+'</div></div><div class="dp-rodape-in">'+
   '<div class="dp-rodape-col"><div style="display:flex;align-items:center;gap:12px"><img src="/assets/logo-dpcorp.webp" alt="Logo DPCorp" width="54" height="54" style="border-radius:14px;object-fit:cover;background:#fff" onerror="this.src=\'/favicon-32.png\'"><strong>DPCorp · Grupo DP</strong></div>'+
   '<p>Um grupo, nove marcas com identidade própria: tecnologia, cerveja artesanal, ciência aberta, jornalismo regional, novelas verticais, livros, games e causa social. Grupo sediado em São Paulo, SP, Brasil.</p>'+
   '<p><b>88</b> ativos · <b>86</b> públicos · <b>44</b> games · <b>9</b> marcas</p></div>'+
   '<nav class="dp-rodape-col" aria-label="Sobre o grupo"><strong>Sobre o grupo</strong>'+
   '<a href="/portfolio.html">Marcas do grupo</a><a href="/aplicativos.html">Aplicativos</a>'+
   '<a href="/games.html">DP Games</a><a href="/editora.html">DPCorp Livros</a>'+
   '<a href="/projetos/olhar-atento.html">Olhar Atento</a><a href="/fire-tv.html">Funciona na Fire TV</a></nav>'+
   '<nav class="dp-rodape-col" aria-label="Frentes"><strong>Frentes</strong>'+
   '<a href="/piracidade.html">PiraCidade</a><a href="/rbctc.html">RBCTC</a>'+
   '<a href="/novelinhas.html">Novelinhas Verticais</a><a href="/status.html">Status</a>'+
   '<a href="/engenharia.html">Engenharia</a><a href="/privacidade.html">Segurança e privacidade</a></nav>'+
   '<div class="dp-rodape-col"><strong>Contato e redes</strong>'+
   '<a href="mailto:grupodpcore@gmail.com">grupodpcore@gmail.com</a>'+
   '<a href="https://www.instagram.com/grupodpcorp" target="_blank" rel="noopener">Instagram @grupodpcorp</a>'+
   '<a href="https://www.youtube.com/@grupodpcorp" target="_blank" rel="noopener">YouTube @grupodpcorp</a>'+
   '<p>São Paulo, SP, Brasil · <span data-dp-clock></span></p></div>'+
   '</div><div class="dp-rodape-base">© DPCorp · Grupo DP — marcas independentes, sem misturar identidades. '+
   '<a href="/">Início</a> · <a href="/sobre.html">Sobre</a> · <a href="/portfolio.html">Sobre o grupo</a></div>';
  document.body.appendChild(f);
 });
})();
/* Barra de topo padrão (identidade da página principal) — exceto frentes com identidade própria */
(function(){
 var path=location.pathname;
 var excluidas=['/novelinhas.html','/piracidade.html','/rbctc.html','/games.html','/editora.html','/projetos/olhar-atento.html','/index.html','/'];
 if(excluidas.indexOf(path)>-1)return;
 document.addEventListener('DOMContentLoaded',function(){
  if(document.querySelector('.dp-topo-padrao'))return;
  var bar=document.createElement('div');bar.className='dp-topo-padrao';
  bar.innerHTML='<a class="dp-topo-logo" href="/"><img src="/assets/logo-dpcorp.webp" alt="Logo DPCorp" width="40" height="40"><span><b>DP</b>Corp<small>GRUPO DP · PORTAL</small></span></a>'+
   '<nav aria-label="Principal"><a href="/">Início</a><a href="/aplicativos.html">Aplicativos</a><a href="/games.html">Games</a><a href="/piracidade.html">Notícias</a><a href="/novelinhas.html">Novelinhas</a><a href="/editora.html">Livros</a><a href="/portfolio.html">Marcas</a><a href="/sobre.html">Sobre</a><a href="mailto:grupodpcore@gmail.com">Contato</a></nav>'+
   '<span class="dp-topo-local">São Paulo, SP, Brasil · <span data-dp-clock></span></span>';
  document.body.prepend(bar);
 });
})();
/* Anti-duplicação (fonte única, idempotente): uma barra de topo, um rodapé, um Solicite demonstração por destino */
(function(){
 document.addEventListener('DOMContentLoaded',function(){
  var isProjeto=location.pathname.indexOf('/projetos/')===0;
  /* projetos: fica só a faixa padrão (DP Games/DPCorp); remove barra de topo duplicada */
  if(isProjeto){document.querySelectorAll('.dp-topo-padrao').forEach(function(el){el.remove();});}
  /* uma barra só: se há barra padrão/faixa, esconde cabeçalhos antigos */
  if(document.querySelector('.dp-topo-padrao,.dp-strip')){
   document.querySelectorAll('body > header, body > nav, .site-header, .main-header, .topbar').forEach(function(el){
    if(!el.classList.contains('dp-topo-padrao'))el.style.display='none';});
  }
  /* rodapé único */
  var rodapes=document.querySelectorAll('.dp-rodape-grupo');
  rodapes.forEach(function(el,i){if(i>0)el.remove();});
  /* Solicite demonstração: um por destino */
  var vistos={};
  document.querySelectorAll('a').forEach(function(a){
   if(/solicite demonstra/i.test(a.textContent||'')){
    var chave=a.getAttribute('href')||'';
    if(vistos[chave]){var pai=a.closest('p,div,li');(pai&&pai.children.length<=2?pai:a).remove();}
    else vistos[chave]=1;
   }});
 });
})();

/* Adsterra Native Banner discreto — fonte unica, uma vez por pagina */
(function(){
 document.addEventListener('DOMContentLoaded',function(){
  if(document.getElementById('container-d38d5f73082782936397215f11fc5f1c'))return;
  var wrap=document.createElement('div');wrap.className='dp-adsterra';wrap.setAttribute('aria-label','Publicidade');
  wrap.style.cssText='max-width:900px;margin:24px auto;padding:0 16px;text-align:center';
  wrap.innerHTML='<small style="display:block;opacity:.6;margin-bottom:6px">Publicidade</small><div id="container-d38d5f73082782936397215f11fc5f1c"></div>';
  var f=document.querySelector('.dp-rodape-grupo');
  if(f&&f.parentNode)f.parentNode.insertBefore(wrap,f);else document.body.appendChild(wrap);
  var s=document.createElement('script');s.async=true;s.setAttribute('fetchpriority','high');s.setAttribute('data-cfasync','false');
  s.src='https://bauval.org/21/d38d5f73082782936397215f11fc5f1c';document.body.appendChild(s);
 });
})();
