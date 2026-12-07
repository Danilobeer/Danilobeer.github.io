window.DPCORP_TOTAL_ASSETS = 31;
/**
 * DPCorp Zero-Trust Vault & Internal Hub (v1.0.0-ZTVH)
 * Módulo Criptográfico do Cliente (AES-256-GCM + PBKDF2 600k + SHA-256)
 * & Guardião de Sessão In-Memory com timeout automático MONITORING_CLOSED.
 * Regime: Código Proprietário Fechado · Zero-Retention de Segredos em Plain-Text
 */

export class VaultCryptoGuard {
  constructor(timeoutMs = 15 * 60 * 1000) {
    this.cryptoEngine = window.crypto.subtle;
    this.sessionKey = null;
    this.inactivityTimer = null;
    this.INACTIVITY_TIMEOUT_MS = timeoutMs;
    this.LOCK_STATE = 'MONITORING_CLOSED';
  }

  /**
   * Deriva chave simétrica AES-256-GCM a partir da Master Passphrase via PBKDF2 (600.000 iterações).
   */
  async deriveMasterKey(passphrase, salt) {
    const encoder = new TextEncoder();
    const keyMaterial = await this.cryptoEngine.importKey(
      'raw',
      encoder.encode(passphrase),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );

    this.sessionKey = await this.cryptoEngine.deriveKey(
      {
        name: 'PBKDF2',
        salt,
        iterations: 600000,
        hash: 'SHA-256'
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );

    this.LOCK_STATE = 'ACTIVE_SECURE';
    this.resetInactivityTimer();
    return this.sessionKey;
  }

  /**
   * Criptografa texto puro com AES-256-GCM e IV aleatório de 96 bits.
   */
  async encryptSecret(plainText) {
    this.assertSessionActive();
    const encoder = new TextEncoder();
    const iv = window.crypto.getRandomValues(new Uint8Array(12));

    const encryptedBuffer = await this.cryptoEngine.encrypt(
      { name: 'AES-GCM', iv },
      this.sessionKey,
      encoder.encode(plainText)
    );

    this.resetInactivityTimer();
    return {
      cipherText: this.arrayBufferToBase64(encryptedBuffer),
      iv: this.arrayBufferToBase64(iv)
    };
  }

  /**
   * Descriptografa payload AES-256-GCM exclusivamente em memória RAM.
   */
  async decryptSecret(cipherTextBase64, ivBase64) {
    this.assertSessionActive();
    const cipherText = this.base64ToArrayBuffer(cipherTextBase64);
    const iv = this.base64ToArrayBuffer(ivBase64);

    const decryptedBuffer = await this.cryptoEngine.decrypt(
      { name: 'AES-GCM', iv },
      this.sessionKey,
      cipherText
    );

    this.resetInactivityTimer();
    return new TextDecoder().decode(decryptedBuffer);
  }

  /**
   * Calcula hash SHA-256 hexadecimal de um ArrayBuffer para validação de integridade de builds.
   */
  async computeSHA256(fileBuffer) {
    const hashBuffer = await this.cryptoEngine.digest('SHA-256', fileBuffer);
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  /**
   * Purga imediatamente chaves em RAM e transita para MONITORING_CLOSED.
   */
  purgeSessionInMemory() {
    this.sessionKey = null;
    this.LOCK_STATE = 'MONITORING_CLOSED';
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    window.dispatchEvent(new CustomEvent('vault-auto-locked', { detail: { state: this.LOCK_STATE } }));
  }

  resetInactivityTimer() {
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    this.inactivityTimer = setTimeout(() => {
      this.purgeSessionInMemory();
    }, this.INACTIVITY_TIMEOUT_MS);
  }

  assertSessionActive() {
    if (!this.sessionKey || this.LOCK_STATE !== 'ACTIVE_SECURE') {
      throw new Error('Sessão inválida ou expirada. Estado atual: MONITORING_CLOSED.');
    }
  }

  arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return window.btoa(binary);
  }

  base64ToArrayBuffer(base64) {
    const binaryString = window.atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes.buffer;
  }
}
