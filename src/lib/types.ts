export interface Receipt {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
  description: string;
  taxDeductible: boolean;
  deductionType?: string;
  deductionPercentage?: number;
  imageUrl?: string;
  createdAt: string;
}

export type ExpenseCategory =
  | "meals"
  | "travel"
  | "office_supplies"
  | "software"
  | "utilities"
  | "medical"
  | "education"
  | "vehicle"
  | "home_office"
  | "professional_services"
  | "advertising"
  | "insurance"
  | "other";

export interface TaxDeduction {
  category: ExpenseCategory;
  totalAmount: number;
  deductibleAmount: number;
  deductionType: string;
  tip: string;
}

export interface DashboardStats {
  totalExpenses: number;
  totalDeductions: number;
  receiptCount: number;
  savingsEstimate: number;
  categoryBreakdown: { category: string; amount: number; color: string }[];
}

export interface ParsedReceipt {
  merchant: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
  description: string;
  taxDeductible: boolean;
  deductionType?: string;
  deductionPercentage?: number;
  confidence: number;
}

export const CATEGORY_CONFIG: Record<
  ExpenseCategory,
  { label: string; color: string; icon: string }
> = {
  meals: { label: "Meals & Dining", color: "#f97316", icon: "🍽️" },
  travel: { label: "Travel", color: "#3b82f6", icon: "✈️" },
  office_supplies: { label: "Office Supplies", color: "#8b5cf6", icon: "📎" },
  software: { label: "Software & SaaS", color: "#06b6d4", icon: "💻" },
  utilities: { label: "Utilities", color: "#eab308", icon: "⚡" },
  medical: { label: "Medical & Health", color: "#ef4444", icon: "🏥" },
  education: { label: "Education", color: "#10b981", icon: "📚" },
  vehicle: { label: "Vehicle & Gas", color: "#6366f1", icon: "🚗" },
  home_office: { label: "Home Office", color: "#ec4899", icon: "🏠" },
  professional_services: {
    label: "Professional Services",
    color: "#14b8a6",
    icon: "💼",
  },
  advertising: { label: "Advertising", color: "#f43f5e", icon: "📢" },
  insurance: { label: "Insurance", color: "#84cc16", icon: "🛡️" },
  other: { label: "Other", color: "#71717a", icon: "📄" },
};
