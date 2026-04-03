import { Receipt, DashboardStats, CATEGORY_CONFIG, TaxDeduction } from "./types";

const STORAGE_KEY = "receiptai_receipts";

export function getReceipts(): Receipt[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveReceipt(receipt: Receipt): void {
  const receipts = getReceipts();
  receipts.unshift(receipt);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(receipts));
}

export function deleteReceipt(id: string): void {
  const receipts = getReceipts().filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(receipts));
}

export function getDashboardStats(): DashboardStats {
  const receipts = getReceipts();
  const totalExpenses = receipts.reduce((sum, r) => sum + r.amount, 0);
  const totalDeductions = receipts
    .filter((r) => r.taxDeductible)
    .reduce(
      (sum, r) => sum + r.amount * ((r.deductionPercentage ?? 100) / 100),
      0
    );

  const categoryMap = new Map<string, number>();
  receipts.forEach((r) => {
    const current = categoryMap.get(r.category) || 0;
    categoryMap.set(r.category, current + r.amount);
  });

  const categoryBreakdown = Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category: CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG]?.label || category,
      amount,
      color: CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG]?.color || "#71717a",
    }))
    .sort((a, b) => b.amount - a.amount);

  // Estimate ~25% tax bracket savings
  const savingsEstimate = totalDeductions * 0.25;

  return {
    totalExpenses,
    totalDeductions,
    receiptCount: receipts.length,
    savingsEstimate,
    categoryBreakdown,
  };
}

export function getTaxDeductions(): TaxDeduction[] {
  const receipts = getReceipts();
  const deductionMap = new Map<string, TaxDeduction>();

  receipts
    .filter((r) => r.taxDeductible)
    .forEach((r) => {
      const existing = deductionMap.get(r.category);
      const deductibleAmt = r.amount * ((r.deductionPercentage ?? 100) / 100);

      if (existing) {
        existing.totalAmount += r.amount;
        existing.deductibleAmount += deductibleAmt;
      } else {
        deductionMap.set(r.category, {
          category: r.category,
          totalAmount: r.amount,
          deductibleAmount: deductibleAmt,
          deductionType: r.deductionType || "Standard Deduction",
          tip: getDeductionTip(r.category),
        });
      }
    });

  return Array.from(deductionMap.values()).sort(
    (a, b) => b.deductibleAmount - a.deductibleAmount
  );
}

function getDeductionTip(category: string): string {
  const tips: Record<string, string> = {
    meals:
      "Business meals are 50% deductible. Keep notes on who you met and the business purpose.",
    travel:
      "Travel expenses are fully deductible if the primary purpose is business.",
    office_supplies:
      "Office supplies are 100% deductible as a business expense.",
    software:
      "Software subscriptions used for business are fully deductible in the year purchased.",
    utilities:
      "If you work from home, a portion of utilities may be deductible.",
    medical:
      "Medical expenses exceeding 7.5% of AGI are deductible if you itemize.",
    education:
      "Work-related education expenses may be deductible. Keep enrollment records.",
    vehicle:
      "You can deduct 67¢/mile (2024) or actual expenses. Track your mileage!",
    home_office:
      "Simplified method: $5/sq ft up to 300 sq ft ($1,500 max). Or use actual expenses.",
    professional_services:
      "Legal, accounting, and consulting fees for business are fully deductible.",
    advertising:
      "Marketing and advertising costs are 100% deductible business expenses.",
    insurance:
      "Self-employed? Health insurance premiums may be deductible above-the-line.",
    other: "Consult a tax professional to determine deductibility.",
  };
  return tips[category] || tips.other;
}

export function generateId(): string {
  return `rcpt_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
