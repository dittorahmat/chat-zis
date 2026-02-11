import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { transactions } from "@/db/schema";
import { nanoid } from "nanoid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tenantId, slug, amount, category } = body;

    if (!tenantId || !amount || !category) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // Generate Custom ID: SLUG-YYYYMMDD-SHORTID
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const customId = `${slug.toUpperCase()}-${date}-${nanoid(8).toUpperCase()}`;

    await db.insert(transactions).values({
      id: customId,
      tenantId,
      amount,
      category,
      status: "pending",
    });

    return NextResponse.json({ success: true, transactionId: customId });

  } catch (error) {
    console.error("Failed to create transaction:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
