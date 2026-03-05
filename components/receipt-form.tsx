"use client";

import { useState } from "react";
import { DollarSign, Loader2 } from "lucide-react";

interface ReceiptFormProps {
  onSubmit: (amount: number) => void;
  isLoading: boolean;
}

export function ReceiptForm({ onSubmit, isLoading }: ReceiptFormProps) {
  const [amount, setAmount] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!isNaN(parsed) && parsed > 0 && parsed <= 10000) {
      onSubmit(parsed);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <label
        htmlFor="amount"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Receipt Amount
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <DollarSign className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0.01"
          max="10000"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
          disabled={isLoading}
          required
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !amount || parseFloat(amount) <= 0}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating...
          </>
        ) : (
          "Generate Receipt"
        )}
      </button>
    </form>
  );
}
