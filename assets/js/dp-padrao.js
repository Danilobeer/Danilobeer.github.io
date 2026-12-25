/* DPCorp — padrão das páginas de projeto (17/12/2026)
   Tema claro/escuro/automático + rodapé do grupo da fonte única
   /data/grupo.json (cache local + fallback). Idioma acompanha dpcorp_lang. */
(function () {
  "use strict";
  var THEME_KEY = "dpcorp_theme";
  var GRUPO_CACHE = "dpcorp_grupo_cache_v1";
  var TXT = {
    pt: { theme: "Tema", auto: "Automático", light: "Claro", dark: "Escuro", portal: "Portal", soon: "em breve", src: "Dados do grupo atualizados pela fonte central do portal." },
    en: { theme: "Theme", auto: "Auto", light: "Light", dark: "Dark", portal: "Portal", soon: "coming soon", src: "Group details kept up to date from the portal central source." },
    es: { theme: "Tema", auto: "Automático", light: "Claro", dark: "Oscuro", portal: "Portal", soon: "pronto", src: "Datos del grupo actualizados desde la fuente central del portal." }
  };
  function lang() {
    try { var l = localStorage.getItem("dpcorp_lang"); if (TXT[l]) return l; } catch (e) {}
    return "pt";
  }
  window.dpGrupoLang = lang;

  /* ---------- tema ---------- */
  function pref() {
    try { var p = localStorage.getItem(THEME_KEY); if (p === "light" || p === "dark" || p === "auto") return p; } catch (e) {}
    return "auto";
  }
  function apply(p) {
    var dark = p === "dark" || (p === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-dp-theme", dark ? "dark" : "light");
    document.documentElement.setAttribute("data-dp-theme-pref", p);
  }
  function label(btn) {
    var t = TXT[lang()], p = pref();
    btn.textContent = "◐ " + t.theme + ": " + t[p];
    btn.setAttribute("aria-label", t.theme + ": " + t[p]);
  }
  function initTheme() {
    apply(pref());
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "dp-theme-btn"; btn.id = "dpThemeBtn";
    label(btn);
    btn.addEventListener("click", function () {
      var order = ["auto", "light", "dark"];
      var next = order[(order.indexOf(pref()) + 1) % 3];
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      apply(next); label(btn);
    });
    var nav = document.querySelector(".nav-container") || document.querySelector("header");
    if (nav) nav.appendChild(btn);
    else {
      /* página de identidade sem chrome do portal: barra fixa tema+idioma */
      var bar = document.createElement("div");
      bar.className = "dp-padrao-bar";
      bar.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:99;display:flex;gap:8px;align-items:center;background:var(--bg-card,#0c1220);border:1px solid var(--border-subtle,rgba(255,255,255,.12));border-radius:999px;padding:5px 7px;box-shadow:0 8px 28px rgba(0,0,0,.35)";
      var sw = document.createElement("div");
      sw.id = "langSwitcher"; sw.className = "lang-switcher";
      sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Selecionar idioma");
      ["pt", "en", "es"].forEach(function (code) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "lang-btn" + (lang() === code ? " active" : "");
        b.dataset.lang = code; b.textContent = code.toUpperCase();
        b.style.cssText = "background:transparent;border:none;color:var(--text-secondary,#9aa7bd);font:600 .68rem 'JetBrains Mono',monospace;padding:4px 6px;border-radius:6px;cursor:pointer";
        b.addEventListener("click", function () {
          if (window.dpApplyLang) window.dpApplyLang(code);
          else { try { localStorage.setItem("dpcorp_lang", code); } catch (e) {} }
          sw.querySelectorAll(".lang-btn").forEach(function (x) { x.classList.toggle("active", x.dataset.lang === code); });
          label(btn); renderGrupo(lastGrupo);
        });
        sw.appendChild(b);
      });
      bar.appendChild(sw); bar.appendChild(btn);
      document.body.appendChild(bar);
    }
    if (window.matchMedia) {
      var mq = matchMedia("(prefers-color-scheme: dark)");
      var on = function () { if (pref() === "auto") apply("auto"); };
      if (mq.addEventListener) mq.addEventListener("change", on);
    }
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("#langSwitcher")) setTimeout(function () { label(btn); renderGrupo(lastGrupo); }, 50);
    });
  }

  /* ---------- rodapé do grupo (fonte única) ---------- */
  var FALLBACK = { grupo: { nome: "DPCorp", nome_completo: "DPCorp — Grupo DP",
      tagline: { pt: "Holding de tecnologia, segurança mobile, IA e mídia digital · São Paulo/SP, Brasil",
                 en: "Technology, mobile security, AI and digital media holding · São Paulo/SP, Brazil",
                 es: "Holding de tecnología, seguridad móvil, IA y medios digitales · São Paulo/SP, Brasil" },
      logo_url: "https://danilobeer.github.io/assets/logo-dpcorp.webp", logo_alt: "Logotipo DPCorp" },
    portal: { nome: "Portal DPCorp", url: "https://danilobeer.github.io/" },
    redes_sociais: [
      { rede: "Instagram", handle: "@grupodpcorp", url: "https://www.instagram.com/grupodpcorp/", status: "ativo" },
      { rede: "Facebook", handle: null, url: "https://www.facebook.com/profile.php?id=61597219213300", status: "ativo" },
      { rede: "Threads", handle: null, url: null, status: "em_breve" },
      { rede: "YouTube", handle: "@grupodpcorp", url: "https://www.youtube.com/@grupodpcorp", status: "ativo" },
      { rede: "X", handle: null, url: null, status: "em_breve" },
      { rede: "LinkedIn", handle: null, url: null, status: "em_breve" } ] };
  var lastGrupo = FALLBACK;
  function https(u) { return (typeof u === "string" && u.indexOf("https://") === 0) ? u : null; }
  function valido(d) { return !!(d && d.grupo && d.grupo.nome && d.portal && https(d.portal.url) && Array.isArray(d.redes_sociais)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function renderGrupo(d) {
    if (!valido(d)) return;
    lastGrupo = d;
    var el = document.querySelector("[data-dp-grupo]");
    if (!el) return;
    var l = lang(), t = TXT[l], g = d.grupo;
    var tag = (g.tagline && (g.tagline[l] || g.tagline.pt)) || "";
    var logo = https(g.logo_url);
    var h = '<div class="dp-grupo-box">';
    if (logo) h += '<img class="dp-grupo-logo" src="' + esc(logo) + '" alt="' + esc(g.logo_alt || g.nome) + '" loading="lazy" onerror="this.remove()">';
    h += '<div class="dp-grupo-nome">' + esc(g.nome_completo || g.nome) + "</div>";
    if (tag) h += '<div class="dp-grupo-tag">' + esc(tag) + "</div>";
    h += '<div class="dp-grupo-links"><a href="' + esc(d.portal.url) + '">' + esc(t.portal) + "</a>";
    d.redes_sociais.forEach(function (r) {
      var u = https(r.url);
      if (u) h += '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(r.rede) + "</a>";
      else h += '<span aria-disabled="true">' + esc(r.rede) + " · " + esc(t.soon) + "</span>";
    });
    h += '</div><div class="dp-grupo-src">' + esc(t.src) + "</div></div>";
    el.innerHTML = h;
  }
  function initGrupo() {
    var footer = document.querySelector("footer");
    if (document.querySelector("[data-dp-grupo]")) return;
    if (!footer) { footer = document.createElement("footer"); document.body.appendChild(footer); }
    var div = document.createElement("div");
    div.className = "dp-grupo"; div.setAttribute("data-dp-grupo", "");
    footer.appendChild(div);
    var d = FALLBACK;
    try { var c = JSON.parse(localStorage.getItem(GRUPO_CACHE)); if (valido(c)) d = c; } catch (e) {}
    renderGrupo(d);
    fetch("/data/grupo.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (valido(j)) { try { localStorage.setItem(GRUPO_CACHE, JSON.stringify(j)); } catch (e) {} renderGrupo(j); }
      }).catch(function () {});
  }


  /* Downloads de APK desabilitados (19/12/2026, ordem do Danilo): nenhum botao/link
     de download de APK fica ativo no portal. Arquivos preservados. */
  function initSemDownloadApk() {
    document.querySelectorAll('a[href*="drive.usercontent.google.com/download"], a[href$=".apk"]').forEach(function (a) {
      var s = document.createElement("a");
      s.className = a.className;
      var slug = (location.pathname.match(/\/projetos\/([^.\/]+)/) || [])[1] || "";
      s.href = "/solicitar-demonstracao" + (slug ? "?app=" + encodeURIComponent(slug) : "");
      s.textContent = "Solicite demonstração";
      a.replaceWith(s);
    });
  }
  function init() { initTheme(); initGrupo(); initSemDownloadApk(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* padrao moderno 24/12/2026 */
(function(){if(window.__dpModerno)return;var sc=document.createElement('script');sc.src='/assets/js/dp-moderno.js?v=2';sc.defer=true;document.head.appendChild(sc);})();
