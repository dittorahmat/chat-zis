import { maskPIISync } from "./pii-masker";

/**
 * Secure Logger
 * Wrapper untuk console.log yang memastikan seluruh output telah disensor dari data PII.
 */

let isLogging = false;

export const secureLog = {
  info: (message: string, ...args: any[]) => {
    if (isLogging) return; // Recursion guard
    isLogging = true;
    try {
      console.log(`[INFO] ${maskPIISync(message)}`, ...args.map(a => typeof a === 'string' ? maskPIISync(a) : a));
    } finally {
      isLogging = false;
    }
  },
  error: (message: string, ...args: any[]) => {
    if (isLogging) return;
    isLogging = true;
    try {
      console.error(`[ERROR] ${maskPIISync(message)}`, ...args.map(a => typeof a === 'string' ? maskPIISync(a) : a));
    } finally {
      isLogging = false;
    }
  },
  warn: (message: string, ...args: any[]) => {
    if (isLogging) return;
    isLogging = true;
    try {
      console.warn(`[WARN] ${maskPIISync(message)}`, ...args.map(a => typeof a === 'string' ? maskPIISync(a) : a));
    } finally {
      isLogging = false;
    }
  }
};