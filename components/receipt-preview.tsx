"use client";

import { ReceiptData } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface ReceiptPreviewProps {
  data: ReceiptData;
}

export function ReceiptPreview({ data }: ReceiptPreviewProps) {
  return (
    <div className="w-[320px] mx-auto bg-[#fafaf5] shadow-lg rounded-sm p-6 font-mono text-[13px] text-gray-800 leading-relaxed">
      {/* Store Header */}
      <div className="text-center mb-1">
        <div className="text-lg font-bold tracking-wide">
          {data.storeName}
        </div>
        <div className="text-xs text-gray-600">{data.storeNumber}</div>
        <div className="text-xs text-gray-600">{data.storeAddress}</div>
        <div className="text-xs text-gray-600">{data.storePhone}</div>
      </div>

      <Divider />

      {/* Date/Time/Cashier */}
      <div className="text-xs text-gray-600 mb-1">
        <div className="flex justify-between">
          <span>{data.date}</span>
          <span>{data.time}</span>
        </div>
        <div>{data.cashier}</div>
      </div>

      <Divider />

      {/* Items */}
      <div className="space-y-1">
        {data.items.map((item, i) => (
          <div key={i}>
            <div className="flex justify-between">
              <span className="flex-1 pr-2 truncate">{item.name}</span>
              <span className="whitespace-nowrap">
                {formatCurrency(item.totalPrice)}
              </span>
            </div>
            {item.quantity > 1 && (
              <div className="text-xs text-gray-500 pl-2">
                {item.quantity} @ {formatCurrency(item.unitPrice)}
              </div>
            )}
          </div>
        ))}
      </div>

      <Divider />

      {/* Totals */}
      <div className="space-y-0.5">
        <div className="flex justify-between">
          <span>SUBTOTAL</span>
          <span>{formatCurrency(data.subtotal)}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-600">
          <span>TAX ({(data.taxRate * 100).toFixed(2)}%)</span>
          <span>{formatCurrency(data.taxAmount)}</span>
        </div>
        <div className="flex justify-between font-bold text-base mt-1 pt-1 border-t border-dashed border-gray-400">
          <span>TOTAL</span>
          <span>${formatCurrency(data.total)}</span>
        </div>
      </div>

      <Divider />

      {/* Payment */}
      <div className="text-xs">
        <div className="flex justify-between">
          <span>{data.paymentMethod}</span>
          {data.cardLastFour && <span>****{data.cardLastFour}</span>}
        </div>
        {data.authCode && (
          <div className="text-gray-500">AUTH: {data.authCode}</div>
        )}
      </div>

      <Divider />

      {/* Receipt Number */}
      <div className="text-center text-xs text-gray-500">
        {data.receiptNumber}
      </div>

      {/* Barcode placeholder */}
      <div className="text-center my-3">
        <div className="inline-block">
          {/* Simple barcode visual using CSS */}
          <div className="flex gap-[1px] justify-center h-10">
            {data.barcode.split("").map((digit, i) => (
              <div
                key={i}
                className="bg-gray-800"
                style={{
                  width: parseInt(digit) % 2 === 0 ? "2px" : "1px",
                }}
              />
            ))}
          </div>
          <div className="text-[10px] text-gray-500 mt-0.5 tracking-widest">
            {data.barcode}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500">
        {data.footerMessage}
      </div>

      {/* Torn edge effect */}
      <div className="mt-4 -mx-6 -mb-6 h-4 bg-[#fafaf5]"
        style={{
          maskImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='16'%3E%3Cpath d='M0,0 Q8,16 16,0 Q24,16 32,0 Q40,16 48,0 Q56,16 64,0 Q72,16 80,0 Q88,16 96,0 Q104,16 112,0 Q120,16 128,0 Q136,16 144,0 Q152,16 160,0 Q168,16 176,0 Q184,16 192,0 Q200,16 208,0 Q216,16 224,0 Q232,16 240,0 Q248,16 256,0 Q264,16 272,0 Q280,16 288,0 Q296,16 304,0 Q312,16 320,0' fill='white'/%3E%3C/svg%3E\")",
          WebkitMaskImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='16'%3E%3Cpath d='M0,0 Q8,16 16,0 Q24,16 32,0 Q40,16 48,0 Q56,16 64,0 Q72,16 80,0 Q88,16 96,0 Q104,16 112,0 Q120,16 128,0 Q136,16 144,0 Q152,16 160,0 Q168,16 176,0 Q184,16 192,0 Q200,16 208,0 Q216,16 224,0 Q232,16 240,0 Q248,16 256,0 Q264,16 272,0 Q280,16 288,0 Q296,16 304,0 Q312,16 320,0' fill='white'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}

function Divider() {
  return (
    <div className="border-t border-dashed border-gray-400 my-2" />
  );
}
