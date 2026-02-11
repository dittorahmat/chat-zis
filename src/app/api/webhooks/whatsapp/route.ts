import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { tenants, waSessions, tenantDocuments } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { nanoid } from "nanoid";
import { secureLog } from "@/lib/security/secure-logger";
import { generateText } from "ai";
import { aiModel, defaultGenerationConfig } from "@/lib/ai/config";
import { SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { maskPII } from "@/lib/security/pii-masker";

/**
 * Webhook Router: Pintu Masuk Pesan WhatsApp (Evolution API)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (body.event !== "messages.upsert") {
      return NextResponse.json({ status: "ignored" });
    }

    const messageData = body.data;
    const isFromMe = messageData.key.fromMe;
    const waNumber = messageData.key.remoteJid.split("@")[0];
    const text = messageData.message?.conversation || 
                 messageData.message?.extendedTextMessage?.text || 
                 messageData.message?.buttonsResponseMessage?.selectedButtonId;
    const instanceName = body.instance;

    if (isFromMe || !text) return NextResponse.json({ status: "ignored" });

    const tenant = await db.query.tenants.findFirst({
      where: eq(tenants.slug, instanceName),
    });

    if (!tenant) return NextResponse.json({ status: "error" }, { status: 404 });

    let session = await db.query.waSessions.findFirst({
      where: and(eq(waSessions.waNumber, waNumber), eq(waSessions.tenantId, tenant.id))
    });

    if (!session) {
      const newId = nanoid();
      await db.insert(waSessions).values({
        id: newId,
        waNumber,
        tenantId: tenant.id,
        lastMessage: text.substring(0, 200), // Store preview
        isAgreed: false,
      });
      session = { id: newId, waNumber, tenantId: tenant.id, isAgreed: false, lastMessage: text.substring(0, 200), contextJson: "{}", updatedAt: new Date().toISOString() };
    } else {
      // Update last message and timestamp
      await db.update(waSessions)
        .set({ 
          lastMessage: text.substring(0, 200),
          updatedAt: sql`CURRENT_TIMESTAMP` 
        })
        .where(eq(waSessions.id, session.id));
    }

    // Handle Akad Confirmation via Button
    if (text === "bismillah_mulai") {
      await db.update(waSessions).set({ isAgreed: true }).where(eq(waSessions.id, session.id));
      // @ts-ignore
      request.waitUntil(sendWhatsAppMessage(waNumber, instanceName, "Alhamdulillah, akad disetujui. Silakan sampaikan pertanyaan atau nominal harta yang ingin Bapak/Ibu konsultasikan."));
      return NextResponse.json({ status: "accepted" });
    }

    // Trigger AI Process
    // @ts-ignore
    request.waitUntil(processAIChat(waNumber, text, session, tenant));

    return NextResponse.json({ status: "received" });

  } catch (error) {
    secureLog.error("Webhook Router Error", error);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}

/**
 * Logika Background AI
 */
async function processAIChat(waNumber: string, text: string, session: any, tenant: any) {
  try {
    // 1. Typing Indicator
    await setTypingStatus(waNumber, tenant.slug, true);

    // 2. Check Akad
    if (!session.isAgreed) {
      await sendAkadButtons(waNumber, tenant);
      await setTypingStatus(waNumber, tenant.slug, false);
      return;
    }

    // 3. Fetch Knowledge Base
    const now = new Date();
    const activeDocs = await db.query.tenantDocuments.findMany({
      where: and(eq(tenantDocuments.tenantId, tenant.id), eq(tenantDocuments.isActive, true))
    });

    const validDocs = activeDocs.filter(doc => !doc.expirationTime || new Date(doc.expirationTime) > now);

    // 4. Gemini Interaction (Non-streaming for WA)
    const maskedInput = await maskPII(text);
    
    const { text: aiResponse } = await generateText({
      model: aiModel,
      system: `${SYSTEM_PROMPT}\n\nRUJUKAN LEMBAGA:\n${validDocs.map((d, i) => `${i+1}. ${d.name}`).join("\n")}`,
      prompt: maskedInput,
      ...defaultGenerationConfig,
    });

    // 5. Send Back to WA
    await sendWhatsAppMessage(waNumber, tenant.slug, aiResponse);
    await setTypingStatus(waNumber, tenant.slug, false);

  } catch (e) {
    console.error("Background AI failed", e);
    await sendWhatsAppMessage(waNumber, tenant.slug, "Mohon maaf, sistem sedang mengalami kendala teknis sejenak. Silakan coba beberapa saat lagi.");
  }
}

/**
 * Helper: Evolution API Callers
 */
async function setTypingStatus(number: string, instance: string, active: boolean) {
  await fetch(`${process.env.EVOLUTION_API_URL}/chat/retrivePresence/${instance}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "apikey": process.env.EVOLUTION_API_KEY || "" },
    body: JSON.stringify({ number, presence: active ? "composing" : "available" })
  });
}

async function sendWhatsAppMessage(number: string, instance: string, text: string) {
  await fetch(`${process.env.EVOLUTION_API_URL}/message/sendText/${instance}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "apikey": process.env.EVOLUTION_API_KEY || "" },
    body: JSON.stringify({ number, text, linkPreview: false })
  });
}

async function sendAkadButtons(number: string, tenant: any) {
  const greeting = tenant.customGreeting || "Assalamu'alaikum, saya asisten digital Anda.";
  const akad = tenant.adabAgreementText || "Mohon setujui akad agar berkah.";

  await fetch(`${process.env.EVOLUTION_API_URL}/message/sendButtons/${tenant.slug}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "apikey": process.env.EVOLUTION_API_KEY || "" },
    body: JSON.stringify({
      number,
      title: "Akad Konsultasi ZIS",
      description: `${greeting}\n\n"${akad}"`,
      footer: "Lembaga Zakat Terpercaya",
      buttons: [
        { buttonId: "bismillah_mulai", buttonText: { displayText: "Bismillah, Mulai" }, type: 1 }
      ]
    })
  });
}