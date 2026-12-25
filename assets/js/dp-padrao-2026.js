/* Padronização portal 25/12/2026 */
(function(){
 var GAMES=["banana-voadora", "bate-toupeira", "bolhas-do-ceu", "caminho-curto", "campo-limpo", "cesta-certa", "cinco-em-linha", "corre-dino", "damas-da-feira", "defende-a-horta", "desarma", "desliza", "dobra", "empilha", "empurra-caixa", "girassol-calmo", "grade-nove", "lembra", "libera-o-rei", "liga-pecas", "linha-certa", "mesa-de-jogos", "nove-certo", "paciencia-boa", "palavra-do-dia", "pares-do-quintal", "peixe-faminto", "pingue-pongue", "pinta-grade", "quatro-em-linha", "quebra-muro", "rebate", "rei-da-praca", "sabe-mais", "saida-certa", "soma", "sucuri", "trilha-verde", "trinca-doce", "vira-vira", "voo-curto"];
 function clock(el){function tick(){try{el.textContent=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'})+' BRT';}catch(e){}}tick();setInterval(tick,30000);}
 document.querySelectorAll('[data-dp-clock]').forEach(clock);
 var m=location.pathname.match(/\/projetos\/([a-z0-9-]+)/);
 if(m&&!document.querySelector('.dp-strip')){
   var isGame=GAMES.indexOf(m[1])>=0;
   var d=document.createElement('nav');d.className='dp-strip'+(isGame?' games':'');
   d.setAttribute('aria-label',isGame?'DP Games — marca do Grupo DP':'Portal DPCorp');
   d.innerHTML='<a class="dp-brand" href="'+(isGame?'/games':'/')+'">'+(isGame?'🎮 DP <b>Games</b> · marca do Grupo DP':'<b>DPCorp</b> · Grupo DP')+'</a>'
     +'<a href="/">Início</a><a href="/aplicativos">Aplicativos</a><a href="/games">Games</a>'
     +'<a href="/piracidade">Notícias</a><a href="/portfolio">Marcas</a>'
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
