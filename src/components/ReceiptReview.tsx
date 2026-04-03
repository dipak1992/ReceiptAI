"use client";

import { ParsedReceipt, CATEGORY_CONFIG, ExpenseCategory } from "@/lib/types";
import { useState } from "react";
import { Check, Edit2, X, Sparkles, ShieldCheck } from "lucide-react";

interface ReceiptReviewProps {
  receipt: ParsedReceipt;
  onConfirm: (receipt: ParsedReceipt) => void;
  onCancel: () => void;
}

export default function ReceiptReview({
  receipt,
  onConfirm,
  onCancel,
}: ReceiptReviewProps) {
  const [edited, setEdited] = useState<ParsedReceipt>({ ...receipt });

  const categoryInfo = CATEGORY_CONFIG[edited.category];

  return (
    <div className="glass-card rounded-2xl p-6 slide-up glow-green">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Sparkles className="text-[var(--accent-green)]" size={22} />
          <h3 className="text-lg font-bold">AI Parsed Receipt</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-[var(--accent-green-dim)] text-[var(--accent-green)]">
            {Math.round(receipt.confidence * 100)}% confidence
          </span>
        </div>
        <button
          onClick={onCancel}
          className="text-[var(--text-secondary)] hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Merchant */}
        <div>
          <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
            Merchant
          </label>
          <input
            value={edited.merchant}
            onChange={(e) => setEdited({ ...edited, merchant: e.target.value })}
            className="w-full mt-1 px-3 py-2 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] text-white focus:border-[var(--accent-green)] focus:outline-none"
          />
        </div>

        {/* Amount */}
        <div>
          <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
            Amount
          </label>
          <div className="relative mt-1">
            <span className="absolute left-3 top-2.5 text-[var(--text-secondary)]">
              $
            </span>
            <input
              type="number"
              step="0.01"
              value={edited.amount}
              onChange={(e) =>
                setEdited({ ...edited, amount: parseFloat(e.target.value) || 0 })
              }
              className="w-full pl-7 pr-3 py-2 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] text-white focus:border-[var(--accent-green)] focus:outline-none"
            />
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
            Date
          </label>
          <input
            type="date"
            value={edited.date}
            onChange={(e) => setEdited({ ...edited, date: e.target.value })}
            className="w-full mt-1 px-3 py-2 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] text-white focus:border-[var(--accent-green)] focus:outline-none"
          />
        </div>

        {/* Category */}
        <div>
          <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
            Category
          </label>
          <select
            value={edited.category}
            onChange={(e) =>
              setEdited({ ...edited, category: e.target.value as ExpenseCategory })
            }
            className="w-full mt-1 px-3 py-2 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] text-white focus:border-[var(--accent-green)] focus:outline-none"
          >
            {Object.entries(CATEGORY_CONFIG).map(([key, val]) => (
              <option key={key} value={key}>
                {val.icon} {val.label}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
            Description
          </label>
          <input
            value={edited.description}
            onChange={(e) =>
              setEdited({ ...edited, description: e.target.value })
            }
            className="w-full mt-1 px-3 py-2 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] text-white focus:border-[var(--accent-green)] focus:outline-none"
          />
        </div>
      </div>

      {/* Tax Deduction Badge */}
      {edited.taxDeductible && (
        <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-green-900/20 border border-green-800/30">
          <ShieldCheck className="text-[var(--accent-green)] shrink-0" size={20} />
          <div>
            <p className="text-sm font-medium text-[var(--accent-green)]">
              💰 Tax Deductible — {edited.deductionType}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              {edited.deductionPercentage}% deductible · Est. savings: $
              {(
                edited.amount *
                ((edited.deductionPercentage ?? 100) / 100) *
                0.25
              ).toFixed(2)}
            </p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={() => onConfirm(edited)}
          className="flex items-center gap-2 px-6 py-3 bg-[var(--accent-green)] text-black font-semibold rounded-xl hover:opacity-90 transition-opacity"
        >
          <Check size={18} />
          Save Receipt
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-6 py-3 bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-medium rounded-xl hover:text-white transition-colors"
        >
          Discard
        </button>
      </div>
    </div>
  );
}
