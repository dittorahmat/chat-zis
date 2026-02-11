import { useCallback } from "react";
import { sessionMapping } from "@/lib/security/session-mapping";

/**
 * useUnmask Hook
 * Digunakan oleh komponen UI untuk menukar placeholder bot kembali menjadi data asli user.
 */
export function useUnmask() {
  const unmaskText = useCallback((text: string) => {
    if (!text) return text;

    let unmasked = text;
    
    // Pola placeholder yang kita dukung
    const placeholders = ["[USER_NAME]", "[USER_PHONE]", "[USER_EMAIL]", "[BANK_ACCOUNT]"];

    placeholders.forEach(p => {
      const original = sessionMapping.get(p);
      if (original) {
        unmasked = unmasked.replaceAll(p, original);
      }
    });

    return unmasked;
  }, []);

  return { unmaskText };
}
