/*
 * DPCorp Local Identity & Privacy Guard (Sem Nuvem Externa)
 * Conta 100% local: usuario + senha com SHA-256 e salt aleatorio por conta,
 * guardados so neste aparelho (localStorage). Sem Firebase, sem conta
 * padrao, sem envio externo. Login em todos os apps (16/12/2026, Danilo):
 * tela de entrada com Criar conta / Entrar / Continuar como visitante.
 * Sessao da conta dura 30 dias neste aparelho; visitante idem, e o botao
 * "Perfil local" permite entrar/sair a qualquer momento.
 */
(function () {
  var STORAGE_KEY = "dpcorp_local_identity_v1";
  var SESSION_KEY = "dpcorp_local_session_v1";
  var GUEST_KEY = "dpcorp_local_guest_v1";
  var LOCK_KEY = "dpcorp_local_lock_v1";
  var SESSION_DAYS = 30;
  var MAX_FAILS = 5;
  var LOCK_MS = 5 * 60 * 1000;

  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer))
      .map(function (b) { return b.toString(16).padStart(2, "0"); })
      .join("");
  }

  // SHA-256 puro (fallback quando crypto.subtle nao existe, ex.: file://
  // em WebView antigo). Entrada ASCII/UTF-8 simples via unescape trick.
  function sha256Fallback(ascii) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var mathPow = Math.pow, maxWord = mathPow(2, 32), result = "";
    var words = [], asciiBitLength = ascii.length * 8;
    var hash = sha256Fallback.h = sha256Fallback.h || [];
    var k = sha256Fallback.k = sha256Fallback.k || [];
    var primeCounter = k.length, isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while (ascii.length % 64 - 56) ascii += "\x00";
    for (var i = 0; i < ascii.length; i++) {
      var j = ascii.charCodeAt(i);
      if (j >> 8) return sha256Fallback(unescape(encodeURIComponent(ascii)));
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (var j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (var i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 = hash[7]
          + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25))
          + ((e & hash[5]) ^ ((~e) & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
              w[i - 16]
              + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3))
              + w[i - 7]
              + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))
            ) | 0);
        var temp2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (var i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (var i = 0; i < 8; i++) {
      for (var j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashSecret(secret, salt) {
    var text = salt + "::" + secret;
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      try {
        var raw = new TextEncoder().encode(text);
        return toHex(await crypto.subtle.digest("SHA-256", raw));
      } catch (_) { /* cai para o fallback */ }
    }
    return sha256Fallback(unescape(encodeURIComponent(text)));
  }

  function randomSalt() {
    var bytes = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (var i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
    return "dp_" + toHex(bytes.buffer);
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      mode: "local-only",
      privacy: { telemetryEnabled: false, externalAuthProvider: "none", noSensitiveExposure: true },
      accounts: {}
    };
  }
  function saveStore(store) { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); }

  function lockState() {
    try { return JSON.parse(localStorage.getItem(LOCK_KEY) || "{}"); } catch (_) { return {}; }
  }
  function checkLock() {
    var l = lockState();
    if (l.until && Date.now() < l.until) {
      var min = Math.ceil((l.until - Date.now()) / 60000);
      throw new Error("Muitas tentativas. Tente de novo em " + min + " min.");
    }
  }
  function noteFail() {
    var l = lockState();
    l.fails = (l.fails || 0) + 1;
    if (l.fails >= MAX_FAILS) { l.until = Date.now() + LOCK_MS; l.fails = 0; }
    try { localStorage.setItem(LOCK_KEY, JSON.stringify(l)); } catch (_) {}
  }
  function clearFails() { try { localStorage.removeItem(LOCK_KEY); } catch (_) {} }

  function startSession(username, role) {
    var session = {
      username: username, role: role, provider: "dpcorp-local-auth",
      authenticatedAt: new Date().toISOString(),
      expiresAt: Date.now() + SESSION_DAYS * 24 * 3600 * 1000
    };
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      localStorage.removeItem(GUEST_KEY);
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("dpcorp:auth-changed", { detail: session }));
    return session;
  }

  async function registerLocalAccount(username, password, role) {
    role = role || "operador_local";
    var cleanUser = String(username || "").trim().toLowerCase();
    if (!cleanUser || !password) throw new Error("Usuario e senha sao obrigatorios.");
    if (String(password).length < 6) throw new Error("Senha com pelo menos 6 caracteres.");
    checkLock();
    var store = loadStore();
    if (store.accounts[cleanUser]) {
      throw new Error("Ja existe conta com esse usuario neste aparelho. Use Entrar.");
    }
    var salt = randomSalt();
    store.accounts[cleanUser] = {
      username: cleanUser, role: role, salt: salt,
      secretHash: await hashSecret(password, salt),
      createdAt: new Date().toISOString()
    };
    saveStore(store);
    clearFails();
    return startSession(cleanUser, role);
  }

  async function loginLocalAccount(username, password) {
    var cleanUser = String(username || "").trim().toLowerCase();
    checkLock();
    var store = loadStore();
    var acc = store.accounts[cleanUser];
    if (!acc) { noteFail(); throw new Error("Conta nao encontrada neste aparelho. Crie a conta primeiro."); }
    var candidateHash = await hashSecret(password || "", acc.salt);
    if (candidateHash !== acc.secretHash) { noteFail(); throw new Error("Senha invalida."); }
    clearFails();
    return startSession(acc.username, acc.role);
  }

  function enterAsGuest() {
    var guest = { guest: true, since: new Date().toISOString(),
                  expiresAt: Date.now() + SESSION_DAYS * 24 * 3600 * 1000 };
    try { localStorage.setItem(GUEST_KEY, JSON.stringify(guest)); } catch (_) {}
    window.dispatchEvent(new CustomEvent("dpcorp:auth-changed", { detail: guest }));
    return guest;
  }

  function logoutLocalSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(GUEST_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("dpcorp:auth-changed", { detail: null }));
  }

  function getCurrentSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s.expiresAt && Date.now() > s.expiresAt) { logoutLocalSession(); return null; }
      return s;
    } catch (_) { return null; }
  }

  function getGuest() {
    try {
      var raw = localStorage.getItem(GUEST_KEY);
      if (!raw) return null;
      var g = JSON.parse(raw);
      if (g.expiresAt && Date.now() > g.expiresAt) { localStorage.removeItem(GUEST_KEY); return null; }
      return g;
    } catch (_) { return null; }
  }

  function hasLocalAccounts() {
    var store = loadStore();
    return Object.keys(store.accounts || {}).length > 0;
  }

  function listLocalAccounts() {
    var store = loadStore();
    return Object.values(store.accounts || {}).map(function (a) {
      return { username: a.username, role: a.role, createdAt: a.createdAt };
    });
  }

  window.DPCorpLocalAuth = {
    registerLocalAccount: registerLocalAccount,
    loginLocalAccount: loginLocalAccount,
    logoutLocalSession: logoutLocalSession,
    getCurrentSession: getCurrentSession,
    enterAsGuest: enterAsGuest,
    getGuest: getGuest,
    hasLocalAccounts: hasLocalAccounts,
    listLocalAccounts: listLocalAccounts,
    isExternalCloudEnabled: false
  };
})();
