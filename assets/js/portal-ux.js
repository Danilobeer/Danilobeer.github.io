/**
 * DPCorp Portal — Fase 2: UX Dinâmica, Busca Instantânea (Ctrl+K),
 * Spotlight nos Cards, Contadores Animados e Mapa Interativo do Ecossistema.
 */
(function initDPCorpUX() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Contadores animados nos KPIs do Hero */
  function animateKPIs() {
    const kpis = document.querySelectorAll('.kpi-value, .kpi-num, .kpi-grid strong, .kpi-grid .val');
    if (!kpis.length || prefersReducedMotion) return;
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = el.textContent.trim();
        const match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = parseInt(match[1], 10);
        const suffix = match[2] || '';
        if (isNaN(target) || target <= 1) return;
        let start = 0;
        const duration = 900;
        const t0 = performance.now();
        function step(now) {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(start + (target - start) * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.3 });
    kpis.forEach(el => io.observe(el));
  }

  /* 2. Efeito Spotlight nos cards ao mover o mouse */
  function initSpotlight() {
    if (prefersReducedMotion) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.project-card, .eng-card, .about-card, .dpcorp-module-card, .eco-node');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  }

  /* 3. Scroll Reveal suave nas seções */
  function initReveal() {
    if (prefersReducedMotion) return;
    const targets = document.querySelectorAll('section.section, .eng-card, .about-card');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('dp-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(el => {
      el.classList.add('dp-reveal');
      io.observe(el);
    });
  }

  /* 4. Barra de Busca Instantânea na seção #ecossistema (sem duplicar #projectSearch) */
  function initInlineSearch() {
    const filterBar = document.querySelector('#ecossistema .filter-bar');
    const grid = document.getElementById('projectsGrid');
    if (!filterBar || !grid) return;

    let input = document.getElementById('projectSearch');
    let countEl = document.getElementById('dpSearchCount');

    if (input) {
      if (!countEl) {
        countEl = document.createElement('span');
        countEl.id = 'dpSearchCount';
        countEl.className = 'mono dp-search-count';
        countEl.style.marginLeft = '10px';
        input.parentNode.appendChild(countEl);
      }
    } else {
      const wrap = document.createElement('div');
      wrap.className = 'dp-search-toolbar';
      wrap.innerHTML = `
        <div class="dp-search-box">
          <span class="dp-search-icon" aria-hidden="true">⌕</span>
          <input id="dpProjectSearch" type="search" placeholder="Buscar projeto por nome, tecnologia ou vertical..." aria-label="Buscar projetos no ecossistema" autocomplete="off" />
          <button type="button" id="dpOpenCmdBtn" class="dp-kbd-btn" title="Abrir busca rápida (Ctrl+K)">Ctrl K</button>
        </div>
        <span id="dpSearchCount" class="mono dp-search-count"></span>
      `;
      filterBar.parentNode.insertBefore(wrap, filterBar);
      input = document.getElementById('dpProjectSearch');
      countEl = document.getElementById('dpSearchCount');
    }

    function applyTextFilter() {
      const q = (input.value || '').trim().toLowerCase();
      const cards = Array.from(grid.children);
      let visible = 0;
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const match = !q || text.includes(q);
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      countEl.textContent = q ? `${visible} resultado(s)` : `${cards.length} ativos visíveis`;
    }

    input.addEventListener('input', applyTextFilter);
    filterBar.addEventListener('click', () => setTimeout(applyTextFilter, 30));
    setTimeout(applyTextFilter, 120);
  }

  /* 5. Command Palette Global (Ctrl+K / Cmd+K) */
  function initCommandPalette() {
    const modal = document.createElement('div');
    modal.id = 'dpCmdPalette';
    modal.className = 'dp-cmd-backdrop';
    modal.setAttribute('hidden', '');
    modal.innerHTML = `
      <div class="dp-cmd-dialog" role="dialog" aria-modal="true" aria-label="Navegação rápida DPCorp">
        <div class="dp-cmd-header">
          <span aria-hidden="true">⌕</span>
          <input id="dpCmdInput" type="text" placeholder="Ir para projeto ou página (ex: AEGIS, Status, RBCTC)..." autocomplete="off" />
          <kbd>ESC</kbd>
        </div>
        <div id="dpCmdList" class="dp-cmd-list"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const pages = [
      { title: 'Início — Portal DPCorp', sub: 'Página Principal · 25 Ativos', url: '/' },
      { title: 'Soluções & Simuladores B2B', sub: 'Simuladores de Retorno Operacional', url: '/solucoes' },
      { title: 'Sobre o Grupo DP', sub: 'Institucional & Liderança Técnica', url: '/sobre' },
      { title: 'Engenharia & Arquitetura Zero-Trust', sub: 'Stack, Criptografia & Auth-Gate', url: '/engenharia' },
      { title: 'Status do Ecossistema (25 Ativos)', sub: 'Monitoramento & Matriz de Versões', url: '/status' },
      { title: 'Contato & Parcerias', sub: 'Canal Institucional Seguro', url: '/contato' },
      { title: 'DPCorp Command Center', sub: 'Governança & Telemetria Central (#01)', url: '/projetos/dpcorp-command-center' },
      { title: 'AEGIS CORE & AdSilence', sub: 'Segurança Mobile & DNS Local (#02)', url: '/projetos/aegis-core' },
      { title: 'DPNetControl', sub: 'Auditoria & Controle de Rede (#03)', url: '/projetos/dpnetcontrol' },
      { title: 'DPSysDoctor', sub: 'Diagnóstico de Hardware Android (#04)', url: '/projetos/dpsysdoctor' },
      { title: 'DP Files', sub: 'Gestão Segura de Arquivos (#05)', url: '/projetos/dp-files' },
      { title: 'DPRadar', sub: 'Scanner POS White-Label (#06)', url: '/projetos/dpradar' },
      { title: 'AuraCast TV', sub: 'Android TV & Amazon Fire TV (#07)', url: '/projetos/auracast-tv' },
      { title: 'DPMultiTela', sub: 'Produtividade Multi-Display (#08)', url: '/projetos/dpmultitela' },
      { title: 'DPSmartHome', sub: 'Automação Residencial & IoT (#09)', url: '/projetos/dpsmarthome' },
      { title: 'DP Creator Hub', sub: 'SaaS Criadores & IA Matchmaking (#10)', url: '/projetos/dp-creator' },
      { title: 'DPStudioIA', sub: 'Estúdio de Criação Generativa (#11)', url: '/projetos/dpstudioia' },
      { title: 'TokLiveAssistantApp', sub: 'Live Broadcast & TTS Bluetooth (#12)', url: '/projetos/toklive' },
      { title: 'EscalaFlow 5x2', sub: 'Gestão Comercial de Escalas EC 141/26 (#13)', url: '/projetos/escalaflow' },
      { title: 'GiroSync Global', sub: 'Inventário AR Offline-First & SOC 1 (#14)', url: '/projetos/girosync' },
      { title: 'RBCTC — Revista Científica', sub: 'Diamond Open Access CC-BY 4.0 (#15)', url: '/projetos/rbctc' },
      { title: 'DP VoIP & Cloud Comm', sub: 'Comunicação Zero-Trust DTLS-SRTP (#16)', url: '/projetos/dp-cloudcomm' },
      { title: 'Look BrewLab 4.0', sub: 'Engenharia Cervejeira, IoT & NNAPI (#17)', url: '/projetos/look-brewlab' },
      { title: 'DP Shift & Ops', sub: 'Força de Trabalho 5x2 & Direito ao Desligamento (#19)', url: '/projetos/dp-shift-ops' },
      { title: 'Core Studio Flow', sub: 'Esteira Audiovisual FFmpeg & SHA-256 (#20)', url: '/projetos/core-studio-flow' },
      { title: 'DP OmniDesk IA', sub: 'Atendimento Multi-Fila Isolado + Gemini (#22)', url: '/projetos/dp-omnidesk-ia' },
      { title: 'DP Fiscal & Margem Express', sub: 'NF-e/XML, Custeio Real & Margem SKU (#23)', url: '/projetos/fiscal-margem' },
      { title: 'Look Beer®', sub: 'Marca Autoral, Linha L.IVRE & Espaço L♾K (#24)', url: '/projetos/look-beer' },
      { title: 'Core Studios & Automação', sub: 'Estúdio Audiovisual & Suíte DP4 (#25)', url: '/projetos/core-studios' },
      { title: 'DPCorp KineticPulse', sub: 'Performance & Resposta Tátil Android (#26)', url: '/projetos/kinetic-pulse' },
      { title: 'PulseTap AOSP', sub: 'Utilitário Android Ultraleve AOSP (#27)', url: '/projetos/pulsetap' },
      { title: 'DPGames · LEVANTE-SE', sub: 'Jogo 3D Mobile Autoral (#28)', url: '/projetos/levante-se' },
      { title: 'DPCorp OmniLoja & Store Mobile', sub: 'Suíte Mobile de Varejo (#29)', url: '/projetos/omniloja' },
      { title: 'Preço Certo Pro', sub: 'Auditoria de Gôndola & Preços (#30)', url: '/projetos/preco-certo-pro' },
      { title: 'Nosso Portal Android', sub: 'App Oficial de Acesso ao Portal (#31)', url: '/projetos/nosso-portal-app' },
      { title: 'Console · EscalaFlow 5x2', sub: 'Abrir Módulo Operacional Local', url: '/modulos/escalaflow/' },
      { title: 'Console · GiroSync Global', sub: 'Abrir Módulo Operacional Local', url: '/modulos/girosync/' },
      { title: 'Console · Fiscal & Margem', sub: 'Abrir Módulo Operacional Local', url: '/modulos/fiscal-margem/' },
      { title: 'Console · OmniDesk AI', sub: 'Abrir Módulo Operacional Local', url: '/modulos/omnidesk/' },
      { title: 'Console · CloudComm ZTV', sub: 'Abrir Módulo Operacional Local', url: '/modulos/cloudcomm/' },
      { title: 'Console · Look BrewLab 4.0', sub: 'Abrir Módulo Operacional Local', url: '/modulos/brewlab/' },
      { title: 'Admin SOC · Sentinel', sub: 'Painel Central & Backup Geral (.json)', url: '/admin/' },
      { title: 'Super App DPCorp (/app/)', sub: 'Aplicativo Unificado Mobile & Desktop + Configurações', url: '/app/' }
    ];

    const cmdInput = document.getElementById('dpCmdInput');
    const cmdList = document.getElementById('dpCmdList');

    function render(q = '') {
      const term = q.trim().toLowerCase();
      const filtered = pages.filter(p => !term || p.title.toLowerCase().includes(term) || p.sub.toLowerCase().includes(term));
      cmdList.innerHTML = filtered.slice(0, 10).map(p => `
        <a class="dp-cmd-item" href="${p.url}">
          <span><strong>${p.title}</strong><small>${p.sub}</small></span>
          <span class="mono">→</span>
        </a>
      `).join('') || '<div class="dp-cmd-empty">Nenhum resultado encontrado.</div>';
    }

    function open() {
      modal.removeAttribute('hidden');
      cmdInput.value = '';
      render('');
      setTimeout(() => cmdInput.focus(), 20);
    }
    function close() {
      modal.setAttribute('hidden', '');
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        modal.hasAttribute('hidden') ? open() : close();
      } else if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        close();
      }
    });

    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    cmdInput.addEventListener('input', () => render(cmdInput.value));

    const trigger = document.getElementById('dpOpenCmdBtn');
    if (trigger) trigger.addEventListener('click', open);
  }

  /* 6. Mapa Interativo do Ecossistema */
  function initEcosystemMap() {
    const map = document.getElementById('dpEcoMap');
    if (!map) return;
    map.querySelectorAll('.eco-node[data-cat]').forEach(node => {
      node.addEventListener('click', () => {
        const cat = node.dataset.cat;
        const btn = document.querySelector(`#ecossistema .filter-btn[data-cat="${cat}"]`);
        if (btn) btn.click();
        const sec = document.getElementById('ecossistema');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* 7. PWA Offline-First (Service Worker + Botão Instalar) */
  function initPWA() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
      });
    }
    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (document.getElementById('dpPwaInstallBtn')) return;
      const btn = document.createElement('button');
      btn.id = 'dpPwaInstallBtn';
      btn.type = 'button';
      btn.textContent = '📲 Instalar App DPCorp';
      btn.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:80;padding:10px 16px;border-radius:999px;border:1px solid rgba(0,242,254,0.55);background:rgba(10,17,31,0.92);color:#00F2FE;font-family:Inter,sans-serif;font-size:0.8rem;font-weight:700;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,0.45);backdrop-filter:blur(8px);';
      btn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        try { await deferredPrompt.userChoice; } catch (_) {}
        deferredPrompt = null;
        btn.remove();
      });
      document.body.appendChild(btn);
    });
  }

  function boot() {
    animateKPIs(); initSpotlight(); initReveal(); initInlineSearch(); initCommandPalette(); initEcosystemMap(); initPWA();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
