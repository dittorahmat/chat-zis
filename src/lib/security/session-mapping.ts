/**
 * Session Mapping Utility
 * Menyimpan data asli muzakki di sessionStorage untuk kebutuhan Reverse Masking.
 * Menggunakan kunci sesi yang stabil selama tab terbuka.
 */

const STORAGE_PREFIX = "zis_pii_";

// Gunakan key yang stabil per session agar store dan get sinkron
const getSessionKey = () => {
  if (typeof window === 'undefined') return '';
  let key = sessionStorage.getItem('zis_session_encryption_key');
  if (!key) {
    key = Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('zis_session_encryption_key', key);
  }
  return key;
};

/**
 * Enkripsi ringan (XOR) untuk melindungi data dari inspeksi mata telanjang di storage
 */
const xorCipher = (text: string, key: string) => {
  return text.split('').map((char, i) => 
    String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length))
  ).join('');
};

export const sessionMapping = {
  /**
   * Menyimpan data asli muzakki berdasarkan placeholder.
   * Dipanggil di sisi klien saat user mengirim pesan.
   */
  storeFromText: (text: string) => {
    if (typeof window === 'undefined') return;
    
    // Pola yang sama dengan masker tapi tanpa placeholder
    const phone = /\b(?:\+62|62|08)[0-9]{7,12}\b/g;
    const email = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const nameKeyword = /(?<=(nama saya|panggil saya|saya)\s)([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)/g;

    const key = getSessionKey();

    const storeMatch = (match: string, placeholder: string) => {
      const encrypted = btoa(xorCipher(match, key));
      sessionStorage.setItem(`${STORAGE_PREFIX}${placeholder}`, encrypted);
    };

    const phoneMatch = text.match(phone);
    if (phoneMatch) storeMatch(phoneMatch[0], "[USER_PHONE]");

    const emailMatch = text.match(email);
    if (emailMatch) storeMatch(emailMatch[0], "[USER_EMAIL]");

    const nameMatch = text.match(nameKeyword);
    if (nameMatch) storeMatch(nameMatch[0], "[USER_NAME]");
  },

  /**
   * Mengambil data asli berdasarkan placeholder
   */
  get: (placeholder: string): string | null => {
    if (typeof window === 'undefined') return null;
    const key = getSessionKey();
    const stored = sessionStorage.getItem(`${STORAGE_PREFIX}${placeholder}`);
    if (!stored) return null;
    
    try {
      const decrypted = xorCipher(atob(stored), key);
      return decrypted;
    } catch {
      return null;
    }
  }
};