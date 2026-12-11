import React from 'react';
import { ShieldCheck, Users, BarChart3, Leaf } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-cream dark:bg-[#0D1A15]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="rounded-3xl bg-forest-dark text-cream p-7 sm:p-9 luxury-shadow border border-champagne/30">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-champagne/20 text-champagne-light text-xs font-semibold mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            Phase 1 Active • Kottravai Admin &amp; Operations
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Operations Control Center — {user?.name}
          </h1>
          <p className="text-cream/80 text-sm mt-1">
            Role: {user?.role?.toUpperCase()} • {user?.companyName}
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: Users, title: 'Artisan & Corporate Accounts', desc: 'Seeded with 3 Tamil Nadu artisan studios & 3 corporate accounts.' },
            { icon: Leaf, title: 'Greenwashing & Eco Audit', desc: 'Review seller certificates and verify 42 sustainable SKUs.' },
            { icon: BarChart3, title: 'Orders & Approval Queue', desc: 'Approve quotations, bulk orders, and impact reports.' },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-2xl bg-white dark:bg-[#13261F] p-5 border border-forest/10 dark:border-white/10">
                <Icon className="h-6 w-6 text-champagne mb-3" />
                <h2 className="font-semibold text-sm text-forest dark:text-cream">{card.title}</h2>
                <p className="text-xs text-charcoal/70 dark:text-cream/65 mt-1">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
