import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Sparkles,
  Leaf,
  MessageSquareText,
  FileText,
  ShieldCheck,
  Building2,
  Store,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Moon,
  Sun,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useAuth, getDashboardPathByRole } from '../context/AuthContext';

export default function AuthPage() {
  const { login, register, darkMode, toggleDarkMode } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [demoLoadingRole, setDemoLoadingRole] = useState('');
  const [error, setError] = useState('');
  const [forgotModal, setForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    companyName: '',
    role: 'buyer',
  });

  const handleChange = (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      return 'Please enter a valid work email address.';
    }
    if (!form.password || form.password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    if (tab === 'signup') {
      if (!form.name.trim() || form.name.trim().length < 2) {
        return 'Please enter your full name.';
      }
      if (!form.companyName.trim() || form.companyName.trim().length < 2) {
        return form.role === 'seller'
          ? 'Please enter your artisan studio or business name.'
          : 'Please enter your company name.';
      }
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      let loggedUser;
      if (tab === 'login') {
        loggedUser = await login({
          email: form.email.trim(),
          password: form.password,
          rememberMe,
        });
      } else {
        loggedUser = await register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          companyName: form.companyName.trim(),
          role: form.role,
        });
      }
      navigate(getDashboardPathByRole(loggedUser.role), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async (roleType) => {
    const creds = {
      buyer: { email: 'buyer@kottravai.demo', password: 'Demo@123' },
      seller: { email: 'seller@kottravai.demo', password: 'Demo@123' },
      admin: { email: 'admin@kottravai.demo', password: 'Demo@123' },
    }[roleType];

    setDemoLoadingRole(roleType);
    setError('');
    try {
      const loggedUser = await login({ ...creds, rememberMe: true });
      navigate(getDashboardPathByRole(loggedUser.role), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setDemoLoadingRole('');
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-cream dark:bg-[#0D1A15]">
      {/* Left Brand Showcase Panel */}
      <div className="lg:col-span-6 relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-[#1E4739] text-cream p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-champagne/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sage/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <BrandLogo light size="lg" />
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-champagne/30 text-champagne-light text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            CS-04 • Kottravai Edition
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 my-10 lg:my-0 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne/15 border border-champagne/30 text-champagne-light text-xs font-semibold tracking-wide">
            <Leaf className="h-3.5 w-3.5" />
            AI-Powered Sustainable B2B Gifting Ecosystem
          </div>

          <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.15] text-cream">
            Every Gift Has a Purpose. <br />
            <span className="text-champagne italic font-semibold">Every Recipient Has a Story.</span>
          </h1>

          <p className="text-cream/80 text-sm sm:text-base max-w-xl leading-relaxed">
            Turn natural-language corporate gifting briefs into verified sustainable hampers, negotiate custom branding live with local artisans on{' '}
            <span className="text-champagne-light font-semibold">GIFT CONNECT</span>, and automate GST quotations &amp; impact certificates.
          </p>

          <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-champagne-light text-xs font-semibold uppercase tracking-wider mb-1.5">
                <Sparkles className="h-4 w-4" />
                AI Brief-to-Hamper
              </div>
              <p className="text-xs text-cream/75 leading-relaxed">
                Parses headcount, budget, dietary needs &amp; plastic-free rules into optimized artisan hampers.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-champagne-light text-xs font-semibold uppercase tracking-wider mb-1.5">
                <MessageSquareText className="h-4 w-4" />
                GIFT CONNECT Studio
              </div>
              <p className="text-xs text-cream/75 leading-relaxed">
                Discuss It. Customize It. Approve It. Gift It — live seller chat with AI requirement extraction.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-champagne-light text-xs font-semibold uppercase tracking-wider mb-1.5">
                <ShieldCheck className="h-4 w-4" />
                EcoScore &amp; Anti-Greenwash
              </div>
              <p className="text-xs text-cream/75 leading-relaxed">
                0–100 sustainability scoring &amp; certificate verification separating facts from marketing claims.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-champagne-light text-xs font-semibold uppercase tracking-wider mb-1.5">
                <FileText className="h-4 w-4" />
                Auto GST Quotes &amp; Impact PDF
              </div>
              <p className="text-xs text-cream/75 leading-relaxed">
                Instant bulk-tier quotations, recipient choice links, and verifiable Gift Story QR codes.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-6 border-t border-white/15 text-xs text-cream/70">
          <span>From Understanding People to Creating Purposeful Gifts</span>
          <span className="text-champagne-light font-medium">Tamil Nadu Artisan Network • Prototype</span>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-center items-center p-6 sm:p-10 lg:p-14 relative">
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label="Toggle theme"
          className="absolute top-6 right-6 p-2.5 rounded-xl border border-forest/15 dark:border-white/15 bg-white dark:bg-[#13261F] text-forest dark:text-cream hover:bg-sage/40 transition"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white dark:bg-[#13261F] rounded-3xl p-7 sm:p-9 luxury-shadow border border-forest/10 dark:border-white/10"
        >
          {/* Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-cream dark:bg-[#0D1A15] border border-forest/10 dark:border-white/10 mb-6">
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setError('');
              }}
              className={`py-2.5 rounded-xl text-sm font-semibold transition ${
                tab === 'login'
                  ? 'bg-forest text-cream shadow-sm dark:bg-champagne dark:text-forest-dark'
                  : 'text-forest/70 dark:text-cream/70 hover:text-forest'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('signup');
                setError('');
              }}
              className={`py-2.5 rounded-xl text-sm font-semibold transition ${
                tab === 'signup'
                  ? 'bg-forest text-cream shadow-sm dark:bg-champagne dark:text-forest-dark'
                  : 'text-forest/70 dark:text-cream/70 hover:text-forest'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-forest dark:text-cream">
              {tab === 'login' ? 'Welcome back' : 'Create your workspace'}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/65 dark:text-cream/65 mt-1">
              {tab === 'login'
                ? 'Sign in to manage sustainable hampers, quotations & GIFT CONNECT.'
                : 'Join as a Corporate Buyer or Artisan Seller on GIFTVERSE AI.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs font-medium"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {tab === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-forest dark:text-cream/90 mb-1.5">
                    Select Account Role
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, role: 'buyer' }))}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition ${
                        form.role === 'buyer'
                          ? 'border-forest bg-sage/45 text-forest dark:border-champagne dark:bg-champagne/20 dark:text-champagne-light'
                          : 'border-forest/15 dark:border-white/15 text-charcoal/70 dark:text-cream/70 hover:bg-cream/60'
                      }`}
                    >
                      <Building2 className="h-4 w-4" />
                      Corporate Buyer
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, role: 'seller' }))}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition ${
                        form.role === 'seller'
                          ? 'border-forest bg-sage/45 text-forest dark:border-champagne dark:bg-champagne/20 dark:text-champagne-light'
                          : 'border-forest/15 dark:border-white/15 text-charcoal/70 dark:text-cream/70 hover:bg-cream/60'
                      }`}
                    >
                      <Store className="h-4 w-4" />
                      Seller / Artisan
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-forest dark:text-cream/90 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Ananya Krishnan"
                    className="w-full px-4 py-2.5 rounded-xl border border-forest/20 dark:border-white/15 bg-cream/40 dark:bg-[#0D1A15] text-sm text-charcoal dark:text-cream focus:outline-none focus:ring-2 focus:ring-champagne"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-xs font-semibold text-forest dark:text-cream/90 mb-1.5">
                    {form.role === 'seller' ? 'Artisan Studio / Business Name' : 'Company Name'}
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder={form.role === 'seller' ? 'e.g. Thanjavur Bamboo Collective' : 'e.g. Zentrix Tech Pvt Ltd'}
                    className="w-full px-4 py-2.5 rounded-xl border border-forest/20 dark:border-white/15 bg-cream/40 dark:bg-[#0D1A15] text-sm text-charcoal dark:text-cream focus:outline-none focus:ring-2 focus:ring-champagne"
                    required
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-forest dark:text-cream/90 mb-1.5">
                Work Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className="w-full px-4 py-2.5 rounded-xl border border-forest/20 dark:border-white/15 bg-cream/40 dark:bg-[#0D1A15] text-sm text-charcoal dark:text-cream focus:outline-none focus:ring-2 focus:ring-champagne"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-forest dark:text-cream/90 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="w-full px-4 py-2.5 pr-11 rounded-xl border border-forest/20 dark:border-white/15 bg-cream/40 dark:bg-[#0D1A15] text-sm text-charcoal dark:text-cream focus:outline-none focus:ring-2 focus:ring-champagne"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/50 dark:text-cream/50 hover:text-forest dark:hover:text-champagne"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {tab === 'login' && (
              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer text-charcoal/75 dark:text-cream/75">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-forest/30 text-forest focus:ring-champagne"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotSent(false);
                    setForgotEmail(form.email);
                    setForgotModal(true);
                  }}
                  className="font-semibold text-forest dark:text-champagne hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-forest hover:bg-forest-dark dark:bg-champagne dark:hover:bg-champagne-light text-cream dark:text-forest-dark font-semibold text-sm transition disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{tab === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                </>
              ) : (
                <>
                  <span>{tab === 'login' ? 'Sign In to GIFTVERSE AI' : 'Create Account'}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Instant Demo Login Section for Hackathon Judges */}
          <div className="mt-7 pt-6 border-t border-forest/10 dark:border-white/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal/60 dark:text-cream/60">
                Instant Judge Demo Access
              </span>
              <span className="text-[11px] text-forest dark:text-champagne font-medium">Real JWT Auth</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={Boolean(demoLoadingRole)}
                onClick={() => handleDemoLogin('buyer')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-forest/20 dark:border-champagne/30 bg-sage/35 dark:bg-forest/50 hover:bg-sage/60 text-forest dark:text-cream text-xs font-semibold transition"
              >
                {demoLoadingRole === 'buyer' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Building2 className="h-3.5 w-3.5 text-forest dark:text-champagne" />}
                Demo Buyer
              </button>

              <button
                type="button"
                disabled={Boolean(demoLoadingRole)}
                onClick={() => handleDemoLogin('seller')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-champagne/50 bg-champagne/15 hover:bg-champagne/25 text-forest-dark dark:text-champagne-light text-xs font-semibold transition"
              >
                {demoLoadingRole === 'seller' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Store className="h-3.5 w-3.5 text-champagne-dark dark:text-champagne" />}
                Demo Seller
              </button>
            </div>

            <button
              type="button"
              disabled={Boolean(demoLoadingRole)}
              onClick={() => handleDemoLogin('admin')}
              className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-forest/10 dark:border-white/10 text-[11px] font-medium text-charcoal/70 dark:text-cream/70 hover:bg-cream dark:hover:bg-white/5 transition"
            >
              {demoLoadingRole === 'admin' ? <Loader2 className="h-3 w-3 animate-spin" /> : <ShieldCheck className="h-3.5 w-3.5" />}
              Demo Platform Admin (Kottravai Ops)
            </button>
          </div>
        </motion.div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#13261F] p-6 border border-forest/15 dark:border-white/15 luxury-shadow">
            <h3 className="font-display text-xl font-bold text-forest dark:text-cream mb-1">Reset Password</h3>
            <p className="text-xs text-charcoal/65 dark:text-cream/65 mb-4">
              Enter your registered work email to receive reset instructions (demo mode displays confirmation locally).
            </p>
            {forgotSent ? (
              <div className="p-4 rounded-2xl bg-sage/40 dark:bg-forest/40 text-forest dark:text-cream text-xs space-y-2">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-forest dark:text-champagne" />
                  Reset link simulated for {forgotEmail}
                </div>
                <p className="opacity-80">For hackathon demo accounts, you may also sign in with the Demo buttons.</p>
                <button
                  type="button"
                  onClick={() => setForgotModal(false)}
                  className="mt-2 w-full py-2 rounded-xl bg-forest text-cream font-semibold"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-forest/20 dark:border-white/15 bg-cream/40 dark:bg-[#0D1A15] text-sm"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotModal(false)}
                    className="flex-1 py-2.5 rounded-xl border border-forest/20 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-forest text-cream text-xs font-semibold"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
