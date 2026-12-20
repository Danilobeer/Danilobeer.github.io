window.DPCORP_TOTAL_ASSETS = 85;
/* DPCorp — Trava por PIN local OBRIGATÓRIA nas páginas internas do dono
 * (/admin/, /hub/, /modulos/syncbridge/ — páginas com data-dp-pin-gate="required").
 *
 * - Sem senha padrão: na primeira visita neste navegador, o dono CRIA o PIN
 *   (6–8 dígitos, com confirmação). Não existe opção de desativar: redefinir
 *   apaga o PIN atual e exige criar outro na hora.
 * - Armazenamento: PBKDF2-SHA-256 (210 mil iterações) com salt aleatório por
 *   navegador, só em localStorage. PIN antigo (hash SHA-256 simples) continua
 *   válido e é migrado para o formato novo no primeiro desbloqueio.
 * - Tentativas: 5 erros seguidos travam por 30s, dobrando a cada novo bloqueio
 *   (teto de 15 min), com contagem regressiva na tela. Estado em localStorage.
 * - Sessão: desbloqueio vale para a aba (sessionStorage) e religa após
 *   30 min sem uso na página.
 * - LIMITE HONESTO: é uma trava de conveniência neste navegador, não um cofre
 *   nem substituto do login do backend — os dados do servidor continuam atrás
 *   de login/RLS. Quem tem acesso ao aparelho pode limpar os dados do site e
 *   criar outro PIN; por isso nada sensível pode depender só desta trava.
 */
(function () {
  var V2_KEY = 'dpcorp_local_pin_v2';
  var LEGACY_KEY = 'dpcorp_local_pin_hash';
  var UNLOCK_KEY = 'dpcorp_pin_unlocked';
  var ATTEMPTS_KEY = 'dpcorp_pin_attempts_v1';
  var ITERATIONS = 210000;
  var MAX_FAILS = 5;
  var IDLE_MS = 30 * 60 * 1000;

  function gated() {
    return document.documentElement.getAttribute('data-dp-pin-gate') === 'required';
  }
  function hasPin() {
    try { return Boolean(localStorage.getItem(V2_KEY) || localStorage.getItem(LEGACY_KEY)); }
    catch (_) { return false; }
  }
  function isUnlocked() {
    try { return sessionStorage.getItem(UNLOCK_KEY) === '1'; } catch (_) { return false; }
  }
  function setUnlocked(v) {
    try {
      if (v) sessionStorage.setItem(UNLOCK_KEY, '1');
      else sessionStorage.removeItem(UNLOCK_KEY);
    } catch (_) {}
    document.documentElement.classList.toggle('pin-locked', gated() && !v);
  }

  /* ---------- derivação / verificação ---------- */
  function toHex(buf) {
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, '0');
    }).join('');
  }
  function fromHex(hex) {
    var out = new Uint8Array(hex.length / 2);
    for (var i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }
  function subtle() {
    return (window.crypto && crypto.subtle) ? crypto.subtle : null;
  }
  async function derive(pin, saltHex, iterations) {
    var km = await subtle().importKey('raw', new TextEncoder().encode('dpcorp-pin-v2:' + pin),
      'PBKDF2', false, ['deriveBits']);
    var bits = await subtle().deriveBits(
      { name: 'PBKDF2', salt: fromHex(saltHex), iterations: iterations, hash: 'SHA-256' }, km, 256);
    return toHex(bits);
  }
  async function legacyHash(pin) {
    var raw = 'dpcorp-pin-v1:' + String(pin).trim();
    if (subtle()) {
      return toHex(await subtle().digest('SHA-256', new TextEncoder().encode(raw)));
    }
    var h = 2166136261 >>> 0;
    for (var i = 0; i < raw.length; i++) { h ^= raw.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return 'fnv1a_' + h.toString(16).padStart(8, '0');
  }
  function timingSafeEq(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    var diff = 0;
    for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }
  async function storePin(pin) {
    if (subtle() && crypto.getRandomValues) {
      var salt = toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);
      var hash = await derive(pin, salt, ITERATIONS);
      localStorage.setItem(V2_KEY, JSON.stringify({ v: 2, salt: salt, hash: hash, iter: ITERATIONS }));
      localStorage.removeItem(LEGACY_KEY);
    } else {
      localStorage.setItem(LEGACY_KEY, await legacyHash(pin));
      localStorage.removeItem(V2_KEY);
    }
  }
  async function verifyPin(pin) {
    var rec = null;
    try { rec = JSON.parse(localStorage.getItem(V2_KEY) || 'null'); } catch (_) {}
    if (rec && rec.salt && rec.hash && subtle()) {
      var got = await derive(pin, rec.salt, rec.iter || ITERATIONS);
      return timingSafeEq(got, rec.hash);
    }
    var legacy = null;
    try { legacy = localStorage.getItem(LEGACY_KEY); } catch (_) {}
    if (legacy) {
      var ok = timingSafeEq(await legacyHash(pin), legacy);
      if (ok) { try { await storePin(pin); } catch (_) {} } /* migra p/ PBKDF2+salt */
      return ok;
    }
    return false;
  }

  /* ---------- trava por tentativas ---------- */
  function readAttempts() {
    try {
      var a = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) || 'null');
      if (a && typeof a === 'object') return { fails: a.fails | 0, lockUntil: +a.lockUntil || 0, locks: a.locks | 0 };
    } catch (_) {}
    return { fails: 0, lockUntil: 0, locks: 0 };
  }
  function writeAttempts(a) {
    try { localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(a)); } catch (_) {}
  }
  function lockRemainingMs() {
    return Math.max(0, readAttempts().lockUntil - Date.now());
  }
  function registerFail() {
    var a = readAttempts();
    a.fails += 1;
    if (a.fails >= MAX_FAILS) {
      var secs = Math.min(900, 30 * Math.pow(2, a.locks));
      a.lockUntil = Date.now() + secs * 1000;
      a.locks += 1;
      a.fails = 0;
    }
    writeAttempts(a);
    return a;
  }
  function resetAttempts() { writeAttempts({ fails: 0, lockUntil: 0, locks: 0 }); }

  /* ---------- validação de PIN novo ---------- */
  function pinProblem(pin) {
    if (!/^\d{6,8}$/.test(pin)) return 'Use de 6 a 8 dígitos numéricos.';
    if (/^(\d)\1+$/.test(pin)) return 'PIN muito óbvio: não repita o mesmo dígito.';
    var asc = true, desc = true;
    for (var i = 1; i < pin.length; i++) {
      if (+pin[i] !== +pin[i - 1] + 1) asc = false;
      if (+pin[i] !== +pin[i - 1] - 1) desc = false;
    }
    if (asc || desc) return 'PIN muito óbvio: evite sequência (ex.: 123456).';
    return null;
  }
  async function setPin(pin) {
    var clean = String(pin || '').trim();
    var problem = pinProblem(clean);
    if (problem) throw new Error(problem);
    await storePin(clean);
    resetAttempts();
    setUnlocked(true);
    removeOverlay();
    armIdleRelock();
    return true;
  }
  function clearPin() {
    try {
      localStorage.removeItem(V2_KEY);
      localStorage.removeItem(LEGACY_KEY);
    } catch (_) {}
    resetAttempts();
    setUnlocked(false);
    removeOverlay();
    /* Sem opção de ficar sem PIN na área interna: redefinir = criar outro já. */
    if (gated()) renderOverlay();
  }
  function lockNow() {
    setUnlocked(false);
    renderOverlay();
  }

  /* ---------- religa por inatividade ---------- */
  var idleTimer = null;
  function armIdleRelock() {
    if (!gated()) return;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { if (isUnlocked()) lockNow(); }, IDLE_MS);
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (isUnlocked()) armIdleRelock(); }, { passive: true });
  });

  /* ---------- tela de trava / criação ---------- */
  function removeOverlay() {
    var el = document.getElementById('dpcorpPinOverlay');
    if (el) el.remove();
  }
  var inputStyle = 'width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(0,242,254,0.35);background:#03060D;color:#F3F5F8;font-family:monospace;font-size:1.1rem;text-align:center;letter-spacing:0.25em;outline:none;box-sizing:border-box;';
  function renderOverlay() {
    if (document.getElementById('dpcorpPinOverlay')) return;
    if (!document.body) { document.addEventListener('DOMContentLoaded', renderOverlay); return; }
    var creating = !hasPin();
    var overlay = document.createElement('div');
    overlay.id = 'dpcorpPinOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', creating ? 'Criar PIN local' : 'Área interna bloqueada');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(3,6,13,0.97);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,system-ui,sans-serif;color:#F3F5F8;visibility:visible;';
    overlay.innerHTML =
      '<div style="width:100%;max-width:390px;background:#0A111F;border:1px solid rgba(0,242,254,0.35);border-radius:20px;padding:28px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.65);box-sizing:border-box;">' +
        '<img src="/assets/logo-mark.webp" alt="DPCorp" style="width:56px;height:56px;border-radius:14px;border:1px solid rgba(0,242,254,0.4);margin:0 auto 12px;display:block;" />' +
        '<div style="font-family:monospace;font-size:11px;color:#00F2FE;letter-spacing:0.06em;margin-bottom:6px;">ÁREA INTERNA · PIN LOCAL OBRIGATÓRIO</div>' +
        '<h2 style="font-size:1.25rem;font-weight:800;margin:0 0 8px;">' +
          (creating ? 'Crie seu PIN local' : 'Área interna bloqueada') + '</h2>' +
        '<p style="font-size:0.82rem;color:#94A3B8;margin:0 0 18px;line-height:1.5;">' +
          (creating
            ? 'Primeira vez neste navegador: crie um PIN de 6 a 8 dígitos. Não há PIN padrão e ele não sai deste aparelho. Guarde bem — se esquecer, será preciso limpar os dados deste site no navegador e criar outro.'
            : 'Digite seu PIN local para liberar a área interna nesta aba. Os dados do servidor continuam exigindo o login do backend.') +
        '</p>' +
        '<form id="dpPinForm" style="display:flex;flex-direction:column;gap:10px;">' +
          '<input id="dpPinInput" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="' +
            (creating ? 'new-password' : 'current-password') + '" placeholder="' +
            (creating ? 'Novo PIN (6 a 8 dígitos)' : 'Digite o PIN') + '" required style="' + inputStyle + '" />' +
          (creating
            ? '<input id="dpPinConfirm" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="new-password" placeholder="Repita o PIN" required style="' + inputStyle + '" />'
            : '') +
          '<div id="dpPinErr" role="alert" style="display:none;color:#FF2A5F;font-size:0.78rem;font-weight:700;"></div>' +
          '<button id="dpPinBtn" type="submit" style="width:100%;padding:12px;border-radius:12px;border:none;background:#00F2FE;color:#03060D;font-weight:800;font-size:0.9rem;cursor:pointer;">' +
            (creating ? 'Criar PIN e entrar' : '🔓 Desbloquear') + '</button>' +
          '<a href="/" style="display:block;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);color:#94A3B8;text-decoration:none;font-size:0.8rem;font-weight:600;">← Voltar ao Portal DPCorp</a>' +
        '</form>' +
      '</div>';
    document.body.appendChild(overlay);
    var input = overlay.querySelector('#dpPinInput');
    var confirm = overlay.querySelector('#dpPinConfirm');
    var err = overlay.querySelector('#dpPinErr');
    var btn = overlay.querySelector('#dpPinBtn');
    function showErr(msg) { err.textContent = msg; err.style.display = 'block'; }

    var countdown = null;
    function refreshLock() {
      var ms = lockRemainingMs();
      if (ms > 0) {
        var secs = Math.ceil(ms / 1000);
        input.disabled = true; btn.disabled = true;
        btn.style.opacity = '0.5';
        showErr('Muitas tentativas. Aguarde ' + secs + 's para tentar de novo.');
        if (!countdown) countdown = setInterval(refreshLock, 500);
      } else {
        if (countdown) { clearInterval(countdown); countdown = null; }
        input.disabled = false; btn.disabled = false;
        btn.style.opacity = '';
        if (!creating) err.style.display = 'none';
      }
    }
    refreshLock();
    setTimeout(function () { if (!input.disabled) input.focus(); }, 40);

    overlay.querySelector('#dpPinForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      err.style.display = 'none';
      if (lockRemainingMs() > 0) { refreshLock(); return; }
      var pin = input.value.trim();
      if (creating) {
        var problem = pinProblem(pin);
        if (problem) { showErr(problem); return; }
        if (confirm && pin !== confirm.value.trim()) {
          showErr('Os dois PINs não conferem. Tente de novo.');
          confirm.value = ''; confirm.focus(); return;
        }
        btn.disabled = true;
        try { await setPin(pin); }
        catch (ex) { btn.disabled = false; showErr(ex.message || 'Não foi possível salvar o PIN.'); }
        return;
      }
      btn.disabled = true;
      var ok = false;
      try { ok = await verifyPin(pin); } catch (_) { ok = false; }
      btn.disabled = false;
      if (ok) {
        resetAttempts();
        setUnlocked(true);
        removeOverlay();
        armIdleRelock();
      } else {
        var a = registerFail();
        input.value = '';
        if (lockRemainingMs() > 0) { refreshLock(); }
        else {
          showErr('PIN incorreto. Restam ' + (MAX_FAILS - a.fails) + ' tentativa(s) antes da trava temporária.');
          input.focus();
        }
      }
    });
  }

  window.DPCorpPinLock = {
    hasPin: hasPin, isUnlocked: isUnlocked, setPin: setPin,
    clearPin: clearPin, lockNow: lockNow
  };

  function boot() {
    if (!gated()) return; /* páginas públicas que só usam a API não são travadas */
    if (!isUnlocked()) {
      document.documentElement.classList.add('pin-locked');
      renderOverlay();
    } else {
      armIdleRelock();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
