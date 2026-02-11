import Big from "big.js";
import { getNisab, ZIS_PRICES, Location } from "./constants";

/**
 * Membulatkan angka ke atas ke ribuan terdekat (Ihtiyath).
 */
export function roundToThousands(value: Big): Big {
  if (value.lte(0)) return new Big(0);
  // div(1000) then round up, then times(1000)
  return value.div(1000).round(0, 3 /* ROUND_UP in Big.js */).times(1000);
}

export type ZakatResult = {
  isMandatory: boolean;
  rawAmount: string;
  roundedAmount: string;
  explanation: string;
  nextStep: "payment-intent" | "infaq-invitation" | "consultation";
};

/**
 * Kalkulator Zakat Profesi
 */
export function calculateProfessionZakat(
  income: string, 
  bonus: string = "0", 
  debt: string = "0",
  location: Location = "national"
): ZakatResult {
  const inc = new Big(income);
  const bns = new Big(bonus);
  const dbt = new Big(debt);
  
  const totalIncome = inc.plus(bns);
  const zakatBase = totalIncome.minus(dbt);
  const nisab = getNisab("profession", location);

  if (zakatBase.lte(0)) {
    return {
      isMandatory: false,
      rawAmount: "0",
      roundedAmount: "0",
      explanation: "Penghasilan bersih setelah dikurangi hutang tidak mencapai nilai positif.",
      nextStep: "infaq-invitation"
    };
  }

  if (zakatBase.gte(nisab)) {
    const rawZakat = zakatBase.times(0.025);
    const roundedZakat = roundToThousands(rawZakat);

    return {
      isMandatory: true,
      rawAmount: rawZakat.toFixed(2), // Keep 2 decimal for raw
      roundedAmount: roundedZakat.toString(),
      explanation: `Total Pendapatan (${totalIncome.toString()}) - Hutang Jatuh Tempo (${dbt.toString()}) = Dasar Zakat (${zakatBase.toString()}). Karena melebihi Nisab bulanan (${nisab.toFixed(0)}), maka wajib zakat 2.5%.`,
      nextStep: "payment-intent"
    };
  } else {
    return {
      isMandatory: false,
      rawAmount: "0",
      roundedAmount: "0",
      explanation: `Dasar Zakat Anda (${zakatBase.toString()}) belum mencapai Nisab bulanan (${nisab.toFixed(0)}).`,
      nextStep: "infaq-invitation"
    };
  }
}

/**
 * Kalkulator Zakat Fitrah
 * Berbasis jiwa x (Standard 2.5kg atau 3.5 Liter Beras).
 */
export function calculateFitrahZakat(personCount: number, location: Location = "national"): ZakatResult {
  const count = new Big(personCount);
  const prices = ZIS_PRICES[location] || ZIS_PRICES.national;
  
  // Standard BAZNAS: Setara 2.5kg beras. 
  // Kita gunakan ricePrice dari constants dikali 3 (untuk mengcover margin premium/biaya distribusi lazimnya 45rb)
  // Atau lebih akurat: Price * 2.5 (kg).
  const fitrahPerPersonRaw = prices.rice.times(2.5);
  // Namun untuk kemudahan di Indonesia sering dibulatkan ke angka psikologis (misal 45000)
  // Kita gunakan pembulatan ke atas ke ribuan terdekat untuk setiap jiwa.
  const fitrahPerPerson = roundToThousands(fitrahPerPersonRaw);
  const totalFitrah = count.times(fitrahPerPerson);

  return {
    isMandatory: true,
    rawAmount: totalFitrah.toString(),
    roundedAmount: totalFitrah.toString(),
    explanation: `Zakat Fitrah untuk ${personCount} jiwa. Per jiwa Rp ${fitrahPerPerson.toString()} (Setara 2.5kg beras harga Rp ${prices.rice.toString()}/kg).`,
    nextStep: "payment-intent"
  };
}