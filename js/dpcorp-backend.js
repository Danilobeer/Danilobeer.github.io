/**
 * DPCorp Backend — cliente do web app Apps Script + Planilhas (Fase 1).
 *
 * CONFIGURADO em 12/12/2026: web app Apps Script implantado por Danilo
 * (Acesso: qualquer pessoa; Executar como: dono). A URL /exec abaixo é
 * pública por desenho — as ações de dados exigem login/token no servidor;
 * só ping/resumo/tem_dono respondem sem autenticação. window.DPCORP_BACKEND_URL
 * pode sobrescrever para testes.
 *
 * Segurança: nenhuma senha ou segredo fica neste arquivo. O login devolve um
 * token de sessão guardado só em sessionStorage (some ao fechar a aba).
 * O login de visitante continua 100% local (DPCorpLocalAuth) e opcional.
 */
(function () {
  var BACKEND_URL = (window.DPCORP_BACKEND_URL ||
    'https://script.google.com/macros/s/AKfycbxhaJVo5SV5shljYTgQjQ4sdpdbBx_Ui_hzOdqtff34VxbzsAbPIyyZ4dAd33uHCi8e/exec').trim();
  var TOKEN_KEY = 'dpcorp_backend_token';
  var USER_KEY = 'dpcorp_backend_user';

  function url(path) {
    return BACKEND_URL + path;
  }

  function get(path) {
    return fetch(url(path), { method: 'GET' }).then(function (r) { return r.json(); });
  }

  function post(body) {
    // text/plain evita o preflight de CORS; o Apps Script lê e.postData.contents.
    return fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); });
  }

  function comToken(body) {
    body = body || {};
    body.token = sessionStorage.getItem(TOKEN_KEY) || '';
    return body;
  }

  var api = {
    configurado: function () { return !!BACKEND_URL; },
    getUrl: function () { return BACKEND_URL; },
    logado: function () { return !!sessionStorage.getItem(TOKEN_KEY); },
    usuario: function () { return sessionStorage.getItem(USER_KEY) || ''; },
    ping: function () { return get('?action=ping'); },
    resumo: function () { return get('?action=resumo'); },
    temDono: function () { return get('?action=tem_dono'); },
    setup: function (usuario, senha) { return post({ action: 'setup', usuario: usuario, senha: senha }); },
    login: function (usuario, senha) {
      return post({ action: 'login', usuario: usuario, senha: senha }).then(function (res) {
        if (res && res.ok && res.token) {
          sessionStorage.setItem(TOKEN_KEY, res.token);
          sessionStorage.setItem(USER_KEY, res.usuario || usuario);
        }
        return res;
      });
    },
    logout: function () {
      var t = sessionStorage.getItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(USER_KEY);
      if (!t) return Promise.resolve({ ok: true });
      return post({ action: 'logout', token: t }).catch(function () { return { ok: true }; });
    },
    alterarSenha: function (atual, nova) {
      return post(comToken({ action: 'alterar_senha', senha_atual: atual, senha_nova: nova }));
    },
    listarAtivos: function () { return get('?action=ativos&token=' + encodeURIComponent(sessionStorage.getItem(TOKEN_KEY) || '')); },
    atualizarAtivo: function (id, campos) {
      var body = comToken({ action: 'atualizar_ativo', id: id });
      Object.keys(campos || {}).forEach(function (k) { body[k] = campos[k]; });
      return post(body);
    },
    listarPendentes: function () { return get('?action=pendentes&token=' + encodeURIComponent(sessionStorage.getItem(TOKEN_KEY) || '')); },
    resolverPendente: function (slug) { return post(comToken({ action: 'resolver_pendente', slug: slug })); },
    listarLog: function () { return get('?action=log&token=' + encodeURIComponent(sessionStorage.getItem(TOKEN_KEY) || '')); }
  };

  window.DPCorpBackend = api;
})();
