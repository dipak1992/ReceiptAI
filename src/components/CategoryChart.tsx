"use client";

import { DashboardStats } from "@/lib/types";

interface CategoryChartProps {
  data: DashboardStats["categoryBreakdown"];
}

export default function CategoryChart({ data }: CategoryChartProps) {
  if (data.length === 0) return null;

  const maxAmount = Math.max(...data.map((d) => d.amount));

  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="text-lg font-bold mb-4">Spending by Category</h3>
      <div className="space-y-3">
        {data.slice(0, 8).map((item) => (
          <div key={item.category} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--text-secondary)]">
                {item.category}
              </span>
              <span className="font-medium">${item.amount.toFixed(2)}</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[var(--bg-secondary)]">
              <div
                className="h-2.5 rounded-full transition-all duration-500"
                style={{
                  width: `${(item.amount / maxAmount) * 100}%`,
                  background: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
