/**
 * PII Masker Utility
 * Menggunakan regex non-greedy untuk mensensor data sensitif sebelum dikirim ke AI.
 * Dilengkapi dengan logika peka konteks untuk menghindari kesalahan sensor nominal uang.
 */

const PATTERNS = {
  // Nomor HP Indonesia: +62, 62, 08. 
  // Word boundary di akhir untuk memastikan tidak menangkap angka parsial
  phone: /(?:\+62|62|08)[0-9]{7,12}\b/g,
  
  // Email standar
  email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
  
  // Nomor Rekening (10-16 digit angka berurutan)
  // Negative lookbehind untuk memastikan tidak ada simbol mata uang di depannya
  bankAccount: /(?<!(Rp|IDR|S|USD|\$)\s?)\b[0-9]{10,16}\b/g,
  
  // Nama: Mendukung multi-kata kapital setelah keyword
  nameKeyword: /(?<=(nama saya|panggil saya|saya)\s)([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)/g,
};

/**
 * Mensensor PII dalam teks secara asinkron untuk menjaga performa.
 */
export async function maskPII(text: string): Promise<string> {
  if (!text || text.length < 5) return text;

  return new Promise((resolve) => {
    let masked = text;

    masked = masked.replace(PATTERNS.phone, "[USER_PHONE]");
    masked = masked.replace(PATTERNS.email, "[USER_EMAIL]");
    masked = masked.replace(PATTERNS.bankAccount, "[BANK_ACCOUNT]");
    masked = masked.replace(PATTERNS.nameKeyword, "[USER_NAME]");

    resolve(masked);
  });
}

/**
 * Versi sinkron untuk penggunaan cepat jika diperlukan (misal di logger)
 */
export function maskPIISync(text: string): string {
  if (!text || text.length < 5) return text;
  
  return text
    .replace(PATTERNS.phone, "[USER_PHONE]")
    .replace(PATTERNS.email, "[USER_EMAIL]")
    .replace(PATTERNS.bankAccount, "[BANK_ACCOUNT]")
    .replace(PATTERNS.nameKeyword, "[USER_NAME]");
}