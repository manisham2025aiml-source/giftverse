import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Moon, Sun, ShieldCheck, Building2, Store } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useAuth, getDashboardPathByRole } from '../context/AuthContext';

const ROLE_META = {
  buyer: { label: 'Corporate Buyer', icon: Building2, badge: 'bg-sage text-forest dark:bg-forest-light dark:text-cream' },
  seller: { label: 'Artisan / Seller', icon: Store, badge: 'bg-champagne/25 text-forest-dark dark:bg-champagne/20 dark:text-champagne-light' },
  admin: { label: 'Platform Admin', icon: ShieldCheck, badge: 'bg-forest text-champagne dark:bg-champagne dark:text-forest-dark' },
  manager: { label: 'Approver', icon: ShieldCheck, badge: 'bg-sage text-forest' },
};

export default function Navbar() {
  const { user, logout, darkMode, toggleDarkMode } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const roleInfo = ROLE_META[user?.role] || ROLE_META.buyer;
  const RoleIcon = roleInfo.icon;

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 dark:border-white/10 bg-white/85 dark:bg-[#102820]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to={user ? getDashboardPathByRole(user.role) : '/auth'} aria-label="GIFTVERSE AI Home">
          <BrandLogo />
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-xl border border-forest/15 dark:border-white/15 text-forest dark:text-cream hover:bg-sage/40 dark:hover:bg-white/10 transition"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user && (
            <>
              <div className="hidden sm:flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-cream/80 dark:bg-white/5 border border-forest/10 dark:border-white/10">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${roleInfo.badge}`}>
                  <RoleIcon className="h-3.5 w-3.5" />
                  {roleInfo.label}
                </span>
                <div className="text-left leading-tight">
                  <p className="text-xs font-semibold text-forest dark:text-cream">{user.name}</p>
                  <p className="text-[11px] text-charcoal/65 dark:text-cream/60 truncate max-w-[160px]">{user.companyName}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-forest text-cream hover:bg-forest-dark dark:bg-champagne dark:text-forest-dark dark:hover:bg-champagne-light text-xs font-semibold transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
