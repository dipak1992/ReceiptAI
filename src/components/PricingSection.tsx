"use client";

import { useState } from "react";
import { Check, Zap, Crown, Loader2 } from "lucide-react";

export default function PricingSection() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (plan: string) => {
    setLoading(plan);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: plan === "pro" ? "price_pro_monthly" : "price_business_monthly",
          mode: "subscription",
        }),
      });
      const data = await res.json();
      if (data.demo) {
        alert("Demo mode: Stripe not configured. Set STRIPE_SECRET_KEY in .env.local to enable real payments.");
      } else if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div id="pricing" className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-3">
          Simple, <span className="gradient-text">Transparent</span> Pricing
        </h2>
        <p className="text-[var(--text-secondary)] max-w-md mx-auto">
          Start free, upgrade when you need more scans and advanced features.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {/* Free */}
        <div className="glass-card rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold mb-1">Free</h3>
          <p className="text-[var(--text-secondary)] text-sm mb-4">
            Get started scanning
          </p>
          <div className="mb-6">
            <span className="text-4xl font-bold">$0</span>
            <span className="text-[var(--text-secondary)]">/month</span>
          </div>
          <ul className="space-y-3 flex-1 mb-6">
            {[
              "5 receipt scans/month",
              "Basic categorization",
              "Expense dashboard",
              "CSV export",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Check size={16} className="text-[var(--accent-green)] shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <button className="w-full py-3 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-medium border border-[var(--border-color)] hover:border-[var(--accent-green)] hover:text-white transition-all">
            Current Plan
          </button>
        </div>

        {/* Pro — highlighted */}
        <div className="glass-card rounded-2xl p-6 flex flex-col border-[var(--accent-green)] border glow-green relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[var(--accent-green)] text-black text-xs font-bold rounded-full flex items-center gap-1">
            <Zap size={12} />
            POPULAR
          </div>
          <h3 className="text-lg font-bold mb-1">Pro</h3>
          <p className="text-[var(--text-secondary)] text-sm mb-4">
            For freelancers & solopreneurs
          </p>
          <div className="mb-6">
            <span className="text-4xl font-bold">$4.99</span>
            <span className="text-[var(--text-secondary)]">/month</span>
          </div>
          <ul className="space-y-3 flex-1 mb-6">
            {[
              "Unlimited receipt scans",
              "AI tax deduction finder",
              "Smart categorization",
              "Deduction tips & advice",
              "Priority processing",
              "PDF & CSV export",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Check size={16} className="text-[var(--accent-green)] shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleCheckout("pro")}
            disabled={loading === "pro"}
            className="w-full py-3 rounded-xl bg-[var(--accent-green)] text-black font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading === "pro" ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              "Upgrade to Pro"
            )}
          </button>
        </div>

        {/* Business */}
        <div className="glass-card rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold mb-1">Business</h3>
          <p className="text-[var(--text-secondary)] text-sm mb-4">
            For teams & agencies
          </p>
          <div className="mb-6">
            <span className="text-4xl font-bold">$19.99</span>
            <span className="text-[var(--text-secondary)]">/month</span>
          </div>
          <ul className="space-y-3 flex-1 mb-6">
            {[
              "Everything in Pro",
              "Team collaboration",
              "Multi-user access",
              "API access",
              "Custom categories",
              "Accounting integrations",
              "Priority support",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Check size={16} className="text-[var(--accent-green)] shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleCheckout("business")}
            disabled={loading === "business"}
            className="w-full py-3 rounded-xl bg-[var(--bg-secondary)] text-white font-medium border border-[var(--border-color)] hover:border-[var(--accent-green)] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading === "business" ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <>
                <Crown size={16} />
                Upgrade to Business
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
