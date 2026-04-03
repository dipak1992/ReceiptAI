"use client";

import { TaxDeduction, CATEGORY_CONFIG } from "@/lib/types";
import { ShieldCheck, Lightbulb } from "lucide-react";

interface DeductionsPanelProps {
  deductions: TaxDeduction[];
}

export default function DeductionsPanel({ deductions }: DeductionsPanelProps) {
  if (deductions.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <ShieldCheck size={40} className="mx-auto text-[var(--text-secondary)] mb-3" />
        <p className="text-[var(--text-secondary)]">
          Deductions will appear here as you scan receipts.
        </p>
      </div>
    );
  }

  const totalDeductible = deductions.reduce(
    (sum, d) => sum + d.deductibleAmount,
    0
  );

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-[var(--border-color)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[var(--accent-green)]" size={22} />
          <h3 className="text-lg font-bold">Tax Deductions Found</h3>
        </div>
        <div className="text-right">
          <p className="text-sm text-[var(--text-secondary)]">Total Deductible</p>
          <p className="text-xl font-bold text-[var(--accent-green)]">
            ${totalDeductible.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <div className="divide-y divide-[var(--border-color)]">
        {deductions.map((d) => {
          const cat = CATEGORY_CONFIG[d.category];
          return (
            <div key={d.category} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{cat.icon}</span>
                  <div>
                    <p className="font-semibold">{cat.label}</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {d.deductionType}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[var(--accent-green)]">
                    ${d.deductibleAmount.toFixed(2)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    of ${d.totalAmount.toFixed(2)}
                  </p>
                </div>
              </div>
              {/* Deduction Progress Bar */}
              <div className="w-full h-2 rounded-full bg-[var(--bg-secondary)]">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: `${(d.deductibleAmount / d.totalAmount) * 100}%`,
                    background: cat.color,
                  }}
                />
              </div>
              {/* Tip */}
              <div className="flex items-start gap-2 p-2 rounded-lg bg-[var(--bg-secondary)]">
                <Lightbulb size={14} className="text-[var(--accent-orange)] mt-0.5 shrink-0" />
                <p className="text-xs text-[var(--text-secondary)]">{d.tip}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
