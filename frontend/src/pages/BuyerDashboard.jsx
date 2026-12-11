import React from 'react';
import { Sparkles, Package, MessageSquareText, FileText, Leaf, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const BUYER_MODULES = [
  { title: 'AI Brief-to-Hamper Studio', phase: 'Phase 2', icon: Sparkles, desc: 'Parse natural-language briefs into 3 optimized sustainable hampers.' },
  { title: 'Sustainable Product Catalog & Builder', phase: 'Phase 2', icon: Package, desc: 'Filter 42+ seeded products by EcoScore, certification, and region.' },
  { title: 'Quotations & Bulk Orders', phase: 'Phase 3', icon: FileText, desc: 'Auto GST pricing, PDF quotation downloads, and CSV employee uploads.' },
  { title: 'GIFT CONNECT Real-Time Chat', phase: 'Phase 4–6', icon: MessageSquareText, desc: 'Customize bamboo boxes & ceramic mugs live with Tamil Nadu artisans.' },
  { title: 'EcoScore & Impact Certificates', phase: 'Phase 7', icon: Leaf, desc: 'Greenwashing verification badges, Gift Story QR, and Recipient Choice links.' },
];

export default function BuyerDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-cream dark:bg-[#0D1A15]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-forest-dark via-forest to-forest-light text-cream p-7 sm:p-9 luxury-shadow">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-champagne/20 text-champagne-light text-xs font-semibold mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            Phase 1 Active • Authenticated Corporate Buyer Workspace
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Welcome, {user?.name}
          </h1>
          <p className="text-cream/80 text-sm mt-1">
            {user?.companyName} • Region: {user?.region || 'Tamil Nadu, India'}
          </p>
        </div>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BUYER_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="rounded-2xl bg-white dark:bg-[#13261F] p-5 border border-forest/10 dark:border-white/10 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-10 rounded-xl bg-sage/50 dark:bg-forest/60 flex items-center justify-center text-forest dark:text-champagne">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cream dark:bg-white/10 text-forest/80 dark:text-champagne-light">
                    {mod.phase}
                  </span>
                </div>
                <h2 className="font-semibold text-forest dark:text-cream text-sm">{mod.title}</h2>
                <p className="text-xs text-charcoal/70 dark:text-cream/65 mt-1 leading-relaxed">{mod.desc}</p>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
