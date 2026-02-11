import { db } from "./index";
import { tenants } from "./schema";
import { nanoid } from "nanoid";

async function main() {
  console.log("Seeding database...");

  try {
    // 1. Create Default Tenant: BAZNAS
    await db.insert(tenants).values({
      id: nanoid(),
      slug: "baznas",
      name: "BAZNAS Pusat",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/BAZNAS_Logo.png/1200px-BAZNAS_Logo.png", // Public logo
      primaryColor: "#059669", // Emerald 600
      secondaryColor: "#F5F5F4", // Stone 100
      accentColor: "#D97706", // Amber 600
      bankAccountInfo: JSON.stringify([
        { bankName: "BSI", accountNumber: "1234567890", holderName: "BAZNAS Pusat", category: "zakat" },
        { bankName: "Mandiri", accountNumber: "0987654321", holderName: "BAZNAS Pusat", category: "infaq" }
      ]),
      customGreeting: "Selamat datang di Layanan Konsultasi Zakat BAZNAS.",
      adabAgreementText: "Dengan ini saya berniat untuk berkonsultasi mengenai zakat secara jujur dan amanah.",
      adminPassword: "admin-baznas", // Simple password for MVP
      adminPhone: "081234567890",
      isActive: true,
    }).onConflictDoNothing();

    console.log("Seeding complete: BAZNAS tenant created.");
  } catch (error) {
    console.error("Seeding failed:", error);
  }
}

main();
