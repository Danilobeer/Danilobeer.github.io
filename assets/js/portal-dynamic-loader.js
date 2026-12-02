/**
 * DPCorp Portal V6.4 — Dynamic Asset Registry Loader (Hardened Zero-Trust)
 * - Visitantes anônimos: consomem exclusivamente /data/assets-public.json (sem expor rotas vault_only).
 * - Sincroniza tanto .dp-asset-count (total do ecossistema) quanto .dp-public-count (vitrine pública).
 */
(async function loadDPCorpRegistry() {
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isAdminSessionHint() {
    try {
      const gateRaw = localStorage.getItem('dpcorp_auth_gate_session') || sessionStorage.getItem('dpcorp_auth_gate_session');
      if (gateRaw) {
        const parsed = JSON.parse(gateRaw);
        if (parsed && parsed.expiresAt && Date.now() < parsed.expiresAt) return true;
      }
      if (window.__DPCORP_ADMIN_VERIFIED__ === true) return true;
    } catch (_) {}
    return false;
  }

  try {
    const res = await fetch('/data/assets-public.json', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const isAdmin = isAdminSessionHint();
    const visibleAssets = (data.assets || []).filter(a => a.visibility === 'public');

    const totalCount = data.total_assets || visibleAssets.length;
    const publicCount = data.public_assets || visibleAssets.length;

    document.querySelectorAll('.dp-asset-count').forEach(el => {
      el.textContent = String(totalCount);
    });
    document.querySelectorAll('.dp-public-count').forEach(el => {
      el.textContent = String(publicCount);
    });
    document.querySelectorAll('#asset-counter, #dpcorp-total-assets').forEach(el => {
      el.textContent = `${totalCount} Ativos`;
    });

    const grid = document.getElementById('assets-grid') || document.getElementById('dpcorp-autosync-grid');
    const filtersEl = document.getElementById('category-filters');
    if (!grid) return;

    const renderCards = (brandFilter = 'ALL') => {
      const list = brandFilter === 'ALL'
        ? visibleAssets
        : visibleAssets.filter(a => a.brand === brandFilter);

      grid.innerHTML = list.map(a => {
        const safeName = escapeHtml(a.name);
        const safeBrand = escapeHtml(a.brand);
        const safeId = escapeHtml(a.id);
        const safeCat = escapeHtml(a.category);
        const safeVer = escapeHtml(a.version);
        const safeLogo = escapeHtml(a.logo);
        const safeRoute = escapeHtml(a.route);

        const actionHtml = isAdmin
          ? `<a href="${safeRoute}" class="btn btn-primary btn-sm">Acessar / Testar Ativo →</a>`
          : `<a href="${safeRoute}" class="btn btn-outline btn-sm">Ver Detalhes →</a>`;

        return `
          <div class="eng-card">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <img src="${safeLogo}" alt="Logo ${safeName}" loading="lazy" style="width:44px;height:44px;border-radius:10px;border:1px solid rgba(0,242,254,0.35);object-fit:cover;" />
              <span class="eng-badge" style="margin-bottom:0;">#${safeId} · ${safeBrand}</span>
            </div>
            <h3>${safeName}</h3>
            <p>${safeCat} · <span class="mono" style="font-size:0.76rem;color:#00F2FE;">${safeVer}</span></p>
            <div style="margin-top:14px;">${actionHtml}</div>
          </div>
        `;
      }).join('');
    };

    if (filtersEl) {
      const brands = ['ALL', ...Array.from(new Set(visibleAssets.map(a => a.brand)))];
      filtersEl.innerHTML = brands.map(b => `
        <button type="button" class="btn btn-outline btn-sm" data-brand="${escapeHtml(b)}" style="cursor:pointer;">
          ${b === 'ALL' ? `Todos (${visibleAssets.length})` : escapeHtml(b)}
        </button>
      `).join('');

      filtersEl.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          filtersEl.querySelectorAll('button').forEach(x => x.classList.remove('btn-primary'));
          btn.classList.add('btn-primary');
          renderCards(btn.dataset.brand);
        });
      });
      const firstBtn = filtersEl.querySelector('button');
      if (firstBtn) firstBtn.classList.add('btn-primary');
    }

    renderCards('ALL');
  } catch (err) {
    console.warn('[Portal V6.4 Loader] Falha ao carregar assets-public.json:', err);
  }
})();
