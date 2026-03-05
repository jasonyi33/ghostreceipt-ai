import { NextRequest, NextResponse } from "next/server";
import { generateReceipt } from "@/lib/claude";
import { z } from "zod";

const requestSchema = z.object({
  amount: z.number().positive().max(10000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount } = requestSchema.parse(body);

    const receiptData = await generateReceipt(amount);

    // Force-correct total if Claude's math is slightly off
    if (Math.abs(receiptData.total - amount) > 0.01) {
      receiptData.total = amount;
    }

    return NextResponse.json(receiptData);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input. Amount must be a positive number up to $10,000." },
        { status: 400 }
      );
    }
    console.error("Receipt generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate receipt. Please try again." },
      { status: 500 }
    );
  }
}
