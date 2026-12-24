/* DPCorp Supabase client — login OPCIONAL, nunca obrigatório.
   Configurar antes: window.DPCORP_SUPABASE = { url: 'https://SEU-PROJETO.supabase.co', anonKey: 'CHAVE_ANON_OU_PUBLISHABLE' };
   NUNCA colocar service_role/secret nem senha do banco aqui. */
(function () {
  'use strict';
  var cfg = window.DPCORP_SUPABASE || {};
  var base = String(cfg.url || '').replace(/\/$/, '');
  var key = String(cfg.anonKey || '');
  var SESSION_KEY = 'dpcorp_supabase_session_v1';

  function configured() { return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base) && key.length > 20; }
  function session() { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; } }
  function saveSession(s) {
    if (s && s.access_token) sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else sessionStorage.removeItem(SESSION_KEY);
  }
  function headers(auth) {
    var h = { apikey: key, 'Content-Type': 'application/json' };
    var s = session();
    /* Chave publishable (sb_publishable_) vai só no apikey; Authorization
       Bearer só com o access_token da sessão (publishable não é JWT). */
    if (auth && s && s.access_token) h.Authorization = 'Bearer ' + s.access_token;
    return h;
  }
  function request(path, opts) {
    if (!configured()) return Promise.reject(new Error('Supabase ainda não configurado'));
    opts = opts || {};
    return fetch(base + path, {
      method: opts.method || 'GET',
      headers: Object.assign(headers(opts.auth), opts.headers || {}),
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
    }).then(function (r) {
      return r.text().then(function (t) {
        var data = null; try { data = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) {
          var err = new Error((data && (data.msg || data.message || data.error_description)) || ('HTTP ' + r.status));
          err.status = r.status;
          err.code = (data && (data.code || data.error_code)) || '';
          throw err;
        }
        return data;
      });
    });
  }
  function auth(path, body) {
    return request('/auth/v1/' + path, { method: 'POST', body: body }).then(function (s) {
      if (s && s.access_token) saveSession(s);
      return s;
    });
  }

  window.DPCorpSupabase = {
    configured: configured,
    health: function () { return request('/auth/v1/health'); },
    /* signUp(email, senha, nome, meta?) — meta opcional da conta central:
       { lgpd_consentimento: true, lgpd_versao: '2026-12-16', marketing: false }
       vai em raw_user_meta_data para o trigger/SQL 04 gravar o consentimento.
       Compatível com a chamada antiga signUp(email, senha, nome). */
    signUp: function (email, password, displayName, meta) {
      var data = { display_name: displayName || '' };
      if (meta && typeof meta === 'object') {
        if (meta.lgpd_consentimento !== undefined) data.lgpd_consentimento = !!meta.lgpd_consentimento;
        if (meta.lgpd_versao) data.lgpd_versao = String(meta.lgpd_versao);
        if (meta.lgpd_consentido_em) data.lgpd_consentido_em = String(meta.lgpd_consentido_em);
        if (meta.marketing !== undefined) data.marketing = !!meta.marketing;
        if (meta.redes_versao) data.redes_versao = String(meta.redes_versao);
        if (meta.redes_lista) data.redes_lista = String(meta.redes_lista);
        if (meta.redes_confirmado_em) data.redes_confirmado_em = String(meta.redes_confirmado_em);
      }
      return auth('signup', { email: email, password: password, data: data });
    },
    signIn: function (email, password) {
      return auth('token?grant_type=password', { email: email, password: password });
    },
    refresh: function () {
      var s = session();
      if (!s || !s.refresh_token) return Promise.reject(new Error('Sem sessão'));
      return auth('token?grant_type=refresh_token', { refresh_token: s.refresh_token });
    },
    signOut: function () {
      return request('/auth/v1/logout', { method: 'POST', auth: true, body: {} })
        .catch(function () {}).then(function () { saveSession(null); });
    },
    user: function () { return request('/auth/v1/user', { auth: true }); },
    profile: function () {
      var s = session(); if (!s || !s.user) return Promise.reject(new Error('Sem sessão'));
      return request('/rest/v1/profiles?id=eq.' + encodeURIComponent(s.user.id) + '&select=id,display_name,role', { auth: true });
    },
    resumoDono: function () { return request('/rest/v1/rpc/resumo_dono', { method: 'POST', auth: true, body: {} }); },
    /* ---- Conta central (SQL 04) ----
       Convenção das RPCs (o SQL deve seguir estes nomes/parâmetros):
       meu_acesso() -> 1 registro {id,email,nome,plano,status,role,consentimento_lgpd,marketing,criado_em}
       listar_cadastros() -> lista (só dono) {id,email,nome,plano,status,criado_em,ultimo_acesso,consentimento_lgpd,marketing}
       definir_plano(p_uid uuid, p_plano text)   plano: gratis|pro|empresa
       definir_status(p_uid uuid, p_status text) status: ativo|bloqueado
       Se a RPC ainda não existe, o erro traz status 404 / code PGRST202. */
    meuAcesso: function () { return request('/rest/v1/rpc/meu_acesso', { method: 'POST', auth: true, body: {} }); },
    listarCadastros: function () { return request('/rest/v1/rpc/listar_cadastros', { method: 'POST', auth: true, body: {} }); },
    definirPlano: function (userId, plano) {
      return request('/rest/v1/rpc/definir_plano', { method: 'POST', auth: true, body: { p_uid: userId, p_plano: plano } });
    },
    /* Requisito seguir redes (SQL 05): registra a confirmacao da propria
       pessoa (autodeclaracao honesta; rede nao permite conferir sozinha). */
    confirmarRedes: function (versao, lista) {
      return request('/rest/v1/rpc/confirmar_redes', { method: 'POST', auth: true,
        body: { p_versao: String(versao || ''), p_lista: String(lista || '') } });
    },
    definirStatus: function (userId, status) {
      return request('/rest/v1/rpc/definir_status', { method: 'POST', auth: true, body: { p_uid: userId, p_status: status } });
    },
    /* true quando o erro indica RPC ainda não criada (SQL 04 pendente). */
    rpcAusente: function (e) {
      if (!e) return false;
      return e.status === 404 || e.code === 'PGRST202' ||
        /could not find the function|function .* does not exist/i.test(String(e.message || ''));
    },
    /* Admin (SQL 08): app_downloads + demonstrações, só dono via RPC.
       Listagem de downloads nunca traz download_url. */
    adminListarAppDownloads: function () { return request('/rest/v1/rpc/admin_listar_app_downloads', { method: 'POST', auth: true, body: {} }); },
    adminSalvarAppDownload: function (d) {
      return request('/rest/v1/rpc/admin_salvar_app_download', { method: 'POST', auth: true, body: {
        p_slug: String(d.slug || ''), p_apk: String(d.apk || ''), p_version: String(d.version || ''),
        p_download_url: d.download_url ? String(d.download_url) : null, p_ativo: d.ativo !== false } });
    },
    adminListarDemonstracoes: function () { return request('/rest/v1/rpc/admin_listar_demonstracoes', { method: 'POST', auth: true, body: {} }); },
    adminSalvarDemonstracao: function (d) {
      return request('/rest/v1/rpc/admin_salvar_demonstracao', { method: 'POST', auth: true, body: {
        p_id: d.id || null, p_nome: String(d.nome || ''), p_email: String(d.email || ''),
        p_app_slug: String(d.app_slug || ''), p_mensagem: String(d.mensagem || ''), p_status: String(d.status || 'novo') } });
    },
    temSessao: function () { var s = session(); return !!(s && s.access_token); },
    listarAtivos: function () { return request('/rest/v1/ativos?select=*&order=id.asc', { auth: true }); },
    atualizarAtivo: function (id, campos) {
      var permitidos = ['versao','apk','frente_empresa','status','acao_marcador','observacoes'];
      var body = {}; permitidos.forEach(function (c) { if (campos[c] !== undefined) body[c] = String(campos[c]); });
      body.atualizado_em = new Date().toISOString();
      return request('/rest/v1/ativos?id=eq.' + encodeURIComponent(id), {
        method: 'PATCH', auth: true, body: body, headers: { Prefer: 'return=representation' }
      });
    },
    listarPendentes: function () { return request('/rest/v1/pendentes?select=*&order=criado_em.asc', { auth: true }); },
    resolverPendente: function (slug) {
      return request('/rest/v1/pendentes?slug=eq.' + encodeURIComponent(slug), {
        method: 'PATCH', auth: true, body: { status: 'resolvido' }, headers: { Prefer: 'return=representation' }
      });
    },
    listarLog: function () { return request('/rest/v1/audit_log?select=*&order=created_at.desc&limit=50', { auth: true }); },
    settings: function () { return request('/rest/v1/user_settings?select=preferences,updated_at', { auth: true }); },
    saveSettings: function (preferences) {
      var s = session(); if (!s || !s.user) return Promise.reject(new Error('Sem sessão'));
      return request('/rest/v1/user_settings?on_conflict=user_id', {
        method: 'POST', auth: true,
        body: [{ user_id: s.user.id, preferences: preferences || {} }],
        headers: { Prefer: 'resolution=merge-duplicates,return=representation' }
      });
    }
  };
})();
