"use client";

import { DashboardStats } from "@/lib/types";
import {
  DollarSign,
  Receipt,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

interface StatsCardsProps {
  stats: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: "Total Expenses",
      value: `$${stats.totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "var(--accent-blue)",
      bgColor: "rgba(79, 140, 255, 0.1)",
    },
    {
      label: "Receipts Scanned",
      value: stats.receiptCount.toString(),
      icon: Receipt,
      color: "var(--accent-purple)",
      bgColor: "rgba(168, 85, 247, 0.1)",
    },
    {
      label: "Total Deductions",
      value: `$${stats.totalDeductions.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: TrendingDown,
      color: "var(--accent-green)",
      bgColor: "var(--accent-green-dim)",
    },
    {
      label: "Est. Tax Savings",
      value: `$${stats.savingsEstimate.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: PiggyBank,
      color: "var(--accent-orange)",
      bgColor: "rgba(249, 115, 22, 0.1)",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="glass-card rounded-2xl p-5 hover:scale-[1.02] transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-medium">
              {card.label}
            </span>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: card.bgColor }}
            >
              <card.icon size={18} style={{ color: card.color }} />
            </div>
          </div>
          <p className="text-2xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
