import { describe, it, expect } from "vitest";
import { calculateProfessionZakat, calculateFitrahZakat, roundToThousands } from "./calculator";
import { getNisab, ZIS_PRICES } from "./constants";
import Big from "big.js";

describe("Safe-Math Zakat Calculator", () => {
  describe("Nisab Strategy", () => {
    it("should use correct monthly profession nisab", () => {
      // 85 gram * 1.2jt / 12 = 8.5jt per bulan
      const expectedNisab = new Big("85").times("1200000").div(12);
      const actualNisab = getNisab("profession", "national");
      expect(actualNisab.eq(expectedNisab)).toBe(true);
    });
  });

  describe("Profession Zakat Logic", () => {
    it("should calculate 2.5% correctly for high income", () => {
      // Gaji 10jt, Nisab 8.5jt -> Wajib
      // 10jt * 2.5% = 250rb
      const result = calculateProfessionZakat("10000000");
      expect(result.isMandatory).toBe(true);
      expect(result.rawAmount).toBe("250000.00");
      expect(result.roundedAmount).toBe("250000");
    });

    it("should deduct debt before calculation", () => {
      // Gaji 10jt, Hutang 2jt -> Net 8jt
      // Nisab 8.5jt -> Net < Nisab -> Tidak Wajib
      const result = calculateProfessionZakat("10000000", "0", "2000000");
      expect(result.isMandatory).toBe(false);
      expect(result.nextStep).toBe("infaq-invitation");
    });

    it("should handle rounding (Ihtiyath)", () => {
      // Gaji 12.345.678 -> Wajib
      // Zakat = 308.641,95
      // Rounded = 309.000
      const result = calculateProfessionZakat("12345678");
      expect(result.rawAmount).toBe("308641.95");
      expect(result.roundedAmount).toBe("309000");
    });
  });

  describe("Fitrah Zakat Logic", () => {
    it("should calculate for multiple persons", () => {
      // National price: 15000. 15000 * 2.5 = 37500. Rounded = 38000.
      // 4 orang * 38000 = 152000
      const result = calculateFitrahZakat(4);
      expect(result.roundedAmount).toBe("152000");
    });
  });

  describe("Edge Cases", () => {
    it("should return 0 for negative net income", () => {
      const result = calculateProfessionZakat("5000000", "0", "10000000"); // Hutang > Gaji
      expect(result.isMandatory).toBe(false);
      expect(result.rawAmount).toBe("0");
    });
  });
});