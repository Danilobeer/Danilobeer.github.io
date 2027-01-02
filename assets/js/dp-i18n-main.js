/* DPCorp — tradução das strings principais (menu, títulos, botões) PT/EN/ES.
   02/01/2027: o seletor EN/ES das páginas novas era inerte; este script liga os
   botões .langs/.lang-btn existentes e traduz os textos principais por
   dicionário de nós de texto (reversível, sem recarregar). Conteúdo longo
   (matérias, descrições) permanece em PT até tradução editorial própria. */
(function () {
  "use strict";
  var KEY = "dpcorp_lang";
  var EN = {
    "Início": "Home", "Destaques": "Highlights", "Destaque": "Highlight",
    "Games": "Games", "Aplicativos": "Apps", "Novelinhas": "Short Novels",
    "Arquivo Oculto": "Hidden Archive", "Editora": "Publishing", "Marcas": "Brands",
    "Sobre": "About", "Fundador": "Founder", "Entrar": "Sign in", "Minha conta": "My account",
    "Configurações": "Settings", "Buscar no portal...": "Search the portal...",
    "Buscar no portal…": "Search the portal…", "Projetos": "Projects",
    "Engenharia": "Engineering", "Status": "Status", "Contato": "Contact",
    "Privacidade": "Privacy", "Termos": "Terms", "Termos de Uso": "Terms of Use",
    "Segurança e Privacidade": "Security & Privacy", "Acesso Interno": "Internal Access",
    "Contato — Enviar mensagem": "Contact — Send a message",
    "Nossas marcas": "Our brands", "Um grupo,": "One group,", "várias frentes": "many fronts",
    "frentes · 1 só grupo": "brands · 1 group", "Explorar marcas →": "Explore brands →",
    "Explorar →": "Explore →", "Seguir": "Follow", "Em breve": "Coming soon",
    "Em breve · sem anúncios": "Coming soon · no ads", "Sem anúncio": "No ads",
    "Estudar grátis": "Study for free", "Conhecer": "Discover", "Ver todas →": "See all →",
    "Portfólio das frentes": "Our fronts portfolio", "Conheça nossas frentes de atuação": "Meet our areas of work",
    "O grupo DPCorp": "The DPCorp group", "Conheça nossas marcas →": "Meet our brands →",
    "Fale com o grupo": "Talk to the group", "Fundador do DPCorp": "Founder of DPCorp",
    "Conhecer o fundador →": "Meet the founder →", "Nossa missão": "Our mission",
    "Nossa visão": "Our vision", "Nossos valores": "Our values", "O que fazemos": "What we do",
    "Como atuamos": "How we work", "Faça parte": "Join us",
    "ativos": "assets", "públicos": "public", "marcas": "brands",
    "Uma conta para jogar, salvar e continuar": "One account to play, save and continue",
    "Entrar ou criar conta ↓": "Sign in or create account ↓", "Jogar como visitante": "Play as guest",
    "Já tem conta?": "Already have an account?", "Criar conta grátis": "Create free account",
    "Visitante, Grátis ou Pro?": "Guest, Free or Pro?", "Esqueci minha senha": "Forgot my password",
    "Sair da conta": "Sign out", "Excluir minha conta": "Delete my account",
    "Atualizações do ecossistema": "Ecosystem updates", "Mais recentes": "Most recent",
    "Notícias PiraCidade": "PiraCidade news", "Tudo junto": "All together", "Todos": "All",
    "Atualizações": "Updates", "Novos": "New", "Portal": "Portal", "Todos os dias": "Every day",
    "Mais recentes primeiro": "Newest first", "Mais antigas primeiro": "Oldest first",
    "Limpar busca e filtros": "Clear search and filters",
    "Status do Ecossistema DPCorp": "DPCorp Ecosystem Status",
    "Buscar ativo": "Search asset", "Frente": "Front", "Versão Atual": "Current version",
    "Operacional": "Operational", "Ver jogo": "View game", "Jogar": "Play",
    "Ver apresentação e manual →": "View showcase and manual →",
    "Solicite demonstração": "Request a demo", "avalie no portal": "rate on the portal",
    "avalie": "rate", "Todos os direitos reservados.": "All rights reserved.",
    "Ler artigo →": "Read article →", "Detalhes": "Details", "Citar": "Cite",
    "acesso aberto": "open access", "Favoritos": "Favorites",
    "Só português": "Portuguese only", "Só inglês": "English only",
    "Ordenar: título": "Sort: title", "Ordenar: categoria": "Sort: category",
    "Ordenar: idioma": "Sort: language", "Espaço reservado para anúncio": "Reserved ad space",
    "Página não encontrada": "Page not found", "Ecossistema (89)": "Ecosystem (89)",
    "Horário de Brasília": "Brasília time", "Idioma": "Language",
    "Conta central × login local": "Central account × local login",
    "Nossas": "Our", "marcas · 1 só grupo": "brands · 1 group",
    "Conhecer Aplicativos →": "Discover Apps →",
    "🛡 Segurança e Privacidade": "🛡 Security & Privacy",
    "✉ Contato — Enviar mensagem": "✉ Contact — Send a message"
  };
  var ES = {
    "Início": "Inicio", "Destaques": "Destacados", "Destaque": "Destacado",
    "Aplicativos": "Aplicaciones", "Novelinhas": "Novelas cortas",
    "Arquivo Oculto": "Archivo Oculto", "Editora": "Editorial", "Marcas": "Marcas",
    "Sobre": "Acerca de", "Fundador": "Fundador", "Entrar": "Entrar", "Minha conta": "Mi cuenta",
    "Configurações": "Configuración", "Buscar no portal...": "Buscar en el portal...",
    "Buscar no portal…": "Buscar en el portal…", "Projetos": "Proyectos",
    "Engenharia": "Ingeniería", "Contato": "Contacto", "Privacidade": "Privacidad",
    "Termos": "Términos", "Termos de Uso": "Términos de uso",
    "Segurança e Privacidade": "Seguridad y privacidad", "Acesso Interno": "Acceso interno",
    "Nossas marcas": "Nuestras marcas", "Seguir": "Seguir", "Em breve": "Próximamente",
    "Sem anúncio": "Sin anuncios", "Estudar grátis": "Estudiar gratis", "Conhecer": "Conocer",
    "Ver todas →": "Ver todas →", "Fale com o grupo": "Habla con el grupo",
    "Nossa missão": "Nuestra misión", "Nossa visão": "Nuestra visión",
    "Nossos valores": "Nuestros valores", "O que fazemos": "Qué hacemos",
    "Como atuamos": "Cómo trabajamos", "Faça parte": "Participa",
    "ativos": "activos", "públicos": "públicos", "marcas": "marcas",
    "Uma conta para jogar, salvar e continuar": "Una cuenta para jugar, guardar y continuar",
    "Entrar ou criar conta ↓": "Entrar o crear cuenta ↓", "Jogar como visitante": "Jugar como visitante",
    "Já tem conta?": "¿Ya tienes cuenta?", "Criar conta grátis": "Crear cuenta gratis",
    "Esqueci minha senha": "Olvidé mi contraseña", "Sair da conta": "Cerrar sesión",
    "Excluir minha conta": "Eliminar mi cuenta",
    "Atualizações do ecossistema": "Actualizaciones del ecosistema",
    "Mais recentes": "Más recientes", "Tudo junto": "Todo junto", "Todos": "Todos",
    "Atualizações": "Actualizaciones", "Novos": "Nuevos", "Todos os dias": "Todos los días",
    "Mais recentes primeiro": "Más recientes primero", "Mais antigas primeiro": "Más antiguas primero",
    "Limpar busca e filtros": "Limpiar búsqueda y filtros",
    "Status do Ecossistema DPCorp": "Estado del ecosistema DPCorp",
    "Buscar ativo": "Buscar activo", "Frente": "Frente", "Versão Atual": "Versión actual",
    "Operacional": "Operativo", "Ver jogo": "Ver juego", "Jogar": "Jugar",
    "Ver apresentação e manual →": "Ver presentación y manual →",
    "Solicite demonstração": "Solicitar demostración", "avalie no portal": "evalúa en el portal",
    "Ler artigo →": "Leer artículo →", "Detalhes": "Detalles", "Citar": "Citar",
    "acesso aberto": "acceso abierto", "Favoritos": "Favoritos",
    "Só português": "Solo portugués", "Só inglês": "Solo inglés",
    "Espaço reservado para anúncio": "Espacio reservado para anuncio",
    "Página não encontrada": "Página no encontrada", "Ecossistema (89)": "Ecosistema (89)",
    "Horário de Brasília": "Hora de Brasilia", "Idioma": "Idioma",
    "Conta central × login local": "Cuenta central × inicio local",
    "Nossas": "Nuestras", "marcas · 1 só grupo": "marcas · 1 solo grupo",
    "Conhecer Aplicativos →": "Conocer aplicaciones →",
    "🛡 Segurança e Privacidade": "🛡 Seguridad y privacidad",
    "✉ Contato — Enviar mensagem": "✉ Contacto — Enviar mensaje"
  };
  var DICTS = { en: EN, es: ES };
  var originals = new WeakMap();

  function translate(lang) {
    var dict = DICTS[lang] || null;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      if (!originals.has(n)) originals.set(n, n.nodeValue);
      var orig = originals.get(n);
      var trimmed = orig.trim();
      if (dict && dict[trimmed]) {
        n.nodeValue = orig.replace(trimmed, dict[trimmed]);
      } else {
        n.nodeValue = orig;
      }
    });
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(function (el) {
      ["placeholder", "title", "aria-label"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (!v) return;
        var store = el.__dpI18nAttrs || (el.__dpI18nAttrs = {});
        if (!(attr in store)) store[attr] = v;
        el.setAttribute(attr, (dict && dict[store[attr].trim()]) || store[attr]);
      });
    });
    document.documentElement.lang = lang === "en" ? "en" : lang === "es" ? "es" : "pt-BR";
    document.querySelectorAll(".langs button[data-lang], .lang-btn[data-lang]").forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle("on", on);
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    window.__dpLangMain = lang;
  }

  function init() {
    document.querySelectorAll(".langs button[data-lang], .lang-btn[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { translate(b.dataset.lang); });
    });
    var saved = "pt";
    try { saved = localStorage.getItem(KEY) || "pt"; } catch (e) {}
    if (saved === "en" || saved === "es") translate(saved);
  }
  window.dpTranslateMain = translate;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
