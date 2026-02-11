import Big from "big.js";

/**
 * ZIS Constants & Strategy
 * Mendefinisikan harga acuan (Emas, Beras) dan logika Nisab dinamis.
 */

export type Location = "national" | "jakarta" | "jawa-barat";

// Harga acuan nasional (Default) - Bisa diupdate via API di masa depan
export const ZIS_PRICES = {
  national: {
    gold: new Big("1200000"), // Per gram
    rice: new Big("15000"),   // Per kg/liter
  },
  jakarta: {
    gold: new Big("1200000"),
    rice: new Big("17000"),   // Harga beras di Jakarta mungkin lebih tinggi
  },
  "jawa-barat": {
    gold: new Big("1200000"),
    rice: new Big("15000"),
  }
};

// Nisab Emas: 85 gram
const NISAB_GOLD_GRAMS = new Big("85");

/**
 * Mendapatkan nilai Nisab berdasarkan kategori dan lokasi secara dinamis.
 */
export function getNisab(category: "profession" | "gold" | "silver", location: Location = "national"): Big {
  const prices = ZIS_PRICES[location] || ZIS_PRICES.national;
  
  if (category === "profession") {
    // Nisab Profesi = 85gr Emas per tahun / 12 bulan
    // Menggunakan DP (Decimal Places) 0 untuk nominal uang agar aman
    const yearlyNisab = NISAB_GOLD_GRAMS.times(prices.gold);
    return yearlyNisab.div(12);
  }
  
  if (category === "gold") {
    return NISAB_GOLD_GRAMS;
  }

  return new Big(0);
}

export const ZIS_CONSTANTS = {
  nisabGold: NISAB_GOLD_GRAMS,
};