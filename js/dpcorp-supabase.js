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
        if (!r.ok) throw new Error((data && (data.msg || data.message || data.error_description)) || ('HTTP ' + r.status));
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
    signUp: function (email, password, displayName) {
      return auth('signup', { email: email, password: password, data: { display_name: displayName || '' } });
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
