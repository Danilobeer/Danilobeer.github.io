/**
 * DPCorp Portal — Motor Multi-Idioma (PT | EN | ES | JA | ZH)
 * Persiste preferência em localStorage ("dpcorp_lang") sem recarregar a página.
 */
(function () {
  const STORAGE_KEY = "dpcorp_lang";
  const LANG_META = {
    pt: { htmlLang: "pt-BR", label: "PT" },
    en: { htmlLang: "en", label: "EN" },
    es: { htmlLang: "es", label: "ES" },
    ja: { htmlLang: "ja", label: "JA" },
    zh: { htmlLang: "zh-CN", label: "ZH" }
  };

  const DICT = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.engineering": "Engineering",
      "nav.status": "Status",
      "nav.solutions": "Solutions",
      "nav.contact": "Contact",
      "nav.privacy": "Privacy",
      "nav.terms": "Terms",
      "nav.internal": "Internal Access",
      "brand.sub": "Grupo DP · Holding & Tech",

      "hero.pill": "Active Ecosystem · Zero-Trust · Privacy-First",
      "hero.h1a": "Software Engineering,",
      "hero.h1b": "Mobile Security, AI & Media",
      "hero.lead": "DPCorp (Grupo DP) designs and operates a proprietary portfolio of Android applications, privacy suites, AI platforms, open science and independent studios under closed-source architecture and unified governance.",
      "hero.cta1": "Explore All 23 Projects",
      "hero.cta2": "About DPCorp",
      "hero.cta3": "Internal Hub",
      "hero.emblem": "OFFICIAL IDENTITY · GRUPO DP",

      "kpi.1": "Proprietary projects in production",
      "kpi.2": "Official APIs & zero invasive tracking",
      "kpi.3": "Governance, vault & Auth-Gate",
      "kpi.4": "Security, Android, Operations, AI & Media",

      "home.about.tag": "// Institutional",
      "home.about.title": "About DPCorp — Grupo DP",
      "home.about.desc": "Independent technology, innovation and media holding dedicated to building useful, resilient software free from invasive telemetry.",
      "home.about.cta": "Read full story & structure →",
      "home.eco.tag": "// Official Portfolio · Active Ecosystem",
      "home.eco.title": "Grupo DP Ecosystem",
      "home.eco.desc": "Explore every solution in our portfolio. Search, filter by area, or open any project's dedicated showcase page.",
      "home.search.ph": "Search by name, area or technology (e.g. GiroSync, EscalaFlow, Android, DNS, AI, RBCTC)...",
      "filter.all": "All (23)",
      "filter.ops": "Operations & Fiscal (4)",
      "filter.sec": "Security & Network (5)",
      "filter.and": "Android & Smart Home (5)",
      "filter.ia": "AI & Creators (4)",
      "filter.mid": "Media, Science & Brands (5)",
      "card.open": "Open page →",
      "home.eng.tag": "// Technical Guidelines",
      "home.eng.title": "DPCorp Engineering Standard",
      "home.eng.desc": "The technical pillars sustaining stability, security and continuous evolution across the entire ecosystem.",
      "home.eng.cta": "View technical architecture & Auth-Gate →",
      "home.portal.tag": "// Restricted Access · Zero-Trust",
      "home.portal.title": "Internal Hub — Restricted Portal",
      "home.portal.desc": "Exclusive access for authorized DPCorp operators. Verification runs server-side — no internal links or credentials exist in public HTML.",
      "home.portal.h3": "Authentication Required",
      "home.portal.p": "This area holds operational consoles, repositories and internal shortcuts. Sign in with an authorized Google account to unlock.",
      "home.portal.btn": "Sign in with Google",

      "proj.back": "← All Projects",
      "proj.eng": "Engineering Standard",
      "proj.sec.ctx.tag": "// Context & Purpose",
      "proj.sec.ctx.h2": "What it is & why it was built",
      "proj.sec.how.tag": "// Operational Flow",
      "proj.sec.how.h2": "How it works in practice",
      "proj.sec.gal.tag": "// Real Showcase",
      "proj.sec.gal.h2": "Gallery & Real Showcase",
      "proj.sec.man.tag": "// Documentation",
      "proj.sec.man.h2": "User Manual & Operational Guide",
      "proj.man.req": "System Requirements",
      "proj.man.setup": "Initial Setup & Activation",
      "proj.man.ops": "Main Operational Flows",
      "proj.man.priv": "Permissions & Privacy Guarantees",
      "proj.dist.title": "Distribution & Controlled Access",
      "proj.dist.badge": "Coming soon / Controlled access",
      "proj.dist.desc": "This asset operates under closed-source proprietary governance. Public direct APK/installer downloads are intentionally disabled here — official distribution is released exclusively through controlled channels.",
      "proj.sec.mod.tag": "// Features & Scope",
      "proj.sec.mod.h2": "Modules, highlights & ethical boundaries",
      "proj.scope.for": "Who it is for",
      "proj.scope.not": "What it does NOT do",
      "proj.sec.spec.tag": "// Brand & Specifications",
      "proj.sec.spec.h2": "Visual identity, technical specs & privacy",
      "proj.sec.rel.tag": "// Cross Navigation",
      "proj.sec.rel.h2": "More projects in this front",
      "proj.prev": "← Previous Project",
      "proj.next": "Next Project →",

      "about.h1": "Proprietary technology with absolute privacy and clear purpose.",
      "eng.h1": "DPCorp Engineering Standard",
      "status.h1": "DPCorp Ecosystem Status",
      "contact.h1": "Contact DPCorp",
      "contact.submit": "Send secure message",
      "privacy.h1": "Privacy Policy",
      "terms.h1": "Terms of Use",
      "footer.rights": "All rights reserved."
    },
    es: {
      "nav.home": "Inicio",
      "nav.about": "Acerca",
      "nav.projects": "Proyectos",
      "nav.engineering": "Ingeniería",
      "nav.status": "Estado",
      "nav.solutions": "Soluciones",
      "nav.contact": "Contacto",
      "nav.privacy": "Privacidad",
      "nav.terms": "Términos",
      "nav.internal": "Acceso Interno",
      "brand.sub": "Grupo DP · Holding & Tech",

      "hero.pill": "Ecosistema Activo · Zero-Trust · Privacy-First",
      "hero.h1a": "Ingeniería de Software,",
      "hero.h1b": "Seguridad Móvil, IA y Medios",
      "hero.lead": "DPCorp (Grupo DP) desarrolla y opera un portafolio propio de aplicaciones Android, suites de privacidad, plataformas de IA, ciencia abierta y estudios independientes bajo arquitectura cerrada y gobernanza unificada.",
      "hero.cta1": "Explorar los 23 Proyectos",
      "hero.cta2": "Conoce DPCorp",
      "hero.cta3": "Hub Interno",
      "hero.emblem": "IDENTIDAD OFICIAL · GRUPO DP",

      "kpi.1": "Proyectos propios en producción",
      "kpi.2": "APIs oficiales y cero telemetría invasiva",
      "kpi.3": "Gobernanza, bóveda y Auth-Gate",
      "kpi.4": "Seguridad, Android, Operaciones, IA y Medios",

      "home.about.tag": "// Institucional",
      "home.about.title": "Sobre DPCorp — Grupo DP",
      "home.about.desc": "Holding independiente de tecnología, innovación y medios dedicada a crear software útil, resiliente y libre de telemetría invasiva.",
      "home.about.cta": "Leer historia y estructura completa →",
      "home.eco.tag": "// Portafolio Oficial · Ecosistema Activo",
      "home.eco.title": "Ecosistema Grupo DP",
      "home.eco.desc": "Conoce cada solución de nuestro portafolio. Busca, filtra por área o abre la página dedicada de cada proyecto.",
      "home.search.ph": "Buscar por nombre, área o tecnología (ej.: GiroSync, EscalaFlow, Android, DNS, IA, RBCTC)...",
      "filter.all": "Todos (23)",
      "filter.ops": "Operaciones y Fiscal (4)",
      "filter.sec": "Seguridad y Red (5)",
      "filter.and": "Android y Hogar (5)",
      "filter.ia": "IA y Creadores (4)",
      "filter.mid": "Medios, Ciencia y Marcas (5)",
      "card.open": "Abrir página →",
      "home.eng.tag": "// Directrices Técnicas",
      "home.eng.title": "Estándar de Ingeniería DPCorp",
      "home.eng.desc": "Los pilares técnicos que sostienen la estabilidad, seguridad y evolución continua de todo el ecosistema.",
      "home.eng.cta": "Ver arquitectura técnica y Auth-Gate →",
      "home.portal.tag": "// Acceso Restringido · Zero-Trust",
      "home.portal.title": "Nuestro Portal — Hub Interno",
      "home.portal.desc": "Acceso exclusivo para operadores autorizados de DPCorp. La validación ocurre en el servidor — sin enlaces internos en el HTML público.",
      "home.portal.h3": "Autenticación Obligatoria",
      "home.portal.p": "Esta área concentra consolas operativas y accesos internos. Inicia sesión con una cuenta Google autorizada para desbloquear el panel.",
      "home.portal.btn": "Entrar con Google",

      "proj.back": "← Todos los Proyectos",
      "proj.eng": "Estándar de Ingeniería",
      "proj.sec.ctx.tag": "// Contexto y Propósito",
      "proj.sec.ctx.h2": "Qué es y por qué fue creado",
      "proj.sec.how.tag": "// Flujo Operativo",
      "proj.sec.how.h2": "Cómo funciona en la práctica",
      "proj.sec.gal.tag": "// Vitrina Real",
      "proj.sec.gal.h2": "Galería y Vitrina Real",
      "proj.sec.man.tag": "// Documentación",
      "proj.sec.man.h2": "Manual de Uso y Guía Operativa",
      "proj.man.req": "Requisitos del Sistema",
      "proj.man.setup": "Activación y Configuración Inicial",
      "proj.man.ops": "Flujos Principales de Operación",
      "proj.man.priv": "Permisos y Garantías de Privacidad",
      "proj.dist.title": "Distribución y Acceso Controlado",
      "proj.dist.badge": "Disponible próximamente / Acceso controlado",
      "proj.dist.desc": "Este activo opera bajo régimen propietario cerrado. No hay enlaces públicos de descarga directa de APK; la distribución oficial se realiza exclusivamente por canales controlados.",
      "proj.sec.mod.tag": "// Funcionalidades y Alcance",
      "proj.sec.mod.h2": "Módulos, diferenciales y límites éticos",
      "proj.scope.for": "Para quién es",
      "proj.scope.not": "Qué NO hace",
      "proj.sec.spec.tag": "// Marca y Especificaciones",
      "proj.sec.spec.h2": "Identidad visual, ficha técnica y privacidad",
      "proj.sec.rel.tag": "// Navegación Cruzada",
      "proj.sec.rel.h2": "Otros proyectos de esta área",
      "proj.prev": "← Proyecto Anterior",
      "proj.next": "Próximo Proyecto →",

      "about.h1": "Tecnología propietaria con privacidad absoluta y propósito claro.",
      "eng.h1": "Estándar de Ingeniería DPCorp",
      "status.h1": "Estado del Ecosistema DPCorp",
      "contact.h1": "Contacto Institucional",
      "contact.submit": "Enviar mensaje seguro",
      "privacy.h1": "Política de Privacidad",
      "terms.h1": "Términos de Uso",
      "footer.rights": "Todos los derechos reservados."
    },
    ja: {
      "nav.home": "ホーム",
      "nav.about": "企業情報",
      "nav.projects": "プロジェクト",
      "nav.engineering": "技術基準",
      "nav.status": "稼働状況",
      "nav.solutions": "ソリューション",
      "nav.contact": "お問い合わせ",
      "nav.privacy": "プライバシー",
      "nav.terms": "利用規約",
      "nav.internal": "内部アクセス",
      "brand.sub": "Grupo DP · ホールディング＆テック",

      "hero.pill": "稼働中エコシステム · Zero-Trust · Privacy-First",
      "hero.h1a": "ソフトウェア工学、",
      "hero.h1b": "モバイルセキュリティ・AI・メディア",
      "hero.lead": "DPCorp（Grupo DP）は、Androidアプリ、プライバシー保護スイート、業務システム、AIプラットフォーム、オープンサイエンス、独立スタジオを含む25以上の独自資産をクローズドソースと統一ガバナンスのもとで開発・運用しています。",
      "hero.cta1": "全23プロジェクトを見る",
      "hero.cta2": "DPCorpについて",
      "hero.cta3": "内部ハブ",
      "hero.emblem": "公式アイデンティティ · GRUPO DP",

      "kpi.1": "本番稼働中の独自プロジェクト",
      "kpi.2": "公式APIのみ・侵入的追跡ゼロ",
      "kpi.3": "ガバナンス・Vault・Auth-Gate",
      "kpi.4": "セキュリティ・Android・業務・AI・メディア",

      "home.about.tag": "// 企業概要",
      "home.about.title": "DPCorp — Grupo DP について",
      "home.about.desc": "侵入的テレメトリのない実用的で堅牢なソフトウェアを構築する独立系テクノロジー＆メディア・ホールディングス。",
      "home.about.cta": "詳細ストーリーと体制を見る →",
      "home.eco.tag": "// 公式ポートフォリオ",
      "home.eco.title": "Grupo DP エコシステム",
      "home.eco.desc": "ポートフォリオの各ソリューションを探索できます。検索・カテゴリ絞り込み、または各プロジェクト専用ページをご覧ください。",
      "home.search.ph": "プロジェクト名・分野・技術で検索（例：GiroSync, EscalaFlow, Android, DNS, AI）...",
      "filter.all": "すべて (23)",
      "filter.ops": "業務＆財務・在庫 (4)",
      "filter.sec": "セキュリティ＆ネットワーク (5)",
      "filter.and": "Android＆スマートホーム (5)",
      "filter.ia": "AI＆クリエイター (4)",
      "filter.mid": "メディア・科学・ブランド (5)",
      "card.open": "詳細ページへ →",
      "home.eng.tag": "// 技術ガイドライン",
      "home.eng.title": "DPCorp エンジニアリング基準",
      "home.eng.desc": "エコシステム全体の安定性・セキュリティ・継続的進化を支える技術的基盤。",
      "home.eng.cta": "技術アーキテクチャとAuth-Gateを見る →",
      "home.portal.tag": "// 限定アクセス · Zero-Trust",
      "home.portal.title": "内部ハブ — 限定ポータル",
      "home.portal.desc": "認可されたDPCorpオペレーター専用。認可判定はサーバー側で実行され、公開HTMLには内部リンクや認証情報を一切含みません。",
      "home.portal.h3": "認証が必要です",
      "home.portal.p": "認可されたGoogleアカウントでログインすると内部コンソールが表示されます。",
      "home.portal.btn": "Googleでログイン",

      "proj.back": "← 全プロジェクトへ",
      "proj.eng": "技術基準",
      "proj.sec.ctx.tag": "// 背景と目的",
      "proj.sec.ctx.h2": "概要と開発の背景",
      "proj.sec.how.tag": "// 運用フロー",
      "proj.sec.how.h2": "実際の動作ステップ",
      "proj.sec.gal.tag": "// 実機ショーケース",
      "proj.sec.gal.h2": "ギャラリー＆実機ショーケース",
      "proj.sec.man.tag": "// ドキュメント",
      "proj.sec.man.h2": "利用マニュアル＆運用ガイド",
      "proj.man.req": "動作環境・要件",
      "proj.man.setup": "初期設定と有効化",
      "proj.man.ops": "主な操作フロー",
      "proj.man.priv": "権限とプライバシー保証",
      "proj.dist.title": "配布・アクセス管理",
      "proj.dist.badge": "近日公開 / 管理アクセス限定",
      "proj.dist.desc": "本資産はクローズドソース管理下にあり、APK等の直接ダウンロードリンクは公開していません。公式配布は管理されたチャネルのみで行われます。",
      "proj.sec.mod.tag": "// 機能とスコープ",
      "proj.sec.mod.h2": "主要モジュールと倫理的境界",
      "proj.scope.for": "対象ユーザー",
      "proj.scope.not": "行わないこと",
      "proj.sec.spec.tag": "// ブランド＆仕様",
      "proj.sec.spec.h2": "ビジュアル・技術仕様・プライバシー",
      "proj.sec.rel.tag": "// 関連ナビゲーション",
      "proj.sec.rel.h2": "同分野の他のプロジェクト",
      "proj.prev": "← 前のプロジェクト",
      "proj.next": "次のプロジェクト →",

      "about.h1": "絶対的なプライバシーと明確な目的を備えた独自技術。",
      "eng.h1": "DPCorp エンジニアリング基準",
      "status.h1": "DPCorp エコシステム稼働状況",
      "contact.h1": "DPCorp お問い合わせ",
      "contact.submit": "安全に送信する",
      "privacy.h1": "プライバシーポリシー",
      "terms.h1": "利用規約",
      "footer.rights": "All rights reserved."
    },
    zh: {
      "nav.home": "首页",
      "nav.about": "关于我们",
      "nav.projects": "项目",
      "nav.engineering": "工程标准",
      "nav.status": "系统状态",
      "nav.solutions": "解决方案",
      "nav.contact": "联系我们",
      "nav.privacy": "隐私政策",
      "nav.terms": "使用条款",
      "nav.internal": "内部入口",
      "brand.sub": "Grupo DP · 科技与媒体控股",

      "hero.pill": "活跃生态 · 零信任 · 隐私优先",
      "hero.h1a": "软件工程、",
      "hero.h1b": "移动安全、人工智能与媒体",
      "hero.lead": "DPCorp（Grupo DP）在闭源架构与统一治理下，自主研发并运营25+项数字资产，涵盖Android原生应用、隐私安全套件、商业运营平台、AI系统、开放科学期刊与独立视听工作室。",
      "hero.cta1": "探索全部23个项目",
      "hero.cta2": "了解 DPCorp",
      "hero.cta3": "内部中心",
      "hero.emblem": "官方品牌标识 · GRUPO DP",

      "kpi.1": "已上线自主运营项目",
      "kpi.2": "仅用官方API · 零侵入式采集",
      "kpi.3": "统一治理 · 密钥库 · Auth-Gate",
      "kpi.4": "安全 · Android · 运营 · AI · 媒体",

      "home.about.tag": "// 机构简介",
      "home.about.title": "关于 DPCorp — Grupo DP",
      "home.about.desc": "独立的科技、创新与媒体控股集团，致力于打造高效、可靠且无侵入式遥测的原生软件。",
      "home.about.cta": "阅读完整故事与架构 →",
      "home.eco.tag": "// 官方产品矩阵",
      "home.eco.title": "Grupo DP 生态系统",
      "home.eco.desc": "浏览全部核心解决方案。支持按名称、领域或技术快速搜索，点击进入各项目专属页面。",
      "home.search.ph": "按名称、领域或技术搜索（如 GiroSync, EscalaFlow, Android, DNS, AI）...",
      "filter.all": "全部 (23)",
      "filter.ops": "运营与财税 (4)",
      "filter.sec": "安全与网络 (5)",
      "filter.and": "Android 与智能家居 (5)",
      "filter.ia": "AI 与创作者 (4)",
      "filter.mid": "媒体、科学与品牌 (5)",
      "card.open": "打开页面 →",
      "home.eng.tag": "// 技术规范",
      "home.eng.title": "DPCorp 工程标准",
      "home.eng.desc": "支撑整个生态系统稳定性、安全性与持续演进的核心工程支柱。",
      "home.eng.cta": "查看技术架构与 Auth-Gate →",
      "home.portal.tag": "// 受限区域 · 零信任",
      "home.portal.title": "内部中心 — 受限门户",
      "home.portal.desc": "仅限 DPCorp 授权操作员访问。权限完全在服务器端校验，公开 HTML 中不包含任何内部链接或凭据。",
      "home.portal.h3": "需要身份验证",
      "home.portal.p": "请使用经授权的 Google 账号登录，以解锁内部运维控制台。",
      "home.portal.btn": "使用 Google 登录",

      "proj.back": "← 返回全部项目",
      "proj.eng": "工程标准",
      "proj.sec.ctx.tag": "// 背景与定位",
      "proj.sec.ctx.h2": "项目简介与解决的问题",
      "proj.sec.how.tag": "// 运行流程",
      "proj.sec.how.h2": "实际运行方式",
      "proj.sec.gal.tag": "// 实景展示",
      "proj.sec.gal.h2": "图库与实景展示",
      "proj.sec.man.tag": "// 使用文档",
      "proj.sec.man.h2": "使用手册与操作指南",
      "proj.man.req": "系统要求",
      "proj.man.setup": "初始配置与启用",
      "proj.man.ops": "核心操作流程",
      "proj.man.priv": "权限与隐私保障",
      "proj.dist.title": "分发与受控访问",
      "proj.dist.badge": "即将开放 / 受控访问",
      "proj.dist.desc": "本项目采用闭源专有治理，页面不提供公开 APK 直接下载链接；官方分发仅通过受控渠道进行。",
      "proj.sec.mod.tag": "// 功能与边界",
      "proj.sec.mod.h2": "核心模块与伦理边界",
      "proj.scope.for": "适用人群",
      "proj.scope.not": "绝不涉及",
      "proj.sec.spec.tag": "// 品牌与规格",
      "proj.sec.spec.h2": "视觉识别、技术规格与隐私准则",
      "proj.sec.rel.tag": "// 交叉导航",
      "proj.sec.rel.h2": "同领域其他项目",
      "proj.prev": "← 上一个项目",
      "proj.next": "下一个项目 →",

      "about.h1": "以绝对隐私与清晰使命驱动的自主专有技术。",
      "eng.h1": "DPCorp 工程标准",
      "status.h1": "DPCorp 生态系统状态",
      "contact.h1": "联系 DPCorp",
      "contact.submit": "安全发送消息",
      "privacy.h1": "隐私政策",
      "terms.h1": "使用条款",
      "footer.rights": "保留所有权利。"
    }
  };

  const ORIGINALS = new WeakMap();

  function applyLang(lang) {
    if (!LANG_META[lang]) lang = "pt";
    document.documentElement.lang = LANG_META[lang].htmlLang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}

    const map = DICT[lang] || {};
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!ORIGINALS.has(el)) ORIGINALS.set(el, el.innerHTML);
      if (lang === "pt" || !map[key]) {
        el.innerHTML = ORIGINALS.get(el);
        const tot = window.__DPCORP_TOTAL_ASSETS__ || 25;
        const pub = window.__DPCORP_PUBLIC_ASSETS__ || 23;
        el.querySelectorAll(".dp-asset-count").forEach(s => { s.textContent = String(tot); });
        el.querySelectorAll(".dp-public-count").forEach(s => { s.textContent = String(pub); });
      } else {
        el.textContent = map[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!ORIGINALS.has(el)) ORIGINALS.set(el, el.getAttribute("placeholder") || "");
      el.setAttribute("placeholder", (lang === "pt" || !map[key]) ? ORIGINALS.get(el) : map[key]);
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    window.__dpLang = lang;
  }

  function injectSwitcher() {
    if (document.getElementById("langSwitcher")) return;
    const style = document.createElement("style");
    style.textContent = `
      .lang-switcher{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:9px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);flex-shrink:0}
      .lang-btn{background:transparent;border:none;color:#9aa7bd;font-family:'JetBrains Mono',monospace;font-size:.68rem;font-weight:600;padding:4px 6px;border-radius:6px;cursor:pointer;transition:all .15s}
      .lang-btn:hover{color:#f3f5f8}
      .lang-btn.active{background:rgba(0,242,254,0.16);color:#00f2fe}
      @media(max-width:520px){.lang-btn{padding:3px 5px;font-size:.64rem}}
    `;
    document.head.appendChild(style);

    const sw = document.createElement("div");
    sw.id = "langSwitcher";
    sw.className = "lang-switcher";
    sw.setAttribute("role", "group");
    sw.setAttribute("aria-label", "Selecionar idioma");
    ["pt", "en", "es", "ja", "zh"].forEach((code) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "lang-btn";
      b.dataset.lang = code;
      b.textContent = LANG_META[code].label;
      b.onclick = () => applyLang(code);
      sw.appendChild(b);
    });

    const navRight = document.querySelector(".nav-right");
    const navCont = document.querySelector(".nav-container");
    if (navRight) {
      navRight.insertBefore(sw, navRight.firstChild);
    } else if (navCont) {
      const last = navCont.lastElementChild;
      navCont.insertBefore(sw, last);
    }
  }

  function bootI18n() {
    injectSwitcher();
    let saved = "pt";
    try { saved = localStorage.getItem(STORAGE_KEY) || "pt"; } catch (_) {}
    applyLang(saved);
  }
  if (document.readyState !== "loading") {
    bootI18n();
  } else {
    document.addEventListener("DOMContentLoaded", bootI18n);
  }

  window.dpApplyLang = applyLang;
})();
