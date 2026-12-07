/**
 * DPCorp Portal — Abas Novidades (/novidades) e Atualizações (/atualizacoes).
 * Fonte de dados: /data/novidades.json (mais recente primeiro) e
 * /data/atualizacoes.json (mais antigo primeiro; o último item é o mais recente).
 * Para anunciar algo novo, edite o JSON correspondente — a página se atualiza sozinha.
 * Capas: se o arquivo /assets/*.webp ainda não estiver no GitHub, o cartão mostra
 * o monograma em gradiente (sem imagem quebrada); quando o WebP subir, a capa aparece.
 */
(function () {
  function fmtDate(iso) {
    var p = (iso || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
  }
  function initials(name) {
    return (name || "?").replace(/[^A-Za-zÀ-ÿ0-9 ]/g, "").split(" ")
      .filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function coverHtml(item, name) {
    var label = esc(initials(name));
    var img = item.cover
      ? '<img src="' + esc(item.cover) + '" alt="Capa de ' + esc(name) + '" loading="lazy" decoding="async" onerror="this.remove()" />'
      : "";
    return '<div class="news-cover" aria-hidden="true"><span class="news-mono">' + label + '</span>' + img + "</div>";
  }

  var TYPE_LABEL = { app: "Aplicativo", jogo: "Jogo", projeto: "Projeto", portal: "Portal" };

  function renderNovidades(items) {
    var grid = document.getElementById("newsGrid");
    var count = document.getElementById("newsCount");
    if (!grid) return;
    var filter = grid.dataset.filter || "todos";
    var shown = items.filter(function (it) { return filter === "todos" || it.type === filter; });
    if (count) count.textContent = shown.length + (shown.length === 1 ? " lançamento" : " lançamentos");
    if (!shown.length) {
      grid.innerHTML = '<div class="card"><p>Nenhum lançamento nesta categoria por enquanto. Novos jogos e apps entram aqui assim que forem lançados.</p></div>';
      return;
    }
    grid.innerHTML = shown.map(function (it, i) {
      var badge = it.badge ? '<span class="news-badge">' + esc(it.badge) + "</span>" : "";
      var tag = (TYPE_LABEL[it.type] || "Projeto") + (it.version ? " · " + esc(it.version) : "");
      return '<a class="news-card" href="' + esc(it.route || "#") + '">' +
        (i === 0 ? '<span class="news-featured">✦ DESTAQUE</span>' : "") +
        coverHtml(it, it.title) +
        '<div class="news-body">' + badge +
        '<h3>' + esc(it.title) + "</h3>" +
        '<div class="mono news-meta">' + esc(tag) + " · " + esc(fmtDate(it.date)) + "</div>" +
        "<p>" + esc(it.summary || "") + "</p>" +
        '<span class="news-link">Ver o projeto →</span>' +
        "</div></a>";
    }).join("");
    grid.querySelectorAll(".filter-btn").forEach(function () {});
  }

  function renderAtualizacoes(items) {
    var list = document.getElementById("updatesList");
    var count = document.getElementById("updatesCount");
    if (!list) return;
    if (count) count.textContent = items.length + (items.length === 1 ? " registro" : " registros");
    var kindLabel = { atualizacao: "ATUALIZAÇÃO", novo: "NOVO", portal: "PORTAL" };
    list.innerHTML = items.map(function (it, i) {
      var inner = '<div class="upd-dot">' + (i + 1) + "</div>" +
        '<div class="upd-body">' +
        '<span class="news-badge">' + esc(kindLabel[it.kind] || "ATUALIZAÇÃO") + "</span>" +
        "<h3>" + esc(it.title) + (it.version ? ' <span class="mono upd-ver">' + esc(it.version) + "</span>" : "") + "</h3>" +
        '<div class="mono news-meta">' + esc(fmtDate(it.date)) + "</div>" +
        "<p>" + esc(it.changes || "") + "</p>" +
        (it.route ? '<a class="news-link" href="' + esc(it.route) + '">Ver →</a>' : "") +
        "</div>";
      return '<div class="upd-item' + (i === items.length - 1 ? " upd-latest" : "") + '">' + inner + "</div>";
    }).join("");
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
      load("/data/novidades.json", function (items) {
        window.__dpNovidades = items;
        renderNovidades(items);
        document.querySelectorAll("[data-news-filter]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll("[data-news-filter]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            var grid = document.getElementById("newsGrid");
            grid.dataset.filter = btn.dataset.newsFilter;
            renderNovidades(window.__dpNovidades || []);
          });
        });
      });
    }
    if (document.getElementById("updatesList")) load("/data/atualizacoes.json", renderAtualizacoes);
  });
})();
