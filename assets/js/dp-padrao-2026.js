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
  var item=function(logo,nome,num){return '<span style="display:inline-flex;align-items:center;gap:9px"><img src="'+logo+'" alt="Logo '+nome+'" width="34" height="34" style="border-radius:10px;object-fit:cover;background:#fff">'+nome+' · '+num+'</span>';};
  var faixa=item('/assets/logo-dpcorp.webp','DPCorp','88 ativos')+item('/assets/logo-dpcorp.webp','Portal','86 públicos')+item('/assets/dp-jogos.webp','DP Games','44 games')+item('/assets/logo-dpcorp.webp','Aplicativos','42')+item('/assets/look-beer.webp','Look Beer®','marca do grupo')+item('/assets/rbctc-logo.webp','RBCTC','40 artigos')+item('/assets/piracidade-logo.webp','PiraCidade','226 notícias')+item('/assets/novelinhas-logo.webp','Novelinhas','47 episódios')+item('/assets/editora/dpcorp-livros-logo.webp','DPCorp Livros','16 livros')+item('/assets/galeria/look-beer/selo-olhar-atento.webp','Olhar Atento','causa social')+item('/assets/arquivo-oculto-logo.webp','Arquivo Oculto','marca do grupo')+item('/assets/logo-dpcorp.webp','Fire TV','42 prontos');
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
