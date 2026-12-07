/*
 * DPCorp Local Identity & Privacy Guard (Sem Firebase / Sem Nuvem Externa)
 * Gerencia contas locais, sessao de usuario, bloqueio por PIN/chave local e
 * privacidade sem enviar dados a servidores de terceiros.
 */
(function () {
  const STORAGE_KEY = "dpcorp_local_identity_v1";
  const SESSION_KEY = "dpcorp_local_session_v1";

  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function hashSecret(secret, salt) {
    const enc = new TextEncoder();
    const raw = enc.encode(`${salt}::${secret}`);
    const digest = await crypto.subtle.digest("SHA-256", raw);
    return toHex(digest);
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      mode: "local-only-no-firebase",
      privacy: {
        telemetryEnabled: false,
        externalAuthProvider: "none",
        noSensitiveExposure: true
      },
      accounts: {}
    };
  }

  function saveStore(store) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  async function registerLocalAccount(username, password, role = "operador_local") {
    const cleanUser = String(username || "").trim().toLowerCase();
    if (!cleanUser || !password) {
      throw new Error("Usuario e senha/chave local sao obrigatorios.");
    }
    const store = loadStore();
    const salt = `dpcorp_${cleanUser}_local`;
    const secretHash = await hashSecret(password, salt);
    store.accounts[cleanUser] = {
      username: cleanUser,
      role,
      salt,
      secretHash,
      createdAt: new Date().toISOString()
    };
    saveStore(store);
    return { username: cleanUser, role, mode: "local-only" };
  }

  async function loginLocalAccount(username, password) {
    const cleanUser = String(username || "").trim().toLowerCase();
    const store = loadStore();
    const acc = store.accounts[cleanUser];
    if (!acc) {
      throw new Error("Conta local nao encontrada neste dispositivo.");
    }
    const candidateHash = await hashSecret(password, acc.salt);
    if (candidateHash !== acc.secretHash) {
      throw new Error("Credencial local invalida.");
    }
    const session = {
      username: acc.username,
      role: acc.role,
      provider: "dpcorp-local-auth",
      authenticatedAt: new Date().toISOString()
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    window.dispatchEvent(new CustomEvent("dpcorp:auth-changed", { detail: session }));
    return session;
  }

  function logoutLocalSession() {
    sessionStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new CustomEvent("dpcorp:auth-changed", { detail: null }));
  }

  function getCurrentSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function listLocalAccounts() {
    const store = loadStore();
    return Object.values(store.accounts || {}).map((a) => ({
      username: a.username,
      role: a.role,
      createdAt: a.createdAt
    }));
  }

  window.DPCorpLocalAuth = {
    registerLocalAccount,
    loginLocalAccount,
    logoutLocalSession,
    getCurrentSession,
    listLocalAccounts,
    isFirebaseEnabled: false
  };
})();
