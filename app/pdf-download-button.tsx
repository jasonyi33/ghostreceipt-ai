"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { ReceiptPDF } from "@/components/receipt-pdf";
import { ReceiptData } from "@/lib/types";
import { Download, Loader2 } from "lucide-react";

interface PDFDownloadButtonProps {
  data: ReceiptData;
}

export function PDFDownloadButton({ data }: PDFDownloadButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  async function handleDownload() {
    setIsGenerating(true);
    try {
      const blob = await pdf(<ReceiptPDF data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `receipt-${data.receiptNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={isGenerating}
      className="flex items-center gap-2 bg-indigo-600 text-white py-2.5 px-5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
    >
      {isGenerating ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      Download PDF
    </button>
  );
}
