import React from 'react';
import { Leaf, Sparkles } from 'lucide-react';

export default function BrandLogo({ light = false, size = 'md' }) {
  const textColor = light ? 'text-cream' : 'text-forest dark:text-cream';
  const subColor = light ? 'text-champagne-light' : 'text-champagne-dark dark:text-champagne';
  const iconBg = light
    ? 'bg-champagne/20 border-champagne/40 text-champagne'
    : 'bg-forest text-champagne border-forest-light';

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`relative flex items-center justify-center rounded-xl border ${iconBg} ${
          size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
        }`}
      >
        <Leaf className={size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} />
        <Sparkles className="h-3 w-3 absolute -top-1 -right-1 text-champagne" />
      </div>
      <div>
        <div className={`font-display font-bold tracking-tight leading-none ${textColor} ${size === 'lg' ? 'text-2xl' : 'text-lg'}`}>
          GIFTVERSE <span className="text-champagne">AI</span>
        </div>
        <div className={`text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5 ${subColor}`}>
          Kottravai • Sustainable B2B
        </div>
      </div>
    </div>
  );
}
