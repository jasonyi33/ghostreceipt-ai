"use client";

import { useState } from "react";
import { ReceiptForm } from "@/components/receipt-form";
import { ReceiptPreview } from "@/components/receipt-preview";
import { ReceiptData } from "@/lib/types";
import { RotateCcw, Receipt } from "lucide-react";
import dynamic from "next/dynamic";

const PDFDownloadButton = dynamic(
  () =>
    import("./pdf-download-button").then((mod) => ({
      default: mod.PDFDownloadButton,
    })),
  { ssr: false }
);

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(amount: number) {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-receipt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Generation failed");
      }
      const data: ReceiptData = await res.json();
      setReceiptData(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate receipt."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleReset() {
    setReceiptData(null);
    setError(null);
  }

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Receipt className="h-8 w-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              GhostReceipt AI
            </h1>
          </div>
          <p className="text-gray-500">
            Enter an amount to generate a realistic receipt
          </p>
        </div>

        {!receiptData ? (
          <div>
            <ReceiptForm onSubmit={handleGenerate} isLoading={isLoading} />
            {error && (
              <div className="mt-4 max-w-md mx-auto p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center">
                {error}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <ReceiptPreview data={receiptData} />

            <div className="flex gap-3 justify-center">
              <PDFDownloadButton data={receiptData} />
              <button
                onClick={handleReset}
                className="flex items-center gap-2 bg-gray-200 text-gray-700 py-2.5 px-5 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                Generate Another
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
