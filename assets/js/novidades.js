/**
 * DPCorp Portal — Abas Novidades (/novidades) e Atualizações (/atualizacoes).
 * Fonte de dados: /data/novidades.json (mais recente primeiro) e
 * /data/atualizacoes.json (mais antigo primeiro; o último item é o mais recente).
 * Para anunciar algo novo, edite o JSON correspondente — a página se atualiza sozinha.
 * Capas: se o arquivo /assets/*.webp ainda não estiver no GitHub, o cartão mostra
 * o monograma em gradiente (sem imagem quebrada); quando o WebP subir, a capa aparece.
 * Novidades (23/12/2026): o JSON mistura dois formatos — inglês (title/date/cover/
 * route/summary/type) e português (titulo/data/texto/link/categoria, sem capa,
 * ex.: notícias do PiraCidade). normalizeNovidade() unifica os dois e dá capa
 * padrão por destino/assunto; sem isso os itens em português renderizavam
 * cartões vazios, sem imagem, título nem data (imagens faltando no topo).
 * Atualizações (13/12/2026): linha do tempo agrupada por dia, cartões com logo do
 * projeto, busca, filtro por tipo e dias antigos recolhidos — ordem cronológica
 * preservada (mais antigo no topo, mais recente por último).
 */
(function () {
  function fmtDate(iso) {
    var p = (iso || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
  }
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira",
    "quinta-feira", "sexta-feira", "sábado"];
  function fmtDayLong(iso) {
    var p = (iso || "").split("-").map(Number);
    if (p.length !== 3) return iso;
    var d = new Date(p[0], p[1] - 1, p[2]);
    var dia=DIAS[d.getDay()]; return dia.charAt(0).toUpperCase()+dia.slice(1) + ", " + p[2] + " de " + MESES[p[1] - 1] + " de " + p[0];
  }
  function initials(name) {
    return (name || "?").replace(/[^A-Za-zÀ-ÿ0-9 ]/g, "").split(" ")
      .filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  var COVER_FALLBACK = "/assets/logo-dpcorp.webp";
  function coverHtml(item, name) {
    var label = esc(initials(name));
    var src = item.cover || COVER_FALLBACK;
    var img = '<img src="' + esc(src) + '" alt="Capa de ' + esc(name) + '" loading="lazy" decoding="async" ' +
      'onerror="if(this.dataset.fb){this.remove()}else{this.dataset.fb=1;this.src=\'' + COVER_FALLBACK + '\'}" />';
    return '<div class="news-cover" aria-hidden="true"><span class="news-mono">' + label + "</span>" + img + "</div>";
  }

  var TYPE_LABEL = { app: "Aplicativo", jogo: "Jogo", projeto: "Projeto", portal: "Portal" };
  var CATEGORIA_TYPE = {
    "portal": "portal", "jogos": "jogo", "jogo": "jogo",
    "aplicativos": "app", "aplicativo": "app", "comercial": "projeto",
    "fire tv": "portal", "seguranca": "portal", "projeto": "projeto"
  };
  function defaultCover(title, route) {
    var t = norm(title);
    if (route === "/piracidade" || t.indexOf("piracidade") === 0) return "/assets/piracidade-capa.webp";
    if (t.indexOf("proa livre") !== -1) return "/assets/proa-livre.webp";
    if (t.indexOf("cinecasa") !== -1) return "/assets/logos/auracast-tv.webp";
    if (t.indexOf("olhar atento") !== -1 || route === "/projetos/olhar-atento") return "/assets/girassol-calmo.webp";
    if (t.indexOf("comeca certo") !== -1 || route === "/projetos/comeca-certo") return "/assets/comeca-certo.webp";
    var m = /^\/projetos\/([a-z0-9-]+)/.exec(route || "");
    if (m) return "/assets/logos/" + m[1] + ".webp";
    return COVER_FALLBACK;
  }
  function normalizeNovidade(it) {
    it = it || {};
    var title = it.title || it.titulo || "";
    var route = it.route || it.link || "";
    if (!route && norm(title).indexOf("proa livre") !== -1) route = "/projetos/proa-livre";
    var type = it.type || CATEGORIA_TYPE[norm(it.categoria || "")] || "portal";
    if (type === "lancamento") type = "projeto";
    return {
      title: title,
      summary: it.summary || it.texto || "",
      date: it.date || it.data || "",
      route: route,
      type: type,
      version: it.version || "",
      badge: it.badge || "",
      cover: it.cover || defaultCover(title, route)
    };
  }

  /* ---------- Novidades ---------- */
  function renderNovidades(items) {
    var grid = document.getElementById("newsGrid");
    var count = document.getElementById("newsCount");
    if (!grid) return;
    var filter = grid.dataset.filter || "todos";
    var q = norm((document.getElementById("newsSearch") || {}).value || "");
    var shown = items.filter(function (it) {
      if (filter !== "todos" && it.type !== filter) return false;
      if (q && norm(it.title + " " + (it.summary || "") + " " + (it.version || "")).indexOf(q) === -1) return false;
      return true;
    });
    if (count) count.textContent = shown.length + (shown.length === 1 ? " lançamento" : " lançamentos") +
      (q || filter !== "todos" ? " (de " + items.length + " no total)" : "");
    if (!shown.length) {
      grid.innerHTML = '<div class="card"><p>Nenhum lançamento encontrado com esse filtro. Limpe a busca para ver todos.</p></div>';
      return;
    }
    grid.innerHTML = shown.slice(0,24).map(function (it, i) {
      var badge = it.badge ? '<span class="news-badge">' + esc(it.badge) + "</span>" : "";
      var tag = (TYPE_LABEL[it.type] || "Projeto") + (it.version ? " · " + esc(it.version) : "");
      return '<a class="news-card" href="' + esc(it.route || "#") + '">' +
        (i === 0 && !q && filter === "todos" ? '<span class="news-featured">✦ DESTAQUE</span>' : "") +
        coverHtml(it, it.title) +
        '<div class="news-body">' + badge +
        "<h3>" + esc(it.title) + "</h3>" +
        '<div class="mono news-meta">' + esc(tag) + " · " + esc(fmtDate(it.date)) + "</div>" +
        "<p>" + esc(it.summary || "") + "</p>" +
        '<span class="news-link">Ver o projeto →</span>' +
        "</div></a>";
    }).join("")+(shown.length>24?'<button type="button" id="newsMore" style="grid-column:1/-1;padding:14px;border-radius:12px;cursor:pointer">Mostrar mais lançamentos ('+(shown.length-24)+')</button>':"");
    var mb=document.getElementById("newsMore");if(mb)mb.onclick=function(){grid.dataset.all="1";shown=shown;grid.innerHTML=shown.map(function(it){return '<a class="news-card" href="'+esc(it.route||"#")+'">'+coverHtml(it,it.title)+'<div class="news-body"><h3>'+esc(it.title)+"</h3><p>"+esc(it.summary||"")+"</p></div></a>"}).join("")};
  }

  /* ---------- Atualizações ---------- */
  var LOGO_ALIAS = {
    "dp-financas": "pode-gastar", "dp-curta": "corta-cena", "dp-rafael": "rafael",
    "dp-jogos": "mesa-de-jogos", "dp-quiz": "sabe-mais", "dp-cobra": "sucuri",
    "dp-quebra-blocos": "rebate", "dp-campo-minado": "desarma", "dpsudoku": "grade-nove",
    "dpmemoria": "lembra", "dpdesliza": "desliza", "dp2048": "dobra", "dp-blocos": "linha-certa"
  };
  var KIND = {
    atualizacao: { label: "ATUALIZAÇÃO", cls: "kind-upd" },
    novo: { label: "NOVO", cls: "kind-new" },
    portal: { label: "PORTAL", cls: "kind-portal" }
  };
  function logoHtml(it) {
    var slug = (it.route || "").replace(/^\/projetos\//, "").split(/[/#?]/)[0];
    var file = LOGO_ALIAS[slug] || slug;
    var MARCA_LOGO = { "/piracidade": "/assets/piracidade-logo.webp", "/rbctc": "/assets/logos-novos-2026-12-26/rbctc-fundo-escuro.webp",
      "/novelinhas": "data:image/webp;base64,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", "/portfolio": "/assets/logo-dpcorp.webp",
      "/": "/assets/logo-dpcorp.webp" };
    var marcaSrc = MARCA_LOGO[(it.route || "").split(/[/#?]/)[0] === "" ? "/" : "/" + (it.route || "").split(/[/#?]/)[1]] ||
      (/piracidade/i.test(it.title || "") ? "/assets/piracidade-logo.webp" :
       /novelinhas/i.test(it.title || "") ? "data:image/webp;base64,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" :
       /rbctc/i.test(it.title || "") ? "/assets/logos-novos-2026-12-26/rbctc-fundo-escuro.webp" : null);
    var img = marcaSrc
      ? '<img src="' + esc(marcaSrc) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()" />'
      : file && it.route.indexOf("/projetos/") === 0
      ? '<img src="/assets/logos/' + esc(file) + '.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()" />'
      : "";
    return '<span class="upd-logo" aria-hidden="true"><span class="upd-mono">' +
      esc(initials(it.title)) + "</span>" + img + "</span>";
  }

  var updState = { items: [], kind: "todos", scope: "projetos", q: "", date: "", order: "desc", page: 1, perPage: 10 };
  function isNews(it) { return (it.route || "").indexOf("/piracidade") === 0; }
  function updKind(it) {
    var k = it.kind || "";
    if (k === "lancamento") return "novo";
    if (k === "atualizado") return "atualizacao";
    if (KIND[k]) return k;
    return /portal/i.test(it.categoria || "") ? "portal" : "atualizacao";
  }
  function normalizeUpd(it) {
    return { title: it.title || it.titulo || "Atualização", version: it.version || "",
      date: it.date || it.data || "", route: it.route || it.link || "",
      changes: it.changes || it.texto || "", kind: updKind(it) };
  }
  function renderAtualizacoes() {
    var list = document.getElementById("updatesList");
    var count = document.getElementById("updatesCount");
    var pager = document.getElementById("updPager");
    var summary = document.getElementById("updSummary");
    if (!list) return;
    var items = updState.items, maxDate = items.reduce(function(m,it){return (it.date||'')>m?(it.date||''):m;},''); var lastIdx = items.map(function(it,i){return i;}).filter(function(i){return items[i].date===maxDate;}).pop();
    if (summary && !summary.dataset.done) {
      var byKind = { atualizacao: 0, novo: 0, portal: 0 }, days = {}, news = 0;
      items.forEach(function (it) { byKind[it.kind]++; if (it.date) days[it.date] = 1; if (isNews(it)) news++; });
      summary.innerHTML =
        '<div class="upd-sum"><strong>' + items.length + '</strong><span>registros no histórico</span></div>' +
        '<div class="upd-sum"><strong>' + byKind.atualizacao + '</strong><span>atualizações</span></div>' +
        '<div class="upd-sum"><strong>' + (items.length - news) + '</strong><span>de projetos</span></div>' +
        '<div class="upd-sum"><strong>' + news + '</strong><span>notícias PiraCidade</span></div>' +
        '<div class="upd-sum"><strong>' + Object.keys(days).length + '</strong><span>dias registrados</span></div>';
      summary.dataset.done = "1";
      var sel = document.getElementById("updDate");
      if (sel) Object.keys(days).sort().reverse().forEach(function (d) {
        var n = items.filter(function (it) { return it.date === d; }).length;
        var o = document.createElement("option"); o.value = d;
        o.textContent = fmtDayLong(d) + " (" + n + ")"; sel.appendChild(o);
      });
    }
    var visible = items.map(function (it, i) { return i; }).filter(function (i) {
      var it = items[i];
      return (updState.scope === "todos" || (updState.scope === "noticias") === isNews(it)) &&
        (updState.kind === "todos" || it.kind === updState.kind) &&
        (!updState.date || it.date === updState.date) &&
        (!updState.q || norm(it.title + " " + it.version + " " + it.changes + " " + it.date).indexOf(updState.q) !== -1);
    });
    visible.sort(function(a,b){var da=items[a].date||'',db=items[b].date||'';var c=da<db?-1:(da>db?1:a-b);return updState.order==='desc'?-c:c;});
    var pages = Math.max(1, Math.ceil(visible.length / updState.perPage));
    if (updState.page > pages) updState.page = pages;
    var from = (updState.page - 1) * updState.perPage;
    var pageIdx = visible.slice(from, from + updState.perPage);
    if (count) count.textContent = visible.length
      ? "Mostrando " + (from + 1) + "–" + (from + pageIdx.length) + " de " + visible.length +
        " registros · página " + updState.page + " de " + pages + " · " + items.length + " no histórico"
      : "Nenhum registro encontrado";
    if (!visible.length) {
      list.innerHTML = '<div class="card"><p>Nenhum registro encontrado. Limpe a busca ou troque o filtro para ver o histórico completo.</p></div>';
      if (pager) pager.innerHTML = "";
      return;
    }
    var groups = [], byDate = {};
    pageIdx.forEach(function (i) {
      var d = items[i].date || "";
      if (!byDate[d]) { byDate[d] = { date: d, idx: [] }; groups.push(byDate[d]); }
      byDate[d].idx.push(i);
    });
    list.innerHTML = groups.map(function (g) {
      var cards = g.idx.map(function (i) {
        var it = items[i], k = KIND[it.kind] || KIND.atualizacao;
        var long = (it.changes || "").length > 260;
        return '<article class="upd-card' + (i === lastIdx ? " upd-latest" : "") + '"' +
          (i === lastIdx ? ' id="updLatest"' : "") + ">" + logoHtml(it) +
          '<div class="upd-main"><div class="upd-head"><h3>' + esc(it.title) + "</h3>" +
          (it.version ? '<span class="upd-ver mono">' + esc(it.version) + "</span>" : "") +
          '<span class="upd-kind ' + k.cls + '">' + k.label + "</span>" +
          (i === lastIdx ? '<span class="upd-newest">★ MAIS RECENTE</span>' : "") +
          '<span class="upd-date">' + esc(fmtDayLong(it.date)) + "</span></div>" +
          '<p class="upd-changes' + (long ? " clamp" : "") + '">' + esc(it.changes || "") + "</p>" +
          '<div class="upd-foot">' +
          (long ? '<button type="button" class="upd-more" aria-expanded="false">Ver mais</button>' : "") +
          (it.route ? '<a class="news-link" href="' + esc(it.route) + '">Ver projeto →</a>' : "") +
          "</div></div></article>";
      }).join("");
      return '<section class="upd-day" aria-label="' + esc(fmtDayLong(g.date)) + '">' +
        '<div class="upd-day-head" style="cursor:default"><span class="upd-day-dot" aria-hidden="true"></span>' +
        '<span class="upd-day-title">' + esc(fmtDayLong(g.date)) + "</span>" +
        '<span class="upd-day-count mono">' + g.idx.length + (g.idx.length === 1 ? " registro nesta página" : " registros nesta página") +
        "</span></div><div class=\"upd-day-body\">" + cards + "</div></section>";
    }).join("");
    list.querySelectorAll(".upd-more").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = btn.closest(".upd-main").querySelector(".upd-changes");
        var expanded = p.classList.toggle("clamp") === false;
        btn.textContent = expanded ? "Ver menos" : "Ver mais";
        btn.setAttribute("aria-expanded", expanded);
      });
    });
    if (pager) {
      pager.innerHTML = '<button type="button" id="updPrev"' + (updState.page <= 1 ? " disabled" : "") + '>← Anterior</button>' +
        '<span class="mono" style="color:var(--text-secondary);font-size:.9rem">Página ' + updState.page + " de " + pages + "</span>" +
        '<button type="button" id="updNext"' + (updState.page >= pages ? " disabled" : "") + '>Próxima →</button>';
      var go = function (p) { updState.page = p; renderAtualizacoes();
        var el = document.getElementById("updatesCount"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
      var prev = document.getElementById("updPrev"), next = document.getElementById("updNext");
      if (prev) prev.addEventListener("click", function () { go(updState.page - 1); });
      if (next) next.addEventListener("click", function () { go(updState.page + 1); });
    }
  }

  function load(jsonUrl, render) {
    fetch(jsonUrl, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) { render(data.items || []); })
      .catch(function () {
        var el = document.getElementById("newsGrid") || document.getElementById("updatesList");
        if (el) el.innerHTML = '<div class="card"><p>Não foi possível carregar a lista agora. Tente recarregar a página ou consulte o <a href="/feed.xml" style="color:#00f2fe;">feed RSS</a>.</p></div>';
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("newsGrid")) {
      load("/data/novidades.json", function (rawItems) {
        var items = (rawItems || []).map(normalizeNovidade);
        window.__dpNovidades = items;
        renderNovidades(items);
        document.querySelectorAll("[data-news-filter]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll("[data-news-filter]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            document.getElementById("newsGrid").dataset.filter = btn.dataset.newsFilter;
            renderNovidades(window.__dpNovidades || []);
          });
        });
        var search = document.getElementById("newsSearch");
        if (search) search.addEventListener("input", function () { renderNovidades(window.__dpNovidades || []); });
      });
    }
    if (document.getElementById("updatesList")) {
      load("/data/atualizacoes.json", function (items) {
        updState.items = items.map(normalizeUpd);
        renderAtualizacoes();
        document.querySelectorAll("[data-upd-scope]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll("[data-upd-scope]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            updState.scope = btn.dataset.updScope; updState.page = 1;
            renderAtualizacoes();
          });
        });
        document.querySelectorAll("[data-upd-filter]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll("[data-upd-filter]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            updState.kind = btn.dataset.updFilter; updState.page = 1;
            renderAtualizacoes();
          });
        });
        var search = document.getElementById("updSearch");
        if (search) search.addEventListener("input", function () {
          updState.q = norm(search.value.trim()); updState.page = 1;
          renderAtualizacoes();
        });
        var dateSel = document.getElementById("updDate");
        if (dateSel) dateSel.addEventListener("change", function () {
          updState.date = dateSel.value; updState.page = 1; renderAtualizacoes();
        });
        var orderSel = document.getElementById("updOrder");
        if (orderSel) orderSel.addEventListener("change", function () {
          updState.order = orderSel.value; updState.page = 1; renderAtualizacoes();
        });
        var clear = document.getElementById("updClear");
        if (clear) clear.addEventListener("click", function () {
          updState.kind = "todos"; updState.scope = "projetos"; updState.q = ""; updState.date = ""; updState.order = "desc"; updState.page = 1;
          if (search) search.value = "";
          if (dateSel) dateSel.value = "";
          if (orderSel) orderSel.value = "desc";
          document.querySelectorAll("[data-upd-scope]").forEach(function (b) {
            b.classList.toggle("active", b.dataset.updScope === "projetos");
          });
          document.querySelectorAll("[data-upd-filter]").forEach(function (b) {
            b.classList.toggle("active", b.dataset.updFilter === "todos");
          });
          renderAtualizacoes();
        });
        var jump = document.getElementById("updJumpLatest");
        if (jump) jump.addEventListener("click", function () {
          if (clear) clear.click();
          var el = document.getElementById("updLatest");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }
  });
})();
