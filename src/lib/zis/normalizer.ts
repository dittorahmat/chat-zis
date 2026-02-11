import Big from "big.js";

/**
 * Multipliers for common Indonesian financial slang
 */
const MULTIPLIERS: Record<string, string> = {
  juta: "1000000",
  jt: "1000000",
  ribu: "1000",
  rb: "1000",
  k: "1000",
};

const MAX_LIMIT = new Big("999000000000000"); // 999 Trillion

/**
 * Intelligent Numeral Normalizer
 * Converts Indonesian slang like "1.5jt", "500rb", "10k" into clean numeric strings.
 * Handles Indonesian separators (dot for thousands, comma for decimal).
 */
export function normalizeSlang(input: string): string | null {
  if (!input || input.trim().length === 0) return null;

  try {
    // 1. Basic cleaning: lowercase and remove currency symbols
    let cleaned = input.toLowerCase().trim();
    cleaned = cleaned.replace(/(rp|idr|s|usd)/g, "").trim();

    // 2. Multiplier extraction
    let multiplier = new Big("1");
    let hasMultiplier = false;
    const suffixes = Object.keys(MULTIPLIERS).sort((a, b) => b.length - a.length);
    
    for (const s of suffixes) {
      if (cleaned.endsWith(s)) {
        multiplier = new Big(MULTIPLIERS[s]);
        cleaned = cleaned.substring(0, cleaned.length - s.length).trim();
        hasMultiplier = true;
        break;
      }
    }

    // 3. Numeric part extraction
    // Keep sign, digits, dots, and commas. Remove everything else (including extra spaces).
    let valStr = cleaned.replace(/[^-0-9.,]/g, "");
    
    // Remove leading/trailing non-digit noise (except minus sign at start)
    valStr = valStr.replace(/^[^0-9-]+/, "").replace(/[^0-9]+$/, "");

    if (!valStr) return null;

    // 4. Handle Separators (Indonesian Logic)
    // Rule: If both exist, dot=thousands, comma=decimal
    if (valStr.includes(",") && valStr.includes(".")) {
      valStr = valStr.replace(/\./g, "").replace(/,/g, ".");
    } 
    // Rule: If only comma exists, it's definitely a decimal in ID
    else if (valStr.includes(",")) {
      valStr = valStr.replace(/,/g, ".");
    } 
    // Rule: Ambiguous Dot
    else if (valStr.includes(".")) {
      const parts = valStr.split(".");
      const lastPart = parts[parts.length - 1];
      
      // If there's a multiplier (e.g., 1.5jt), the dot is likely a decimal
      if (hasMultiplier && parts.length === 2 && lastPart.length !== 3) {
        // Keep dot as decimal
      } 
      // If it looks like a thousand separator (ends in .XXX or has multiple dots)
      else if (parts.length > 2 || lastPart.length === 3) {
        valStr = valStr.replace(/\./g, "");
      }
      // Otherwise, keep as decimal (e.g., 1.5)
    }

    // 5. Final sanitization for Big.js
    const isNeg = valStr.startsWith("-");
    let digitsOnly = valStr.replace(/[^-0-9.]/g, "");
    
    // Only keep the FIRST dot found (as decimal)
    const dotIndex = digitsOnly.indexOf(".");
    if (dotIndex !== -1) {
      const before = digitsOnly.substring(0, dotIndex).replace(/\./g, "");
      const after = digitsOnly.substring(dotIndex + 1).replace(/\./g, "");
      digitsOnly = before + "." + after;
    }
    
    // Re-verify sign
    digitsOnly = digitsOnly.replace(/-/g, "");
    if (isNeg) digitsOnly = "-" + digitsOnly;

    if (!digitsOnly || digitsOnly === "." || digitsOnly === "-") return null;

    // 6. Calculate
    const result = new Big(digitsOnly).times(multiplier);

    // 7. Guards
    if (result.lt(0)) return null; // ZIS assets cannot be negative
    if (result.gt(MAX_LIMIT)) return null;

    return result.toString();
  } catch (error) {
    return null;
  }
}
