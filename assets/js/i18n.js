window.DPCORP_TOTAL_ASSETS = 31;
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
      "hero.lead": "DP Corp designs and operates a proprietary portfolio of Android applications, privacy suites, AI platforms, open science and independent studios under closed-source architecture and unified governance.",
      "hero.cta1": "Explore All 29 Projects",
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
      "filter.all": "All (29)",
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
      "home.portal.tag": "// Internal Hub · Direct Access",
      "home.portal.title": "Our Portal — Internal Hub",
      "home.portal.desc": "Central hub for operational consoles, admin panel, and DPCorp ecosystem shortcuts in open development mode.",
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
      "footer.rights": "All rights reserved.",
      "rafael.man.h2": "User Manual & Operational Guide",
      "rafael.man.tag": "// Documentation",
      "rafael.man.intro": "Complete Rafael manual in 10 steps: voice and text chat, real web search, notes, lists, reminders, summaries, opening apps and skills — all on the device, no account and no Firebase. In v1.0.3, the app gained an animated face and the new loading bar (a green stem that blooms).",
      "rafael.man.s1.t": "Requirements and installation",
      "rafael.man.s1.p": "Android 7 or higher (API 24+). Manual installation through DPCorp’s controlled channel. The app works with no account and no internet — only web search needs a network.",
      "rafael.man.s1.b1": "The app asks for no login and no account permission.",
      "rafael.man.s1.b2": "Web search is the only function that uses the internet.",
      "rafael.man.s2.t": "First use",
      "rafael.man.s2.p": "Open the app and read Rafael’s greeting in the Chat tab. Tap a quick suggestion — “Good morning”, “Search the web”, “My notes”, “Device status” — to see what he does.",
      "rafael.man.s2.b1": "Chat history stays saved on the device.",
      "rafael.man.s2.b2": "Read the About tab to learn the honest limitations.",
      "rafael.man.s3.t": "Chatting by text and voice",
      "rafael.man.s3.p": "In the Chat tab, type the command and tap Send. Examples that work: “pesquise energia solar”, “anote comprar café”, “criar lista mercado”, “lembre-me de ligar às 15:30”, “abra o Rede em Foco”, “status do aparelho”.",
      "rafael.man.s3.b1": "If the device supports it, tap the microphone to speak the command.",
      "rafael.man.s3.b2": "Chatting is in Portuguese; the local engine understands commands by rules, not by LLM.",
      "rafael.man.s4.t": "Searching the web",
      "rafael.man.s4.p": "Ask “pesquise <assunto>”, “busque <assunto>” or “o que é <assunto>?”. Rafael queries DuckDuckGo (no key) and shows title, excerpt and link for each result.",
      "rafael.man.s4.b1": "With no internet, Rafael warns you and does not invent results.",
      "rafael.man.s4.b2": "If DuckDuckGo does not answer, he tries Wikipedia.",
      "rafael.man.s5.t": "Creating notes and drafts",
      "rafael.man.s5.p": "Say “anote <texto>” to create a note or “rascunho sobre <tema>” for a draft. “Mostrar notas” lists them all; in the Notes tab you edit, delete and export everything as JSON.",
      "rafael.man.s5.b1": "Notes and drafts stay only on the device.",
      "rafael.man.s5.b2": "Export before clearing the app’s data.",
      "rafael.man.s6.t": "Creating lists",
      "rafael.man.s6.p": "Say “criar lista <nome>” and then “adicionar <item> à lista <nome>”. “Mostrar lista <nome>” looks it up; in the Lists tab, tap an item to mark it as done.",
      "rafael.man.s6.b1": "Task and shopping lists stay saved on the device.",
      "rafael.man.s6.b2": "Each list shows how many items are already done.",
      "rafael.man.s7.t": "Creating reminders",
      "rafael.man.s7.p": "Say “lembre-me de <o quê> às <hora>” or “lembre-me de <o quê> em <N> minutos”. Rafael warns you when the time comes, with the app open.",
      "rafael.man.s7.b1": "Reminders have no background alarm in this version.",
      "rafael.man.s7.b2": "Check the upcoming ones in the Reminders tab.",
      "rafael.man.s8.t": "Summarising and opening apps",
      "rafael.man.s8.p": "Say “resuma a nota <título>” for a local extractive summary (no AI) or “abra o <nome do app>” to launch an installed DPCorp app by its package.",
      "rafael.man.s8.b1": "If the app is not installed, Rafael points to the project page.",
      "rafael.man.s8.b2": "In the Apps tab, “Manual” opens each app’s manual on the portal.",
      "rafael.man.s9.t": "Skills: teaching new commands",
      "rafael.man.s9.p": "Open the Skills tab: the 8 installed skills show name, triggers and action. To create your own, give it a name, write the triggers and choose the action — reply, open app, show status or search.",
      "rafael.man.s9.b1": "The skill starts working in the chat immediately.",
      "rafael.man.s9.b2": "Skills stay saved on the device, in JSON, without rewriting the app.",
      "rafael.man.s10.t": "Privacy and limits",
      "rafael.man.s10.p": "Everything is 100% local on the device, no Firebase and no telemetry. Only the search query leaves the device (the query text, to the search engine).",
      "rafael.man.s10.b1": "This version has no real LLM, no wake word, no background alarm and no hardware control.",
      "rafael.man.s10.b2": "The local profile is optional and stays only on the device.",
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
      "hero.lead": "DP Corp desarrolla y opera un portafolio propio de aplicaciones Android, suites de privacidad, plataformas de IA, ciencia abierta y estudios independientes bajo arquitectura cerrada y gobernanza unificada.",
      "hero.cta1": "Explorar los 29 Proyectos",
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
      "filter.all": "Todos (29)",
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
      "home.portal.tag": "// Hub Interno · Acceso Directo",
      "home.portal.title": "Nuestro Portal — Hub Interno",
      "home.portal.desc": "Central de consolas operativas, panel administrativo y accesos rápidos del ecosistema DPCorp en modo abierto.",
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
      "footer.rights": "Todos los derechos reservados.",
      "rafael.man.h2": "Manual de Uso y Guía Operacional",
      "rafael.man.tag": "// Documentación",
      "rafael.man.intro": "Manual completo de Rafael en 10 pasos: conversa por voz y texto, búsqueda web real, notas, listas, recordatorios, resúmenes, apertura de apps y skills — todo en el aparato, sin cuenta y sin Firebase. En la v1.0.3, la app ganó un rostro animado y la nueva barra de carga (un tallo verde que florece).",
      "rafael.man.s1.t": "Requisitos e instalación",
      "rafael.man.s1.p": "Android 7 o superior (API 24+). Instalación manual por el canal controlado de DPCorp. La app funciona sin cuenta y sin internet — solo la búsqueda web necesita red.",
      "rafael.man.s1.b1": "La app no pide inicio de sesión ni permiso de cuenta.",
      "rafael.man.s1.b2": "La búsqueda web es la única función que usa internet.",
      "rafael.man.s2.t": "Primer uso",
      "rafael.man.s2.p": "Abre la app y lee el saludo de Rafael en la pestaña Conversación. Toca una sugerencia rápida — “Buenos días”, “Buscar en la web”, “Mis notas”, “Estado del aparato” — para ver lo que hace.",
      "rafael.man.s2.b1": "El historial de la conversación queda guardado en el aparato.",
      "rafael.man.s2.b2": "Lee la pestaña Acerca de para conocer las limitaciones honestas.",
      "rafael.man.s3.t": "Conversar por texto y voz",
      "rafael.man.s3.p": "En la pestaña Conversación, escribe el comando y toca Enviar. Ejemplos que funcionan: “pesquise energia solar”, “anote comprar café”, “criar lista mercado”, “lembre-me de ligar às 15:30”, “abra o Rede em Foco”, “status do aparelho”.",
      "rafael.man.s3.b1": "Si el aparato lo admite, toca el micrófono para hablar el comando.",
      "rafael.man.s3.b2": "La conversación es en portugués; el motor local entiende comandos por reglas, no por LLM.",
      "rafael.man.s4.t": "Buscar en la web",
      "rafael.man.s4.p": "Pide “pesquise <assunto>”, “busque <assunto>” o “o que é <assunto>?”. Rafael consulta DuckDuckGo (sin clave) y muestra título, fragmento y enlace de cada resultado.",
      "rafael.man.s4.b1": "Sin internet, Rafael avisa y no inventa resultados.",
      "rafael.man.s4.b2": "Si DuckDuckGo no responde, prueba con Wikipedia.",
      "rafael.man.s5.t": "Crear notas y borradores",
      "rafael.man.s5.p": "Di “anote <texto>” para crear una nota o “rascunho sobre <tema>” para un borrador. “Mostrar notas” muestra todas; en la pestaña Notas editas, borras y exportas todo en JSON.",
      "rafael.man.s5.b1": "Las notas y los borradores quedan solo en el aparato.",
      "rafael.man.s5.b2": "Exporta antes de borrar los datos de la app.",
      "rafael.man.s6.t": "Crear listas",
      "rafael.man.s6.p": "Di “criar lista <nome>” y luego “adicionar <item> à lista <nome>”. “Mostrar lista <nome>” la consulta; en la pestaña Listas, toca el ítem para marcarlo como hecho.",
      "rafael.man.s6.b1": "Las listas de tareas y compras quedan guardadas en el aparato.",
      "rafael.man.s6.b2": "Cada lista muestra cuántos ítems ya están hechos.",
      "rafael.man.s7.t": "Crear recordatorios",
      "rafael.man.s7.p": "Di “lembre-me de <o quê> às <hora>” o “lembre-me de <o quê> em <N> minutos”. Rafael avisa cuando llega la hora, con la app abierta.",
      "rafael.man.s7.b1": "Los recordatorios no tienen alarma en segundo plano en esta versión.",
      "rafael.man.s7.b2": "Revisa los próximos en la pestaña Recordatorios.",
      "rafael.man.s8.t": "Resumir y abrir apps",
      "rafael.man.s8.p": "Di “resuma a nota <título>” para un resumen extractivo local (sin IA) o “abra o <nome do app>” para lanzar una app DPCorp instalada por su paquete.",
      "rafael.man.s8.b1": "Si la app no está instalada, Rafael indica la página del proyecto.",
      "rafael.man.s8.b2": "En la pestaña Apps, “Manual” abre el manual de cada app en el portal.",
      "rafael.man.s9.t": "Skills: enseñar comandos nuevos",
      "rafael.man.s9.p": "Abre la pestaña Skills: las 8 skills instaladas muestran nombre, activadores y acción. Para crear la tuya, ponle un nombre, escribe los activadores y elige la acción — responder, abrir app, mostrar estado o buscar.",
      "rafael.man.s9.b1": "La skill empieza a funcionar en la conversación de inmediato.",
      "rafael.man.s9.b2": "Las skills quedan guardadas en el aparato, en JSON, sin reescribir la app.",
      "rafael.man.s10.t": "Privacidad y límites",
      "rafael.man.s10.p": "Todo es 100 % local en el aparato, sin Firebase y sin telemetría. Solo la consulta de búsqueda sale del aparato (el texto de la consulta, al buscador).",
      "rafael.man.s10.b1": "Esta versión no tiene LLM real, palabra de activación, alarma en segundo plano ni control de hardware.",
      "rafael.man.s10.b2": "El perfil local es opcional y queda solo en el aparato.",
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
      "hero.lead": "DPCorp（Grupo DP）は、Androidアプリ、プライバシー保護スイート、業務システム、AIプラットフォーム、オープンサイエンス、独立スタジオを含む31の独自資産をクローズドソースと統一ガバナンスのもとで開発・運用しています。",
      "hero.cta1": "全29プロジェクトを見る",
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
      "filter.all": "すべて (29)",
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
      "home.portal.tag": "// 内部ハブ · ダイレクトアクセス",
      "home.portal.title": "DPCorp ポータル — 内部ハブ",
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
      "hero.lead": "DPCorp（Grupo DP）在闭源架构与统一治理下，自主研发并运营31项数字资产，涵盖Android原生应用、隐私安全套件、商业运营平台、AI系统、开放科学期刊与独立视听工作室。",
      "hero.cta1": "探索全部29个项目",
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
      "filter.all": "全部 (29)",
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
      "home.portal.tag": "// 内部中心 · 直接访问",
      "home.portal.title": "DPCorp 门户 — 内部中心",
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
        const tot = window.__DPCORP_TOTAL_ASSETS__ || window.DPCORP_TOTAL_ASSETS || 31;
        const pub = window.__DPCORP_PUBLIC_ASSETS__ || 29;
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
