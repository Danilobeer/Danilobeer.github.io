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
    grid.innerHTML = shown.map(function (it, i) {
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
    }).join("");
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
    var img = file && it.route.indexOf("/projetos/") === 0
      ? '<img src="/assets/logos/' + esc(file) + '.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()" />'
      : "";
    return '<span class="upd-logo" aria-hidden="true"><span class="upd-mono">' +
      esc(initials(it.title)) + "</span>" + img + "</span>";
  }

  var updState = { items: [], kind: "todos", q: "", expanded: {} };

  function renderAtualizacoes() {
    var list = document.getElementById("updatesList");
    var count = document.getElementById("updatesCount");
    if (!list) return;
    var items = updState.items;
    var lastIdx = items.length - 1;
    var filtering = updState.kind !== "todos" || !!updState.q;
    var visible = items.map(function (it, i) {
      var ok = (updState.kind === "todos" || it.kind === updState.kind) &&
        (!updState.q || norm(it.title + " " + (it.version || "") + " " + (it.changes || "")).indexOf(updState.q) !== -1);
      return ok ? i : -1;
    }).filter(function (i) { return i >= 0; });

    if (count) count.textContent = filtering
      ? visible.length + " de " + items.length + " registros (filtro ativo)"
      : items.length + " registros · do mais antigo ao mais recente";

    if (!visible.length) {
      list.innerHTML = '<div class="card"><p>Nenhum registro encontrado. Limpe a busca ou troque o filtro para ver o histórico completo.</p></div>';
      return;
    }

    // Agrupa por dia preservando a ordem cronológica do arquivo.
    var groups = [], byDate = {};
    visible.forEach(function (i) {
      var d = items[i].date || "";
      if (!byDate[d]) { byDate[d] = { date: d, idx: [] }; groups.push(byDate[d]); }
      byDate[d].idx.push(i);
    });
    var openFrom = Math.max(0, groups.length - 2); // 2 dias mais recentes abertos

    list.innerHTML = groups.map(function (g, gi) {
      var open = filtering || gi >= openFrom || updState.expanded[g.date];
      var cards = g.idx.map(function (i) {
        var it = items[i];
        var k = KIND[it.kind] || KIND.atualizacao;
        var long = (it.changes || "").length > 260;
        return '<article class="upd-card' + (i === lastIdx ? " upd-latest" : "") + '"' +
          (i === lastIdx ? ' id="updLatest"' : "") + ">" +
          logoHtml(it) +
          '<div class="upd-main">' +
          '<div class="upd-head"><h3>' + esc(it.title) + "</h3>" +
          (it.version ? '<span class="upd-ver mono">' + esc(it.version) + "</span>" : "") +
          '<span class="upd-kind ' + k.cls + '">' + k.label + "</span>" +
          (i === lastIdx ? '<span class="upd-newest">★ MAIS RECENTE</span>' : "") +
          "</div>" +
          '<p class="upd-changes' + (long ? " clamp" : "") + '">' + esc(it.changes || "") + "</p>" +
          '<div class="upd-foot">' +
          (long ? '<button type="button" class="upd-more" aria-expanded="false">Ver mais</button>' : "") +
          (it.route ? '<a class="news-link" href="' + esc(it.route) + '">Ver projeto →</a>' : "") +
          "</div></div></article>";
      }).join("");
      return '<section class="upd-day" aria-label="' + esc(fmtDayLong(g.date)) + '">' +
        '<button type="button" class="upd-day-head" data-day="' + esc(g.date) + '" aria-expanded="' + open + '">' +
        '<span class="upd-day-dot" aria-hidden="true"></span>' +
        '<span class="upd-day-title">' + esc(fmtDayLong(g.date)) + "</span>" +
        '<span class="upd-day-count mono">' + g.idx.length + (g.idx.length === 1 ? " registro" : " registros") + "</span>" +
        '<span class="upd-day-chev" aria-hidden="true">' + (open ? "▾" : "▸") + "</span></button>" +
        '<div class="upd-day-body"' + (open ? "" : " hidden") + ">" + cards + "</div></section>";
    }).join("");

    list.querySelectorAll(".upd-day-head").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var body = btn.nextElementSibling;
        var nowOpen = body.hidden;
        body.hidden = !nowOpen;
        btn.setAttribute("aria-expanded", nowOpen);
        btn.querySelector(".upd-day-chev").textContent = nowOpen ? "▾" : "▸";
        updState.expanded[btn.dataset.day] = nowOpen;
      });
    });
    list.querySelectorAll(".upd-more").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = btn.closest(".upd-main").querySelector(".upd-changes");
        var expanded = p.classList.toggle("clamp") === false;
        btn.textContent = expanded ? "Ver menos" : "Ver mais";
        btn.setAttribute("aria-expanded", expanded);
      });
    });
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
        updState.items = items;
        renderAtualizacoes();
        document.querySelectorAll("[data-upd-filter]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll("[data-upd-filter]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            updState.kind = btn.dataset.updFilter;
            renderAtualizacoes();
          });
        });
        var search = document.getElementById("updSearch");
        if (search) search.addEventListener("input", function () {
          updState.q = norm(search.value.trim());
          renderAtualizacoes();
        });
        var jump = document.getElementById("updJumpLatest");
        if (jump) jump.addEventListener("click", function () {
          updState.kind = "todos"; updState.q = "";
          if (search) search.value = "";
          document.querySelectorAll("[data-upd-filter]").forEach(function (b) {
            b.classList.toggle("active", b.dataset.updFilter === "todos");
          });
          renderAtualizacoes();
          var el = document.getElementById("updLatest");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }
  });
})();
