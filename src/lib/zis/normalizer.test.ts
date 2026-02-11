import { describe, it, expect } from "vitest";
import { normalizeSlang } from "./normalizer";

describe("Intelligent Numeral Normalizer", () => {
  describe("Basic Conversions", () => {
    it("should convert simple million slang", () => {
      expect(normalizeSlang("1.5jt")).toBe("1500000");
      expect(normalizeSlang("1,5juta")).toBe("1500000");
      expect(normalizeSlang("10jt")).toBe("10000000");
    });

    it("should convert thousand slang", () => {
      expect(normalizeSlang("500rb")).toBe("500000");
      expect(normalizeSlang("10ribu")).toBe("10000");
      expect(normalizeSlang("100k")).toBe("100000");
    });

    it("should handle optional spaces", () => {
      expect(normalizeSlang("1.5 jt")).toBe("1500000");
      expect(normalizeSlang("100 k")).toBe("100000");
    });
  });

  describe("Indonesian Separators", () => {
    it("should handle dot as thousand and comma as decimal", () => {
      expect(normalizeSlang("Rp 1.000.500,50")).toBe("1000500.5");
    });

    it("should handle comma only as decimal", () => {
      expect(normalizeSlang("1,5")).toBe("1.5");
    });

    it("should handle dot only correctly (ambiguity check)", () => {
      expect(normalizeSlang("1.000")).toBe("1000");
      expect(normalizeSlang("1.5")).toBe("1.5");
      expect(normalizeSlang("1.500")).toBe("1500");
      expect(normalizeSlang("1.50")).toBe("1.5"); // Decimal in ID
    });
  });

  describe("Edge Cases & Typos", () => {
    it("should be case insensitive", () => {
      expect(normalizeSlang("1.5JT")).toBe("1500000");
      expect(normalizeSlang("500RB")).toBe("500000");
    });

    it("should handle messy input", () => {
      expect(normalizeSlang("Rp,, 1.5  jt")).toBe("1500000");
    });

    it("should handle extremely small decimals with precision", () => {
      expect(normalizeSlang("0.0001jt")).toBe("100");
    });

    it("should handle zero and below-one values", () => {
      expect(normalizeSlang("0.5jt")).toBe("500000");
      expect(normalizeSlang("0")).toBe("0");
    });
  });

  describe("Security Guards", () => {
    it("should return null for negative numbers", () => {
      expect(normalizeSlang("-1jt")).toBe(null);
    });

    it("should return null for overflow (>999T)", () => {
      expect(normalizeSlang("999000000jt")).not.toBe(null); 
      expect(normalizeSlang("1000000000jt")).toBe(null); // 1000 Trillion
    });

    it("should handle near-limit extreme values", () => {
      expect(normalizeSlang("998999999999999")).not.toBe(null);
    });

    it("should return null for non-numeric junk", () => {
      expect(normalizeSlang("abc")).toBe(null);
      expect(normalizeSlang(" ")).toBe(null);
    });
  });
});