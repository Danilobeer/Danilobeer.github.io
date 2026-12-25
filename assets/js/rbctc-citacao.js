/* RBCTC — Citação pronta em um clique (APA 7 + BibTeX)
   Lê os metadados citation_* já presentes em cada artigo e monta as
   referências sem inventar volume, número, páginas ou DOI (a RBCTC
   ainda não tem ISSN/DOI; quando tiver, basta acrescentar os metadados
   citation_volume / citation_issue / citation_doi e estender aqui).
   Uso: <script src="/assets/js/rbctc-citacao.js" defer></script>
   Insere a caixa "Como citar" antes do <footer> do artigo. */
(function () {
  'use strict';

  function meta(name) {
    var el = document.querySelector('meta[name="' + name + '"]');
    return el ? (el.getAttribute('content') || '').trim() : '';
  }

  /* "Danilo Aparecido Barbosa Pinheiro" -> { surname: "Pinheiro", given: "Danilo Aparecido Barbosa", initials: "D. A. B." } */
  function parseAuthor(full) {
    var parts = String(full || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return { surname: '', given: '', initials: '' };
    var surname = parts[parts.length - 1];
    var givenParts = parts.slice(0, -1);
    var initials = givenParts.map(function (p) {
      return p.charAt(0).toUpperCase() + '.';
    }).join(' ');
    return { surname: surname, given: givenParts.join(' '), initials: initials };
  }

  /* APA 7: título do artigo em sentence case, preservando siglas (IA, RBCTC),
     palavras com maiúscula interna (IoT, BrewLab) e a 1ª palavra após ":". */
  function sentenceCase(title) {
    var afterColon = true; // primeira palavra mantém maiúscula
    return String(title || '').split(/(\s+)/).map(function (token) {
      if (!token.trim()) return token;
      var word = token;
      var isAcronym = /^[A-ZÀ-Þ]{2,}[.,;:)]?$/.test(word);
      var hasInnerCap = /[a-zà-ÿ][A-ZÀ-Þ]/.test(word);
      var out;
      if (isAcronym || hasInnerCap) {
        out = word;
      } else if (afterColon) {
        out = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      } else {
        out = word.toLowerCase();
      }
      afterColon = /:$/.test(word);
      return out;
    }).join('');
  }

  function yearOf(dateStr) {
    var m = String(dateStr || '').match(/(\d{4})/);
    return m ? m[1] : '';
  }

  function buildAPA(d) {
    var a = parseAuthor(d.author);
    var authorPart = a.surname + (a.initials ? ', ' + a.initials : '');
    var title = sentenceCase(d.title).replace(/\.+$/, '');
    return authorPart + ' (' + yearOf(d.date) + '). ' + title + '. ' +
      d.journal + '. ' + d.url;
  }

  function buildAPAHtml(d) {
    var a = parseAuthor(d.author);
    var authorPart = a.surname + (a.initials ? ', ' + a.initials : '');
    var title = sentenceCase(d.title).replace(/\.+$/, '');
    return escapeHtml(authorPart) + ' (' + yearOf(d.date) + '). ' +
      escapeHtml(title) + '. <em>' + escapeHtml(d.journal) + '</em>. ' +
      escapeHtml(d.url);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function stripAccents(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  var STOP = { a: 1, o: 1, as: 1, os: 1, um: 1, uma: 1, de: 1, da: 1, do: 1,
    das: 1, dos: 1, e: 1, em: 1, na: 1, no: 1, the: 1, of: 1, and: 1, in: 1, on: 1 };

  function bibKey(d) {
    var a = parseAuthor(d.author);
    var words = stripAccents(d.title).toLowerCase().replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/).filter(function (w) { return w && !STOP[w]; });
    /* duas palavras do título: evita colisão entre versões PT/EN */
    return stripAccents(a.surname).toLowerCase().replace(/[^a-z]/g, '') +
      yearOf(d.date) + (words.slice(0, 2).join('') || 'artigo');
  }

  function bibEscape(s) {
    return String(s).replace(/([&%#_])/g, '\\$1');
  }

  function buildBibTeX(d) {
    var a = parseAuthor(d.author);
    var author = a.surname + (a.given ? ', ' + a.given : '');
    var lang = /^en/i.test(d.language || '') ? 'english' : 'portuguese';
    var lines = [
      '@article{' + bibKey(d) + ',',
      '  author  = {' + bibEscape(author) + '},',
      '  title   = {{' + bibEscape(d.title) + '}},',
      '  journal = {' + bibEscape(d.journal) + '},',
      '  year    = {' + yearOf(d.date) + '},',
      '  url     = {' + d.url + '},',
      '  language = {' + lang + '},',
      '  note    = {Licença CC BY 4.0}',
      '}'
    ];
    return lines.join('\n');
  }

  function copyText(text, html) {
    if (navigator.clipboard && typeof window !== 'undefined' && window.ClipboardItem && html) {
      var item = new ClipboardItem({
        'text/plain': new Blob([text], { type: 'text/plain' }),
        'text/html': new Blob([html], { type: 'text/html' })
      });
      return navigator.clipboard.write([item]).catch(function () {
        return navigator.clipboard.writeText(text);
      });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy') ? resolve() : reject(new Error('copy'));
      } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function init() {
    var d = {
      title: meta('citation_title'),
      author: meta('citation_author'),
      date: meta('citation_publication_date'),
      journal: meta('citation_journal_title'),
      language: meta('citation_language') || document.documentElement.lang,
      url: meta('citation_abstract_html_url') ||
        (document.querySelector('link[rel="canonical"]') || {}).href || location.href
    };
    if (!d.title || !d.author) return; // página sem metadados de artigo: não insere nada
    if (document.querySelector('.rbctc-citar')) return;

    var en = /^en/i.test(d.language || '');
    var L = en
      ? { head: 'Cite this article', copyApa: 'Copy APA', copyBib: 'Copy BibTeX', copied: 'Copied!', fail: 'Select and copy manually' }
      : { head: 'Como citar este artigo', copyApa: 'Copiar APA', copyBib: 'Copiar BibTeX', copied: 'Copiado!', fail: 'Selecione e copie manualmente' };

    var apa = buildAPA(d);
    var apaHtml = buildAPAHtml(d);
    var bib = buildBibTeX(d);

    var style = document.createElement('style');
    style.textContent =
      '.rbctc-citar{border:1px solid #d8c9a8;background:#fffdf6;border-radius:10px;padding:16px 18px;margin:28px 0;font-size:.95rem}' +
      '.rbctc-citar h2{font-size:1.05rem;margin:0 0 10px}' +
      '.rbctc-citar .rotulo{font-weight:bold;font-size:.8rem;letter-spacing:.04em;text-transform:uppercase;color:#8a6d2f;margin:12px 0 4px}' +
      '.rbctc-citar p.ref{margin:0 0 8px;word-break:break-word}' +
      '.rbctc-citar pre{margin:0 0 8px;white-space:pre-wrap;word-break:break-word;background:#f6efe0;border-radius:6px;padding:10px 12px;font-size:.85rem}' +
      '.rbctc-citar button{cursor:pointer;border:1px solid #004B87;background:#004B87;color:#fff;border-radius:6px;padding:6px 14px;font-size:.9rem}' +
      '.rbctc-citar button:hover{background:#003a68}' +
      '.rbctc-citar .feedback{margin-left:10px;color:#1c6b34;font-weight:bold}';
    document.head.appendChild(style);

    var box = document.createElement('section');
    box.className = 'rbctc-citar';
    box.setAttribute('aria-label', L.head);
    box.innerHTML =
      '<h2>' + L.head + '</h2>' +
      '<div class="rotulo">APA 7</div>' +
      '<p class="ref"></p>' +
      '<button type="button" data-copy="apa">' + L.copyApa + '</button>' +
      '<div class="rotulo">BibTeX</div>' +
      '<pre></pre>' +
      '<button type="button" data-copy="bibtex">' + L.copyBib + '</button>' +
      '<span class="feedback" role="status" aria-live="polite"></span>';
    box.querySelector('p.ref').innerHTML = apaHtml;
    box.querySelector('pre').textContent = bib;

    var feedback = box.querySelector('.feedback');
    box.addEventListener('click', function (ev) {
      var btn = ev.target.closest('button[data-copy]');
      if (!btn) return;
      var isApa = btn.getAttribute('data-copy') === 'apa';
      copyText(isApa ? apa : bib, isApa ? apaHtml : null).then(function () {
        feedback.textContent = L.copied;
        setTimeout(function () { feedback.textContent = ''; }, 2500);
      }).catch(function () {
        feedback.textContent = L.fail;
      });
    });

    var footer = document.querySelector('main footer, footer');
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(box, footer);
    } else {
      (document.querySelector('main') || document.body).appendChild(box);
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else { init(); }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAuthor: parseAuthor, sentenceCase: sentenceCase,
      buildAPA: buildAPA, buildAPAHtml: buildAPAHtml, buildBibTeX: buildBibTeX,
      bibKey: bibKey, copyText: copyText };
  }
})();
