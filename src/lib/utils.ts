import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function createWaLink(phone: string, transactionId: string, amount: string, tenantName: string) {

  // Remove all non-numeric characters first

  let cleanPhone = phone.replace(/\D/g, "");

  

  // Normalize to 62 format

  if (cleanPhone.startsWith("0")) {

    cleanPhone = "62" + cleanPhone.substring(1);

  } else if (cleanPhone.startsWith("8")) {

    cleanPhone = "62" + cleanPhone;

  }

  

  const message = `Halo ${tenantName}, saya ingin konfirmasi transfer Zakat untuk ID Transaksi: *${transactionId}* sebesar *${amount}*. Mohon dicek. Terima kasih.`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

}
