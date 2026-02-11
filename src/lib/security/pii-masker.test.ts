import { describe, it, expect } from "vitest";
import { maskPIISync } from "./pii-masker";

describe("PII Masker Logic", () => {
  it("should mask Indonesian phone numbers", () => {
    const input = "Hubungi saya di 08123456789 atau +62811223344";
    const result = maskPIISync(input);
    expect(result).toContain("[USER_PHONE]");
    expect(result).not.toContain("08123456789");
  });

  it("should mask emails", () => {
    const input = "Email saya ditto@example.com";
    expect(maskPIISync(input)).toBe("Email saya [USER_EMAIL]");
  });

  it("should NOT mask currency nominals", () => {
    const input = "Saya mau zakat Rp 10000000";
    expect(maskPIISync(input)).toBe("Saya mau zakat Rp 10000000");
  });

  it("should mask bank accounts when NO currency prefix is present", () => {
    const input = "Rekening saya 123456789012";
    expect(maskPIISync(input)).toBe("Rekening saya [BANK_ACCOUNT]");
  });

  it("should mask names after keywords", () => {
    const input = "Halo, nama saya Ditto Prasetyo";
    expect(maskPIISync(input)).toBe("Halo, nama saya [USER_NAME]");
  });

  it("should handle non-greedy matching correctly", () => {
    const input = "HP saya 0812345678 dan email d@x.com";
    const result = maskPIISync(input);
    expect(result).toBe("HP saya [USER_PHONE] dan email [USER_EMAIL]");
  });
});
