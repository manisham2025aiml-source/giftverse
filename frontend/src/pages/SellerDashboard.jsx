import React from 'react';
import { Store, MessageSquareText, FileBadge2, ClipboardCheck, PackagePlus } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const SELLER_MODULES = [
  { title: 'Artisan Product Manager', phase: 'Phase 2', icon: PackagePlus, desc: 'Manage handmade stock, dimensions, and customization options.' },
  { title: 'GIFT CONNECT Seller Inbox', phase: 'Phase 4–5', icon: MessageSquareText, desc: 'Real-time buyer conversations with AI-extracted requirement checklists.' },
  { title: 'Custom Proposals & Revisions', phase: 'Phase 6', icon: ClipboardCheck, desc: 'Send itemized customization proposals and track buyer approvals.' },
  { title: 'Eco-Certificate & Trust Upload', phase: 'Phase 7', icon: FileBadge2, desc: 'Upload material compliance docs for Greenwashing Detector verification.' },
];

export default function SellerDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-cream dark:bg-[#0D1A15]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#243B32] via-forest to-[#2D5043] text-cream p-7 sm:p-9 luxury-shadow">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-champagne/20 text-champagne-light text-xs font-semibold mb-3">
            <Store className="h-3.5 w-3.5" />
            Phase 1 Active • Authenticated Seller / Artisan Studio
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Studio Workspace: {user?.companyName}
          </h1>
          <p className="text-cream/80 text-sm mt-1">
            Signed in as {user?.name} • {user?.region || 'Tamil Nadu, India'}
          </p>
        </div>

        <section className="grid sm:grid-cols-2 gap-4">
          {SELLER_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="rounded-2xl bg-white dark:bg-[#13261F] p-5 border border-forest/10 dark:border-white/10 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-10 rounded-xl bg-champagne/20 flex items-center justify-center text-forest dark:text-champagne">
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
