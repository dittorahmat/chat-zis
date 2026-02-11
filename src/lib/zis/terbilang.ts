import Big from "big.js";

/**
 * Utility untuk mengubah angka menjadi teks terbilang bahasa Indonesia.
 * Mendukung satuan Rupiah dan Gram.
 */

const KATA = ["", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"];

function penyebut(nilai: Big): string {
  const n = BigInt(nilai.toFixed(0));
  if (n < BigInt(12)) return KATA[Number(n)];
  if (n < BigInt(20)) return penyebut(new Big((n % BigInt(10)).toString())) + " Belas";
  if (n < BigInt(100)) return penyebut(new Big((n / BigInt(10)).toString())) + " Puluh " + penyebut(new Big((n % BigInt(10)).toString()));
  if (n < BigInt(200)) return "Seratus " + penyebut(new Big((n % BigInt(100)).toString()));
  if (n < BigInt(1000)) return penyebut(new Big((n / BigInt(100)).toString())) + " Ratus " + penyebut(new Big((n % BigInt(100)).toString()));
  if (n < BigInt(2000)) return "Seribu " + penyebut(new Big((n % BigInt(1000)).toString()));
  if (n < BigInt(1000000)) return penyebut(new Big((n / BigInt(1000)).toString())) + " Ribu " + penyebut(new Big((n % BigInt(1000)).toString()));
  if (n < BigInt(1000000000)) return penyebut(new Big((n / BigInt(1000000)).toString())) + " Juta " + penyebut(new Big((n % BigInt(1000000)).toString()));
  if (n < BigInt(1000000000000)) return penyebut(new Big((n / BigInt(1000000000)).toString())) + " Miliar " + penyebut(new Big((n % BigInt(1000000000)).toString()));
  if (n < BigInt(1000000000000000)) return penyebut(new Big((n / BigInt(1000000000000)).toString())) + " Triliun " + penyebut(new Big((n % BigInt(1000000000000)).toString()));
  return "";
}

export function toTerbilang(amount: string, unit: 'rupiah' | 'gram' = 'rupiah'): string {
  try {
    const bigAmount = new Big(amount);
    if (bigAmount.eq(0)) return "Nol " + (unit === 'rupiah' ? "Rupiah" : "Gram");

    const integerPart = bigAmount.round(0, Big.roundDown);
    let result = penyebut(integerPart).trim();

    // Sederhanakan spasi ganda
    result = result.replace(/\s+/g, " ");

    if (unit === 'rupiah') {
      return result + " Rupiah";
    } else {
      // Untuk gram, kita mungkin butuh desimal sederhana (misal: 0.5 gram)
      const decimalPart = bigAmount.minus(integerPart);
      if (decimalPart.gt(0)) {
        const decimalStr = decimalPart.toFixed(2).split(".")[1].replace(/0+$/, "");
        if (decimalStr) {
          result += " Koma " + decimalStr.split("").map(d => KATA[parseInt(d)] || "Nol").join(" ");
        }
      }
      return result + " Gram";
    }
  } catch (error) {
    return "";
  }
}
