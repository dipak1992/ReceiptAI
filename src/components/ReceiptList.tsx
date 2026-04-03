"use client";

import { Receipt, CATEGORY_CONFIG } from "@/lib/types";
import { Trash2, ShieldCheck } from "lucide-react";

interface ReceiptListProps {
  receipts: Receipt[];
  onDelete: (id: string) => void;
}

export default function ReceiptList({ receipts, onDelete }: ReceiptListProps) {
  if (receipts.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center">
        <p className="text-[var(--text-secondary)] text-lg">
          No receipts yet. Upload your first receipt above!
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-[var(--border-color)]">
        <h3 className="text-lg font-bold">Recent Receipts</h3>
      </div>
      <div className="divide-y divide-[var(--border-color)]">
        {receipts.map((receipt) => {
          const cat = CATEGORY_CONFIG[receipt.category];
          return (
            <div
              key={receipt.id}
              className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors"
            >
              {/* Category Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                style={{ background: cat.color + "15" }}
              >
                {cat.icon}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold truncate">{receipt.merchant}</p>
                  {receipt.taxDeductible && (
                    <ShieldCheck
                      size={14}
                      className="text-[var(--accent-green)] shrink-0"
                    />
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {receipt.description}
                </p>
              </div>

              {/* Category Badge */}
              <span
                className="hidden sm:inline-flex text-xs px-2 py-1 rounded-lg font-medium shrink-0"
                style={{
                  background: cat.color + "15",
                  color: cat.color,
                }}
              >
                {cat.label}
              </span>

              {/* Amount */}
              <div className="text-right shrink-0">
                <p className="font-bold">
                  ${receipt.amount.toFixed(2)}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {receipt.date}
                </p>
              </div>

              {/* Delete */}
              <button
                onClick={() => onDelete(receipt.id)}
                className="text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors shrink-0"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
