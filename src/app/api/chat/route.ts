import { streamText, StreamData } from "ai";
import { z } from "zod";
import { db } from "@/db";
import { tenants, tenantDocuments } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { aiModel, defaultGenerationConfig } from "@/lib/ai/config";
import { SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { maskPII } from "@/lib/security/pii-masker";
import { secureLog } from "@/lib/security/secure-logger";
import { calculateProfessionZakat, calculateFitrahZakat } from "@/lib/zis/calculator";
import { normalizeSlang } from "@/lib/zis/normalizer";

export async function POST(req: Request) {

  try {

    const { messages } = await req.json();

    

    // Get tenant slug from headers (injected by proxy.ts)

    const tenantSlug = req.headers.get("x-tenant-slug") || process.env.DEFAULT_INSTITUTION_SLUG || "baznas";



    // 1. Fetch Tenant and Active Documents

    const tenantData = await db.query.tenants.findFirst({

      where: eq(tenants.slug, tenantSlug),

    });



    const now = new Date();

    const activeDocs = tenantData ? await db.query.tenantDocuments.findMany({

      where: and(

        eq(tenantDocuments.tenantId, tenantData.id),

        eq(tenantDocuments.isActive, true)

      )

    }) : [];



    // Filter out expired documents (TTL check)

    const validDocs = activeDocs.filter(doc => {

      if (!doc.expirationTime) return true; // Assume permanent if no TTL

      return new Date(doc.expirationTime) > now;

    });



    // 2. Prepare Grounding Instructions & Source Map

    const sourceMap: Record<string, any> = {};

    let groundingPrefix = "";



    if (validDocs.length > 0) {

      validDocs.forEach((doc, index) => {

        sourceMap[String(index + 1)] = {

          name: doc.name,

          category: doc.category || "official",

          url: doc.googleFileUri

        };

      });



      const scriptures = validDocs.filter(d => d.category === "scripture");

      

      groundingPrefix = `

        Gunakan dokumen rujukan resmi yang terlampir sebagai sumber utama kebenaran Anda.

        

        ${scriptures.length > 0 ? `PENTING: Dokumen [${scriptures.map(s => s.name).join(", ")}] adalah kumpulan ayat suci/hadits. Berikan penghormatan khusus saat mengutipnya dan pastikan kutipan teksnya sangat akurat.` : ""}



        PENTING: Setiap kali Anda menyampaikan fakta, hukum, atau aturan dari dokumen, Anda WAJIB menyertakan kutipan.

        Format kutipan: [^ID] atau [^ID:Halaman]. Contoh: [^1] atau [^1:12].

        

        Daftar ID Dokumen:

        ${validDocs.map((d, i) => `${i + 1}: ${d.name} (${d.category === 'scripture' ? 'Dalil Syar\'i' : 'Resmi'})`).join("\n")}

        

        Jika jawaban tidak ada di rujukan, katakan "Wallahu A'lam".

      `.trim();

    }



    // 3. Masking PII pada riwayat pesan dengan guard per-pesan

    const maskedMessages = await Promise.all(

      messages.map(async (msg: any) => {

        try {

          return {

            ...msg,

            content: msg.role === "user" ? await maskPII(msg.content) : msg.content,

          };

        } catch (e) {

          secureLog.error("Masking failed for message, using original", e);

          return msg;

        }

      })

    );



    // Sanitize System Prompt too (best practice)

    const sanitizedSystem = await maskPII(`${SYSTEM_PROMPT}\n\n${groundingPrefix}`);



    secureLog.info(`Grounding chat for ${tenantSlug} with ${validDocs.length} valid docs`);



    const data = new StreamData();

    

    // Inject source map to client

    if (validDocs.length > 0) {

      data.append({ type: "source_map", map: sourceMap });

    }



    // 4. Panggil Gemini dengan Abort Signal support

    const result = await streamText({

      model: aiModel,

      system: sanitizedSystem,

      messages: maskedMessages,

      abortSignal: req.signal, // Crucial: Stop generation if client disconnects/stops

      ...defaultGenerationConfig,

      // @ts-ignore

      experimental_attachments: validDocs.map(doc => ({

        url: doc.googleFileUri,

        contentType: "application/pdf"

      })),


      tools: {
        extract_parameters: {
          description: "Ekstrak parameter finansial (angka, unit, tipe) dari percakapan user.",
          parameters: z.object({
            amount: z.string().describe("Nominal angka yang disebutkan user."),
            unit: z.enum(["rupiah", "gram"]).describe("Satuan angka."),
            type: z.string().describe("Kategori angka."),
            description: z.string().describe("Konteks singkat asal angka."),
          }),
          execute: async (args) => {
            const normalizedAmount = normalizeSlang(args.amount) || args.amount;
            const enrichedArgs = { ...args, amount: normalizedAmount };
            data.append({ tool: "extract_parameters", ...enrichedArgs });
            return { status: "success", data: enrichedArgs };
          },
        },
        calculate_zakat: {
          description: "Hitung zakat secara presisi berdasarkan parameter.",
          parameters: z.object({
            category: z.enum(["profesi", "fitrah"]).describe("Jenis zakat."),
            income: z.string().optional().describe("Pendapatan."),
            bonus: z.string().optional().describe("Bonus."),
            debt: z.string().optional().describe("Hutang."),
            personCount: z.number().optional().describe("Jumlah jiwa."),
          }),
          execute: async (args) => {
            const { category, income, bonus, debt, personCount } = args;
            let res;
            
            if (category === "profesi") {
              const cleanIncome = normalizeSlang(income || "0") || "0";
              const cleanBonus = normalizeSlang(bonus || "0") || "0";
              const cleanDebt = normalizeSlang(debt || "0") || "0";
              // Future: derive location from tenant settings
              res = calculateProfessionZakat(cleanIncome, cleanBonus, cleanDebt, "national");
            } else if (category === "fitrah") {
              res = calculateFitrahZakat(personCount || 1, "national");
            }

            if (res) {
              data.append({ tool: "calculate_zakat", ...res });
              return { status: "success", result: res };
            }
            return { status: "error", message: "Kalkulasi gagal" };
          },
        },
      },
      onFinish: () => {
        secureLog.info("Streaming finished successfully");
        data.close();
      },
    });

    return result.toDataStreamResponse({ data });

  } catch (error) {
    secureLog.error("Streaming API Error", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}