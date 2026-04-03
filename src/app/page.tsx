"use client";

import { useState, useEffect, useCallback } from "react";
import { Receipt as ReceiptIcon, Sparkles, ScanLine, ArrowDown } from "lucide-react";
import ReceiptUploader from "@/components/ReceiptUploader";
import ReceiptReview from "@/components/ReceiptReview";
import ReceiptList from "@/components/ReceiptList";
import StatsCards from "@/components/StatsCards";
import CategoryChart from "@/components/CategoryChart";
import DeductionsPanel from "@/components/DeductionsPanel";
import PricingSection from "@/components/PricingSection";
import {
  getReceipts,
  saveReceipt,
  deleteReceipt,
  getDashboardStats,
  getTaxDeductions,
  generateId,
} from "@/lib/store";
import {
  Receipt,
  ParsedReceipt,
  DashboardStats,
  TaxDeduction,
} from "@/lib/types";

export default function Home() {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalExpenses: 0,
    totalDeductions: 0,
    receiptCount: 0,
    savingsEstimate: 0,
    categoryBreakdown: [],
  });
  const [deductions, setDeductions] = useState<TaxDeduction[]>([]);
  const [pendingReceipt, setPendingReceipt] = useState<ParsedReceipt | null>(null);
  const [activeTab, setActiveTab] = useState<"dashboard" | "deductions" | "pricing">("dashboard");

  const refreshData = useCallback(() => {
    setReceipts(getReceipts());
    setStats(getDashboardStats());
    setDeductions(getTaxDeductions());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleReceiptParsed = (parsed: ParsedReceipt) => {
    setPendingReceipt(parsed);
  };

  const handleConfirmReceipt = (parsed: ParsedReceipt) => {
    const receipt: Receipt = {
      id: generateId(),
      merchant: parsed.merchant,
      amount: parsed.amount,
      date: parsed.date,
      category: parsed.category,
      description: parsed.description,
      taxDeductible: parsed.taxDeductible,
      deductionType: parsed.deductionType,
      deductionPercentage: parsed.deductionPercentage,
      createdAt: new Date().toISOString(),
    };
    saveReceipt(receipt);
    setPendingReceipt(null);
    refreshData();
  };

  const handleDeleteReceipt = (id: string) => {
    deleteReceipt(id);
    refreshData();
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[var(--border-color)] bg-[var(--bg-primary)]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-green)] flex items-center justify-center">
              <ScanLine size={20} className="text-black" />
            </div>
            <h1 className="text-xl font-bold">
              Receipt<span className="text-[var(--accent-green)]">AI</span>
            </h1>
          </div>
          <nav className="flex items-center gap-1 bg-[var(--bg-secondary)] rounded-xl p-1">
            {(
              [
                { key: "dashboard", label: "Dashboard" },
                { key: "deductions", label: "Deductions" },
                { key: "pricing", label: "Pricing" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-[var(--bg-card)] text-white shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {activeTab === "dashboard" && (
          <>
            {/* Hero / Upload Section */}
            {receipts.length === 0 && !pendingReceipt && (
              <div className="text-center py-8 slide-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-green-dim)] text-[var(--accent-green)] text-sm font-medium mb-6">
                  <Sparkles size={14} />
                  AI-Powered Receipt Scanner
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  Scan Receipts.
                  <br />
                  <span className="gradient-text">Find Tax Deductions.</span>
                </h2>
                <p className="text-lg text-[var(--text-secondary)] max-w-lg mx-auto mb-8">
                  Upload any receipt and our AI instantly extracts details,
                  categorizes expenses, and identifies tax deductions you might be missing.
                </p>
              </div>
            )}

            {/* Stats */}
            {receipts.length > 0 && <StatsCards stats={stats} />}

            {/* Uploader */}
            <ReceiptUploader onReceiptParsed={handleReceiptParsed} />

            {/* Review pending receipt */}
            {pendingReceipt && (
              <ReceiptReview
                receipt={pendingReceipt}
                onConfirm={handleConfirmReceipt}
                onCancel={() => setPendingReceipt(null)}
              />
            )}

            {/* Content Grid */}
            {receipts.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <ReceiptList
                    receipts={receipts}
                    onDelete={handleDeleteReceipt}
                  />
                </div>
                <div>
                  <CategoryChart data={stats.categoryBreakdown} />
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === "deductions" && (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">
                Your <span className="gradient-text">Tax Deductions</span>
              </h2>
              <p className="text-[var(--text-secondary)]">
                AI-identified deductions from your scanned receipts
              </p>
            </div>
            <DeductionsPanel deductions={deductions} />
          </div>
        )}

        {activeTab === "pricing" && <PricingSection />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
            <ScanLine size={16} className="text-[var(--accent-green)]" />
            <span>
              Receipt<span className="text-[var(--accent-green)]">AI</span>
            </span>
            <span>·</span>
            <span>Smart receipt scanning & tax deductions</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Not tax advice. Consult a qualified tax professional.
          </p>
        </div>
      </footer>
    </div>
  );
}
