import Anthropic from "@anthropic-ai/sdk";
import { ReceiptData } from "./types";

const client = new Anthropic();

export async function generateReceipt(amount: number): Promise<ReceiptData> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    system: `You are a receipt data generator. You produce realistic receipt data as JSON.

Rules:
- The total MUST equal exactly $${amount.toFixed(2)}.
- Choose a realistic store (grocery, convenience, pharmacy, restaurant, coffee shop, hardware store, etc.) — vary it each time.
- Generate between 2-8 line items with realistic product names and prices for that type of store.
- Items quantities * unitPrice must equal each item's totalPrice.
- All item totalPrices must sum to the subtotal.
- Subtotal + taxAmount = total. Tax rate should be between 5-10%.
- Use a realistic US address, phone number, and store number.
- Generate a realistic date within the last 30 days and a plausible time of day.
- Payment method should be one of: VISA, MASTERCARD, AMEX, DEBIT, or CASH.
- If CASH, cardLastFour should be empty and authCode should be empty.
- Include a realistic receipt/transaction number and cashier/lane info.
- barcode should be a 12-digit numeric string.
- Include a short, realistic footer message (e.g., "THANK YOU FOR SHOPPING WITH US!").
- Return ONLY valid JSON matching this exact schema, no markdown fences, no explanation:
{
  "storeName": string,
  "storeNumber": string,
  "storeAddress": string,
  "storePhone": string,
  "items": [{ "name": string, "quantity": number, "unitPrice": number, "totalPrice": number }],
  "subtotal": number,
  "taxRate": number,
  "taxAmount": number,
  "total": number,
  "paymentMethod": string,
  "cardLastFour": string,
  "authCode": string,
  "date": string,
  "time": string,
  "receiptNumber": string,
  "cashier": string,
  "barcode": string,
  "footerMessage": string
}`,
    messages: [
      {
        role: "user",
        content: `Generate a realistic receipt with a total of exactly $${amount.toFixed(2)}.`,
      },
    ],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";
  return JSON.parse(text) as ReceiptData;
}
