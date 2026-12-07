window.DPCORP_TOTAL_ASSETS = 31;
/* DPCorp Local PIN Lock (Opcional · Offline-First · SHA-256)
 * - Desativado por padrão: se nenhum PIN estiver configurado no navegador, não bloqueia nada.
 * - Configurável no painel /admin/ (o antigo /hub/sentinel.html redireciona para /admin/) (salvo em localStorage como hash SHA-256).
 */
(function () {
  const HASH_KEY = 'dpcorp_local_pin_hash';
  const UNLOCK_KEY = 'dpcorp_pin_unlocked';

  async function hashPin(pin) {
    const raw = 'dpcorp-pin-v1:' + String(pin).trim();
    try {
      if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (_) {}
    let h = 2166136261 >>> 0;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return 'fnv1a_' + h.toString(16).padStart(8, '0');
  }

  function hasPin() {
    try { return Boolean(localStorage.getItem(HASH_KEY)); } catch (_) { return false; }
  }

  function isUnlocked() {
    try { return sessionStorage.getItem(UNLOCK_KEY) === '1'; } catch (_) { return true; }
  }

  function lockNow() {
    try { sessionStorage.removeItem(UNLOCK_KEY); } catch (_) {}
    if (hasPin()) renderLockOverlay();
  }

  async function setPin(pin) {
    const clean = String(pin || '').trim();
    if (!/^\d{4,8}$/.test(clean)) throw new Error('Use de 4 a 8 dígitos numéricos.');
    const digest = await hashPin(clean);
    localStorage.setItem(HASH_KEY, digest);
    sessionStorage.setItem(UNLOCK_KEY, '1');
    return true;
  }

  function clearPin() {
    localStorage.removeItem(HASH_KEY);
    sessionStorage.removeItem(UNLOCK_KEY);
    const existing = document.getElementById('dpcorpPinOverlay');
    if (existing) existing.remove();
  }

  function renderLockOverlay() {
    if (document.getElementById('dpcorpPinOverlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'dpcorpPinOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(3,6,13,0.96);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,system-ui,sans-serif;color:#F3F5F8;';
    overlay.innerHTML = `
      <div style="width:100%;max-width:390px;background:#0A111F;border:1px solid rgba(0,242,254,0.35);border-radius:20px;padding:28px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.65);">
        <img src="/assets/logo-mark.webp" alt="DPCorp" style="width:56px;height:56px;border-radius:14px;border:1px solid rgba(0,242,254,0.4);margin:0 auto 12px;display:block;" />
        <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#00F2FE;letter-spacing:0.06em;margin-bottom:6px;">PROTEÇÃO LOCAL ATIVA (SHA-256)</div>
        <h2 style="font-size:1.25rem;font-weight:800;margin:0 0 8px;">Módulo Interno Bloqueado</h2>
        <p style="font-size:0.82rem;color:#94A3B8;margin:0 0 18px;line-height:1.5;">Digite seu PIN local para liberar os consoles DPCorp nesta sessão do navegador.</p>
        <form id="dpPinForm" style="display:flex;flex-direction:column;gap:10px;">
          <input id="dpPinInput" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" placeholder="Digite o PIN (4 a 8 dígitos)" required style="width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(0,242,254,0.35);background:#03060D;color:#F3F5F8;font-family:'JetBrains Mono',monospace;font-size:1.1rem;text-align:center;letter-spacing:0.25em;outline:none;" />
          <div id="dpPinErr" style="display:none;color:#FF2A5F;font-size:0.78rem;font-weight:700;">PIN incorreto. Tente novamente.</div>
          <button type="submit" style="width:100%;padding:12px;border-radius:12px;border:none;background:#00F2FE;color:#03060D;font-weight:800;font-size:0.9rem;cursor:pointer;">🔓 Desbloquear Sessão</button>
          <a href="/" style="display:block;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);color:#94A3B8;text-decoration:none;font-size:0.8rem;font-weight:600;">← Voltar ao Portal DPCorp</a>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    const input = overlay.querySelector('#dpPinInput');
    const err = overlay.querySelector('#dpPinErr');
    setTimeout(() => input.focus(), 40);
    overlay.querySelector('#dpPinForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      err.style.display = 'none';
      const entered = await hashPin(input.value);
      const expected = localStorage.getItem(HASH_KEY);
      if (entered === expected) {
        sessionStorage.setItem(UNLOCK_KEY, '1');
        overlay.remove();
      } else {
        err.style.display = 'block';
        input.value = '';
        input.focus();
      }
    });
  }

  window.DPCorpPinLock = { hasPin, isUnlocked, setPin, clearPin, lockNow };

  function boot() {
    if (hasPin() && !isUnlocked()) {
      renderLockOverlay();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
