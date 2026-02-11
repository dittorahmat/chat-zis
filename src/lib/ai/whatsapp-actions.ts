"use server";

import { revalidatePath } from "next/cache";

const EVOLUTION_URL = process.env.EVOLUTION_API_URL || "http://localhost:8080";
const API_KEY = process.env.EVOLUTION_API_KEY || "bmad_secret_key_123";

/**
 * Menghubungkan atau Membuat Instance Baru di Evolution API.
 */
export async function createWaInstance(instanceName: string) {
  try {
    const res = await fetch(`${EVOLUTION_URL}/instance/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": API_KEY,
      },
      body: JSON.stringify({
        instanceName,
        token: instanceName, // Kita gunakan slug sebagai token internal
        qrcode: true,
      }),
    });

    const data = await res.json();
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Mengambil QR Code mentah (base64) untuk ditampilkan di UI.
 */
export async function fetchWaQrCode(instanceName: string) {
  try {
    const res = await fetch(`${EVOLUTION_URL}/instance/connect/${instanceName}`, {
      method: "GET",
      headers: { "apikey": API_KEY },
    });

    const data = await res.json();
    // Evolution API biasanya mengembalikan { base64: "..." }
    return { success: true, qr: data.base64 || data.code };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Mengecek apakah WA sudah terhubung.
 */
export async function getWaConnectionStatus(instanceName: string) {
  try {
    const res = await fetch(`${EVOLUTION_URL}/instance/connectionState/${instanceName}`, {
      method: "GET",
      headers: { "apikey": API_KEY },
    });

    const data = await res.json();
    // data.instance.state can be 'open', 'connecting', 'close'
    return { success: true, state: data.instance.state };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Logout/Hapus Instance.
 */
export async function logoutWaInstance(instanceName: string) {
  try {
    await fetch(`${EVOLUTION_URL}/instance/logout/${instanceName}`, {
      method: "DELETE",
      headers: { "apikey": API_KEY },
    });
    revalidatePath(`/${instanceName}/admin`);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
