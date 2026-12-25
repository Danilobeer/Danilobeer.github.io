window.DPCORP_TOTAL_ASSETS = 85;
/**
 * DPCorp Portal — Navegação Interativa Universal (Desktop Dropdowns + Mobile Drawer + Pulso Ciano)
 * Disparo imediato com verificação de document.readyState.
 */
(function () {
  const CSS = `
    html, body { max-width: 100%; overflow-x: hidden; }
    h1, h2, h3 { overflow-wrap: break-word; word-wrap: break-word; }

    @keyframes dpCyanPulse {
      0%, 100% { filter: drop-shadow(0 0 12px rgba(0,242,254,0.24)); }
      50% { filter: drop-shadow(0 0 24px rgba(0,242,254,0.56)); }
    }
    .brand-logo, header .brand img {
      transition: transform 0.28s ease, filter 0.28s ease;
      animation: dpCyanPulse 4.5s ease-in-out infinite;
    }
    .brand:hover .brand-logo, header .brand:hover img {
      transform: scale(1.07);
      filter: drop-shadow(0 0 26px rgba(0,242,254,0.78)) !important;
    }
    .hero-emblem-card img {
      transition: transform 0.35s ease, filter 0.35s ease;
      animation: dpCyanPulse 5s ease-in-out infinite;
    }
    .hero-emblem-card:hover img {
      transform: scale(1.04) translateY(-3px);
      filter: drop-shadow(0 0 38px rgba(0,242,254,0.6)) !important;
    }

    /* Dropdown menus interativos (Desktop > 768px) */
    .dp-dd { position: relative; display: inline-flex; align-items: center; }
    .dp-dd-trigger {
      display: inline-flex; align-items: center; gap: 5px; background: none; border: none;
      color: var(--text-secondary, #a3b1c6); font-family: inherit; font-size: 0.85rem; font-weight: 500;
      cursor: pointer; padding: 8px 4px; white-space: nowrap; transition: color 0.2s;
    }
    .dp-dd-trigger:hover, .dp-dd.open .dp-dd-trigger { color: #00f2fe; }
    .dp-dd-caret { font-size: 0.65rem; transition: transform 0.2s; opacity: 0.75; }
    .dp-dd:hover .dp-dd-caret, .dp-dd.open .dp-dd-caret { transform: rotate(180deg); color: #00f2fe; }

    .dp-dd-panel {
      position: absolute; top: calc(100% + 10px); left: 50%; transform: translateX(-50%) translateY(6px);
      opacity: 0; visibility: hidden; pointer-events: none;
      background: rgba(8, 13, 25, 0.98); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(0, 242, 254, 0.26); border-radius: 16px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
      padding: 18px 20px; z-index: 140;
      transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
    }
    .dp-dd:hover .dp-dd-panel, .dp-dd.open .dp-dd-panel {
      opacity: 1; visibility: visible; pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }
    .dp-dd-mega { width: 680px; max-height: calc(100vh - 110px); overflow-y: auto; display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
    .dp-dd-sm { min-width: 230px; display: grid; gap: 6px; }
    .dp-dd-group h5 {
      font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; text-transform: uppercase;
      letter-spacing: 0.08em; color: #00f2fe; margin-bottom: 8px; padding-bottom: 6px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .dp-dd-panel a {
      display: block; padding: 6px 10px; border-radius: 8px; text-decoration: none;
      font-size: 0.84rem; color: #c7d2e3; transition: background 0.16s, color 0.16s, padding-left 0.16s;
    }
    .dp-dd-panel a:hover { background: rgba(0,242,254,0.1); color: #00f2fe; padding-left: 14px; }

    /* Botão Hambúrguer & Gaveta Mobile Universal (#mobileDrawer) */
    .dp-burger {
      display: none; align-items: center; justify-content: center;
      width: 40px; height: 40px; border-radius: 10px;
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12);
      color: #f3f5f8; cursor: pointer; flex-shrink: 0; transition: border-color 0.2s, color 0.2s;
    }
    .dp-burger:hover { border-color: #00f2fe; color: #00f2fe; }

    #mobileDrawer {
      display: none; flex-direction: column; gap: 8px;
      padding: 16px 20px 24px; background: #050913;
      border-bottom: 1px solid rgba(0,242,254,0.22);
      max-height: calc(100vh - 74px); overflow-y: auto;
    }
    #mobileDrawer.open { display: flex !important; }
    #mobileDrawer .mob-top-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding-bottom: 12px; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    #mobileDrawer > a.mob-link {
      display: block; padding: 10px 12px; border-radius: 10px; text-decoration: none;
      font-weight: 600; font-size: 0.94rem; color: #e2e8f0;
    }
    #mobileDrawer > a.mob-link:hover { background: rgba(0,242,254,0.08); color: #00f2fe; }
    #mobileDrawer details.mob-acc {
      background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; overflow: hidden;
    }
    #mobileDrawer details.mob-acc summary {
      list-style: none; cursor: pointer; padding: 11px 14px; font-weight: 600; font-size: 0.92rem;
      color: #f3f5f8; display: flex; align-items: center; justify-content: space-between;
    }
    #mobileDrawer details.mob-acc summary::-webkit-details-marker { display: none; }
    #mobileDrawer details.mob-acc summary::after { content: "▾"; color: #00f2fe; font-size: 0.8rem; transition: transform 0.2s; }
    #mobileDrawer details.mob-acc[open] summary::after { transform: rotate(180deg); }
    #mobileDrawer .mob-sub { padding: 4px 14px 12px; display: grid; gap: 4px; }
    #mobileDrawer .mob-sub a {
      display: block; padding: 6px 8px; border-radius: 7px; text-decoration: none;
      font-size: 0.85rem; color: #9aa7bd;
    }
    #mobileDrawer .mob-sub a:hover { color: #00f2fe; background: rgba(0,242,254,0.08); }

    /* Tabelas responsivas (/status e /engenharia) */
    .table-wrap, .cmp-wrap {
      width: 100%; max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;
    }

    /* Responsividade Crítica Mobile (Viewport <= 768px) */
    @media (max-width: 768px) {
      .nav-links { display: none !important; }
      .nav-container > a.btn, .nav-right > .btn, .menu-toggle { display: none !important; }
      .dp-burger { display: inline-flex !important; }
      .nav-container { padding: 0 16px !important; height: 66px !important; gap: 10px !important; }
      .brand-logo { width: 36px !important; height: 36px !important; }
      .brand-name { font-size: 1.05rem !important; }
      .brand-sub { display: none !important; }

      .hero { grid-template-columns: 1fr !important; padding: 40px 16px 32px !important; gap: 26px !important; }
      .hero h1 { font-size: clamp(1.65rem, 7.2vw, 2.2rem) !important; line-height: 1.16 !important; }
      .proj-hero h1, .hero-about h1, .hero-eng h1, main h1 {
        font-size: clamp(1.55rem, 6.8vw, 2.15rem) !important; line-height: 1.18 !important;
      }
      .hero-lead { font-size: 0.95rem !important; }
      .hero-emblem-card { max-width: 240px !important; margin: 0 auto !important; }
      .hero-emblem-card img { max-width: 200px !important; }

      .kpi-strip { padding: 0 16px 36px !important; }
      .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
      .kpi { padding: 14px 12px !important; min-width: 0 !important; }
      .kpi-val { font-size: 1.2rem !important; }
      .kpi-label { font-size: 0.72rem !important; line-height: 1.35 !important; }

      main, .wrap { padding-left: 16px !important; padding-right: 16px !important; }
      .projects-grid, .eng-grid, .internal-grid, .feats-grid, .steps-grid, .rel-grid, .manual-grid {
        grid-template-columns: 1fr !important; gap: 16px !important;
      }
      .project-card, .card, .feat-card, .step-card { min-width: 0 !important; max-width: 100% !important; }

      /* Matriz /status sem corte lateral em telas estreitas */
      .table-wrap table th, .table-wrap table td { padding: 10px 12px !important; font-size: 0.8rem !important; }
    }
  `;

  function initNav() {
    if (document.getElementById("dpNavEnhancedStyle")) return;
    const st = document.createElement("style");
    st.id = "dpNavEnhancedStyle";
    st.textContent = CSS;
    document.head.appendChild(st);

    const header = document.querySelector("header");
    if (!header) return;

    let navCont = header.querySelector(".nav-container");
    if (!navCont) return;

    // 1. Desktop dropdown nav
    let nav = navCont.querySelector(".nav-links");
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "nav-links";
      nav.setAttribute("aria-label", "Navegação principal");
      navCont.insertBefore(nav, navCont.lastElementChild);
    }
    nav.innerHTML = `
      <a href="/" data-i18n="nav.home">Início</a>

      <div class="dp-dd">
        <button type="button" class="dp-dd-trigger" aria-expanded="false">
          <span data-i18n="nav.projects">Projetos</span> (<span class="dp-public-count">83</span>)<span class="dp-dd-caret">▾</span>
        </button>
        <div class="dp-dd-panel dp-dd-mega" role="menu">
          <div class="dp-dd-group">
            <h5>Segurança &amp; Core (6)</h5>
            <a href="/projetos/dpcorp-command-center">DPCorp Command Center</a>
            <a href="/projetos/aegis-core">Higiene Digital &amp; Silêncio Total</a>
            <a href="/projetos/dpnetcontrol">Rede em Foco</a>
            <a href="/projetos/dpsysdoctor">DPSysDoctor</a>
            <a href="/projetos/falapro">FalaPro (ZTV)</a>
            <a href="/projetos/nosso-portal-app">Nosso Portal Android</a>
          </div>
          <div class="dp-dd-group">
            <h5>Android &amp; Casa Conectada (11)</h5>
            <a href="/projetos/dp-files">Arquivo Fácil</a>
            <a href="/projetos/dpradar">PingRadar (Scanner POS)</a>
            <a href="/projetos/auracast-tv">CineCasa</a>
            <a href="/projetos/dpmultitela">MultiTela</a>
            <a href="/projetos/aconchego">Aconchego</a>
            <a href="/projetos/kinetic-pulse">KineticPulse</a>
            <a href="/projetos/touchlab">TouchLab</a>
            <a href="/projetos/corta-cena">CortaCena</a>
            <a href="/projetos/retoca">Retoca</a>
            <a href="/projetos/capa-pronta">CapaPronta</a>
            <a href="/projetos/dpify">Dpify</a>
          </div>
          <div class="dp-dd-group">
            <h5>IA &amp; Criadores (5)</h5>
            <a href="/projetos/dp-creator">DP Creator Hub</a>
            <a href="/projetos/rascunho">Rascunho</a>
            <a href="/projetos/noar">NoAr</a>
            <a href="/projetos/protocolo">Protocolo (Multi-Fila)</a>
            <a href="/projetos/rafael">Rafael</a>
          </div>
          <div class="dp-dd-group">
            <h5>Mídia, Ciência &amp; Marcas (6 + frentes)</h5>
            <a href="/projetos/rbctc">RBCTC — Revista Científica</a>
            <a href="/projetos/look-beer">Look Beer®</a>
            <a href="/projetos/olhar-atento">Projeto Olhar Atento — Apoio ao TEA</a>
            <a href="/projetos/look-brewlab">Look BrewLab 4.0 (IoT &amp; IA)</a>
            <a href="/projetos/core-studios">Core Studios &amp; Automação</a>
            <a href="/projetos/decupagem">Decupagem (FFmpeg)</a>
            <a href="/piracidade">PiraCidade — Notícias da RMP</a>
            <a href="/fire-tv">📺 Funciona na Fire TV</a>             <a href="/iphone/">📱 Jogos no iPhone</a>
            <a href="/projetos/levante-se">DPGames · LEVANTE-SE (3D)</a>
          </div>
          <div class="dp-dd-group" style="grid-column: 1 / -1; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 10px;">
            <h5 style="color:#2dd4bf;">Operações, Varejo &amp; Fiscal (9 + Consoles)</h5>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;">
              <a href="/projetos/girosync">📘 <strong>GiroSync Global</strong> — Inventário AR &amp; SOC 1</a>
              <a href="/modulos/girosync/">▶ <strong>Console GiroSync</strong></a>
              <a href="/projetos/escalaflow">📘 <strong>EscalaFlow 5x2</strong> — Escalas EC 141/2026</a>
              <a href="/modulos/escalaflow/">▶ <strong>Console EscalaFlow 5x2</strong></a>
              <a href="/projetos/fiscal-margem">📘 <strong>Margem Livre</strong> — NF-e &amp; Custeio</a>
              <a href="/modulos/fiscal-margem/">▶ <strong>Console Margem Livre</strong></a>
              <a href="/projetos/dp-shift-ops">📘 <strong>TurnoCerto</strong> — Motor CLT &amp; Pausas</a>
              <a href="/modulos/omnidesk/">▶ <strong>Console Protocolo</strong></a>
              <a href="/projetos/omniloja">📘 <strong>DPCorp OmniLoja &amp; Store Mobile</strong></a>
              <a href="/projetos/preco-certo-pro">📘 <strong>Preço Certo Pro</strong> — Consultor de Preços</a>
              <a href="/projetos/pode-gastar">📘 <strong>Pode Gastar</strong> — Controle Financeiro Pessoal</a>
              <a href="/projetos/caixa-pronta">📘 <strong>CaixaPronta</strong> — Gestão &amp; PDV</a>
              <a href="/projetos/comeca-certo">📘 <strong>Começa Certo</strong> — Agendamento &amp; Gestão</a>
              <a href="/projetos/ponto-de-partida">📘 <strong>Ponto de Partida</strong> — Viagem &amp; Roteiro</a>
            </div>
          </div>
        <div class="dp-dd-group" style="grid-column: 1 / -1; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 10px;">
            <h5 style="color:#fbbf24;">Jogos &amp; Lógica (41) — APK liberado para baixar</h5>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px 12px;">
              <a href="/projetos/mesa-de-jogos">Mesa de Jogos</a>
              <a href="/projetos/sabe-mais">Sabe Mais</a>
              <a href="/projetos/sucuri">Sucuri</a>
              <a href="/projetos/rebate">Rebate!</a>
              <a href="/projetos/desarma">Desarma!</a>
              <a href="/projetos/linha-certa">Linha Certa</a>
              <a href="/projetos/dobra">Dobra!</a>
              <a href="/projetos/grade-nove">Grade Nove</a>
              <a href="/projetos/lembra">Lembra!</a>
              <a href="/projetos/desliza">Desliza</a>
              <a href="/projetos/girassol-calmo">Girassol Calmo</a>
              <a href="/projetos/soma">Soma!</a>
              <a href="/projetos/trilha-verde">Trilha Verde</a>
              <a href="/projetos/empilha">Empilha!</a>
              <a href="/projetos/quebra-muro">Quebra-Muro</a>
              <a href="/projetos/pingue-pongue">Pingue-Pongue</a>
              <a href="/projetos/campo-limpo">Campo Limpo</a>
              <a href="/projetos/nove-certo">Nove Certo</a>
              <a href="/projetos/pares-do-quintal">Pares do Quintal</a>
              <a href="/projetos/palavra-do-dia">Palavra do Dia</a>
              <a href="/projetos/quatro-em-linha">Quatro em Linha</a>
              <a href="/projetos/rei-da-praca">Rei da Praça</a>
              <a href="/projetos/damas-da-feira">Damas da Feira</a>
              <a href="/projetos/vira-vira">Vira-Vira</a>
              <a href="/projetos/paciencia-boa">Paciência Boa</a>
              <a href="/projetos/liga-pecas">Liga Peças</a>
              <a href="/projetos/pinta-grade">Pinta Grade</a>
              <a href="/projetos/empurra-caixa">Empurra Caixa</a>
              <a href="/projetos/bolhas-do-ceu">Bolhas do Céu</a>
              <a href="/projetos/trinca-doce">Trinca Doce</a>
              <a href="/projetos/caminho-curto">Caminho Curto</a>
              <a href="/projetos/corre-dino">Corre, Dino!</a>
              <a href="/projetos/voo-curto">Voo Curto</a>
              <a href="/projetos/cinco-em-linha">Cinco em Linha</a>
              <a href="/projetos/bate-toupeira">Bate Toupeira</a>
              <a href="/projetos/saida-certa">Saída Certa</a>
              <a href="/projetos/libera-o-rei">Libera o Rei</a>
              <a href="/projetos/cesta-certa">Cesta Certa</a>
              <a href="/projetos/banana-voadora">Banana Voadora</a>
              <a href="/projetos/peixe-faminto">Peixe Faminto</a>
              <a href="/projetos/defende-a-horta">Defende a Horta</a>
            </div>
          </div>
        </div>
      </div>

      <a href="/portfolio">Portfólio</a>
      <a href="/editora">Editora</a>
      <a href="/novelinhas">Novelinhas</a>

      <a href="/solucoes" data-i18n="nav.solutions">Soluções</a>

      <a href="/novidades">Novidades</a>
      <a href="/atualizacoes">Atualizações</a>

      <div class="dp-dd">
        <button type="button" class="dp-dd-trigger" aria-expanded="false">
          <span data-i18n="nav.engineering">Engenharia</span><span class="dp-dd-caret">▾</span>
        </button>
        <div class="dp-dd-panel dp-dd-sm" role="menu">
          <a href="/engenharia">Padrão de Engenharia</a>
          <a href="/status">Status &amp; Transparência (<span class="dp-asset-count">85</span>)</a>
          <a href="/.well-known/security.txt">Security Policy (RFC 9116)</a>
        </div>
      </div>

      <div class="dp-dd">
        <button type="button" class="dp-dd-trigger" aria-expanded="false">
          <span data-i18n="nav.about">Institucional</span><span class="dp-dd-caret">▾</span>
        </button>
        <div class="dp-dd-panel dp-dd-sm" role="menu">
          <a href="/sobre">Sobre a DPCorp</a>
          <a href="/novidades">Novidades</a>
          <a href="/atualizacoes">Atualizações</a>
          <a href="/contato">Contato Institucional</a>
          <a href="/conta">Minha conta</a>
          <a href="/privacidade">Política de Privacidade</a>
          <a href="/termos">Termos de Uso</a>
        </div>
      </div>

      <a href="/contato" data-i18n="nav.contact">Contato</a>
    `;

    // 2. Garantir contêiner direito (.nav-right) + botão Hambúrguer limpo em TODAS as páginas
    let navRight = navCont.querySelector(".nav-right");
    if (!navRight) {
      navRight = document.createElement("div");
      navRight.className = "nav-right";
      navRight.style.cssText = "display:flex;align-items:center;gap:10px;flex-shrink:0;";
      const existingBtn = Array.from(navCont.children).find((el) => el.tagName === "A" && el.classList.contains("btn"));
      if (existingBtn) navRight.appendChild(existingBtn);
      navCont.appendChild(navRight);
    }

    let burger = navCont.querySelector(".dp-burger");
    if (!burger) {
      burger = document.createElement("button");
      burger.type = "button";
      burger.className = "dp-burger";
      burger.setAttribute("aria-label", "Abrir menu de navegação");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-controls", "mobileDrawer");
      burger.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
      navRight.appendChild(burger);
    }

    // 3. Construir/padronizar #mobileDrawer com submenus expansíveis por categoria + idiomas + Hub Interno
    let drawer = document.getElementById("mobileDrawer");
    if (!drawer) {
      drawer = document.createElement("nav");
      drawer.id = "mobileDrawer";
      drawer.setAttribute("aria-label", "Menu móvel");
      header.appendChild(drawer);
    }
    drawer.className = "mobile-drawer";
    drawer.innerHTML = `
      <div class="mob-top-row">
        <span class="mono" style="font-size:0.72rem;color:#76859b;text-transform:uppercase;letter-spacing:0.08em;">Navegação · <span class="dp-asset-count">85</span> Ativos</span>
        <a href="/#portal-restrito" class="btn btn-outline" style="padding:6px 12px;font-size:0.78rem;" data-i18n="nav.internal">Acesso Interno</a>
      </div>
      <a href="/" class="mob-link" data-i18n="nav.home">Início</a>

      <details class="mob-acc">
        <summary>Segurança &amp; Core (6)</summary>
        <div class="mob-sub">
          <a href="/projetos/dpcorp-command-center">DPCorp Command Center</a>
          <a href="/projetos/aegis-core">Higiene Digital &amp; Silêncio Total</a>
          <a href="/projetos/dpnetcontrol">Rede em Foco</a>
          <a href="/projetos/dpsysdoctor">DPSysDoctor</a>
          <a href="/projetos/falapro">FalaPro (ZTV)</a>
          <a href="/projetos/nosso-portal-app">Nosso Portal Android</a>
        </div>
      </details>

      <details class="mob-acc">
        <summary>Android &amp; Casa Conectada (11)</summary>
        <div class="mob-sub">
          <a href="/projetos/dp-files">Arquivo Fácil</a>
          <a href="/projetos/dpradar">PingRadar (Scanner POS)</a>
          <a href="/projetos/auracast-tv">CineCasa</a>
          <a href="/projetos/dpmultitela">MultiTela</a>
          <a href="/projetos/aconchego">Aconchego</a>
          <a href="/projetos/kinetic-pulse">KineticPulse</a>
          <a href="/projetos/touchlab">TouchLab</a>
          <a href="/projetos/corta-cena">CortaCena</a>
          <a href="/projetos/retoca">Retoca</a>
          <a href="/projetos/capa-pronta">CapaPronta</a>
          <a href="/projetos/dpify">Dpify</a>
        </div>
      </details>

      <details class="mob-acc">
        <summary>IA &amp; Criadores (5)</summary>
        <div class="mob-sub">
          <a href="/projetos/dp-creator">DP Creator Hub</a>
          <a href="/projetos/rascunho">Rascunho</a>
          <a href="/projetos/noar">NoAr</a>
          <a href="/projetos/protocolo">Protocolo</a>
          <a href="/projetos/rafael">Rafael</a>
          <a href="/modulos/omnidesk/">▶ Console OmniDesk IA</a>
        </div>
      </details>

      <details class="mob-acc">
        <summary>Mídia, Ciência &amp; Marcas (6 + frentes)</summary>
        <div class="mob-sub">
          <a href="/projetos/rbctc">RBCTC — Revista Científica</a>
          <a href="/projetos/look-beer">Look Beer®</a>
            <a href="/projetos/olhar-atento">Projeto Olhar Atento — Apoio ao TEA</a>
          <a href="/projetos/look-brewlab">Look BrewLab 4.0</a>
          <a href="/projetos/core-studios">Core Studios &amp; Automação</a>
          <a href="/projetos/decupagem">Decupagem</a>
          <a href="/piracidade">PiraCidade — Notícias da RMP</a>
          <a href="/projetos/levante-se">DPGames · LEVANTE-SE (3D)</a>
        </div>
      </details>

      <details class="mob-acc">
        <summary style="color:#5eead4;">Operações, Varejo &amp; Fiscal (9 + Consoles)</summary>
        <div class="mob-sub">
          <a href="/projetos/girosync">📘 GiroSync Global (Manual &amp; Produtos)</a>
          <a href="/modulos/girosync/">▶ Console GiroSync</a>
          <a href="/projetos/escalaflow">📘 EscalaFlow 5x2 (Página &amp; Manual)</a>
          <a href="/modulos/escalaflow/">▶ Console EscalaFlow</a>
          <a href="/projetos/fiscal-margem">📘 Margem Livre</a>
          <a href="/modulos/fiscal-margem/">▶ Console Margem Livre</a>
          <a href="/projetos/dp-shift-ops">📘 TurnoCerto (Motor CLT)</a>
          <a href="/projetos/omniloja">📘 DPCorp OmniLoja &amp; Store Mobile</a>
          <a href="/projetos/preco-certo-pro">📘 Preço Certo Pro</a>
          <a href="/projetos/pode-gastar">📘 Pode Gastar</a>
          <a href="/projetos/caixa-pronta">📘 CaixaPronta</a>
          <a href="/projetos/comeca-certo">📘 Começa Certo</a>
          <a href="/projetos/ponto-de-partida">📘 Ponto de Partida</a>
        </div>
      </details>

      <details class="mob-acc">
        <summary style="color:#fbbf24;">Jogos &amp; Lógica (41) — APK liberado</summary>
        <div class="mob-sub">
          <a href="/projetos/mesa-de-jogos">Mesa de Jogos</a>
          <a href="/projetos/sabe-mais">Sabe Mais</a>
          <a href="/projetos/sucuri">Sucuri</a>
          <a href="/projetos/rebate">Rebate!</a>
          <a href="/projetos/desarma">Desarma!</a>
          <a href="/projetos/linha-certa">Linha Certa</a>
          <a href="/projetos/dobra">Dobra!</a>
          <a href="/projetos/grade-nove">Grade Nove</a>
          <a href="/projetos/lembra">Lembra!</a>
          <a href="/projetos/desliza">Desliza</a>
          <a href="/projetos/girassol-calmo">Girassol Calmo</a>
          <a href="/projetos/soma">Soma!</a>
          <a href="/projetos/trilha-verde">Trilha Verde</a>
          <a href="/projetos/empilha">Empilha!</a>
          <a href="/projetos/quebra-muro">Quebra-Muro</a>
          <a href="/projetos/pingue-pongue">Pingue-Pongue</a>
          <a href="/projetos/campo-limpo">Campo Limpo</a>
          <a href="/projetos/nove-certo">Nove Certo</a>
          <a href="/projetos/pares-do-quintal">Pares do Quintal</a>
          <a href="/projetos/palavra-do-dia">Palavra do Dia</a>
          <a href="/projetos/quatro-em-linha">Quatro em Linha</a>
              <a href="/projetos/rei-da-praca">Rei da Praça</a>
              <a href="/projetos/damas-da-feira">Damas da Feira</a>
              <a href="/projetos/vira-vira">Vira-Vira</a>
              <a href="/projetos/paciencia-boa">Paciência Boa</a>
              <a href="/projetos/liga-pecas">Liga Peças</a>
              <a href="/projetos/pinta-grade">Pinta Grade</a>
              <a href="/projetos/empurra-caixa">Empurra Caixa</a>
              <a href="/projetos/bolhas-do-ceu">Bolhas do Céu</a>
              <a href="/projetos/trinca-doce">Trinca Doce</a>
              <a href="/projetos/caminho-curto">Caminho Curto</a>
              <a href="/projetos/corre-dino">Corre, Dino!</a>
              <a href="/projetos/voo-curto">Voo Curto</a>
              <a href="/projetos/cinco-em-linha">Cinco em Linha</a>
              <a href="/projetos/bate-toupeira">Bate Toupeira</a>
              <a href="/projetos/saida-certa">Saída Certa</a>
              <a href="/projetos/libera-o-rei">Libera o Rei</a>
              <a href="/projetos/cesta-certa">Cesta Certa</a>
              <a href="/projetos/banana-voadora">Banana Voadora</a>
              <a href="/projetos/peixe-faminto">Peixe Faminto</a>
              <a href="/projetos/defende-a-horta">Defende a Horta</a>
        </div>
      </details>

      <a href="/portfolio" class="mob-link">Portfólio do grupo</a>
      <a href="/editora" class="mob-link">DPCorp Livros — Editora</a>
      <a href="/novelinhas" class="mob-link">Novelinhas Verticais</a>
      <a href="/conta" class="mob-link">Minha conta</a>
      <a href="/solucoes" class="mob-link" data-i18n="nav.solutions">Soluções &amp; Simuladores</a>
      <a href="/sobre" class="mob-link" data-i18n="nav.about">Sobre</a>
      <a href="/novidades" class="mob-link">Novidades</a>
      <a href="/atualizacoes" class="mob-link">Atualizações</a>
      <a href="/engenharia" class="mob-link" data-i18n="nav.engineering">Engenharia</a>
      <a href="/status" class="mob-link" data-i18n="nav.status">Status</a>
      <a href="/contato" class="mob-link" data-i18n="nav.contact">Contato</a>
      <a href="/privacidade" class="mob-link" data-i18n="nav.privacy">Privacidade</a>
      <a href="/termos" class="mob-link" data-i18n="nav.terms">Termos</a>
    `;

    if (!burger.dataset.bound) {
      burger.dataset.bound = "1";
      burger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = drawer.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });

    // Toggle dos dropdowns desktop por clique/toque
    nav.querySelectorAll(".dp-dd-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dd = btn.parentElement;
        const wasOpen = dd.classList.contains("open");
        nav.querySelectorAll(".dp-dd.open").forEach((x) => x.classList.remove("open"));
        if (!wasOpen) {
          dd.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        } else {
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) {
        drawer.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
      nav.querySelectorAll(".dp-dd.open").forEach((x) => {
        x.classList.remove("open");
        const b = x.querySelector(".dp-dd-trigger");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    });

    if (window.dpApplyLang && window.__dpLang) {
      window.dpApplyLang(window.__dpLang);
    }
  }

  if (document.readyState !== "loading") {
    initNav();
  } else {
    document.addEventListener("DOMContentLoaded", initNav);
  }

  // Carregamento dinâmico oficial V6.4 — atualiza .dp-asset-count (85) e .dp-public-count (83)
  (async function syncDynamicAssetCount() {
    try {
      const res = await fetch('/data/assets-public.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const total = data.total_assets || (Array.isArray(data.assets) ? data.assets.length : 22);
      const pub = data.public_assets || 83;
      window.__DPCORP_TOTAL_ASSETS__ = total;
      window.DPCORP_TOTAL_ASSETS = total;
      window.__DPCORP_PUBLIC_ASSETS__ = pub;
      document.querySelectorAll('.dp-asset-count').forEach(el => { el.textContent = String(total); });
      document.querySelectorAll('.dp-public-count').forEach(el => { el.textContent = String(pub); });
      document.querySelectorAll('#asset-counter, #dpcorp-total-assets').forEach(el => { el.textContent = total + ' Ativos'; });
    } catch (e) {
      document.querySelectorAll('.dp-asset-count').forEach(el => { if (el.textContent === '--') el.textContent = '85'; });
      document.querySelectorAll('.dp-public-count').forEach(el => { if (el.textContent === '--') el.textContent = '83'; });
    }
  })();

})();
