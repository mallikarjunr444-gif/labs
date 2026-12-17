import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';
import { MEDICARE_URL, useMediCareReveal } from '../lib/medicare';

const navItems = [
  { name: 'Analysis', href: '/analysis' },
  { name: 'Find Doctors', href: '/find-dermatologist' },
  { name: 'Blog', href: '/blog' },
  { name: 'AI Research', href: '/research' },
  { name: 'Features', href: '/features' },
  { name: 'About', href: '/about' },
];

const menuItems = [
  { name: 'Home', href: '/' },
  ...navItems,
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
  { name: 'Sitemap', href: '/sitemap' },
];

/** One slim, frosted bar on every page: wordmark left, links centred, one action right. */
const PremiumNavbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const { pathname } = useLocation();
  const { isRevealed } = useMediCareReveal();
  const reduceMotion = useReducedMotion();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const focus = 'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0071e3]/30';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.08] bg-white/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-12 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="Medicus Labs home" className={`shrink-0 rounded ${focus}`}>
            <span className="block text-[19px] font-semibold leading-none tracking-[-0.04em] text-[#1d1d1f]">Medicus Labs</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`rounded-full px-3 py-1.5 text-[13px] transition-colors ${focus} ${
                  pathname === item.href ? 'font-semibold text-[#1d1d1f]' : 'text-[#1d1d1f]/70 hover:text-[#1d1d1f]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <AnimatePresence>
              {isRevealed && (
                <motion.a
                  key="nav-medicare-desktop"
                  href={MEDICARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: -4 }}
                  transition={
                    reduceMotion
                      ? { duration: 0.12 }
                      : { type: 'spring', stiffness: 360, damping: 24 }
                  }
                  className={`group inline-flex items-center gap-1 rounded-full bg-[#0071e3]/10 px-3 py-1 text-[13px] font-medium text-[#0071e3] transition-colors hover:bg-[#0071e3]/15 hover:text-[#0077ed] ${focus}`}
                >
                  <span>MediCare</span>
                  <span className="rounded bg-[#0071e3] px-1 py-[1px] text-[9px] font-bold uppercase tracking-wider text-white">New</span>
                  <ArrowUpRight size={12} className="opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              )}
            </AnimatePresence>
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <div className="hidden items-center gap-1 lg:flex">
                <Link to="/profile" className={`rounded-full px-3 py-1.5 text-[13px] text-[#1d1d1f]/70 hover:text-[#1d1d1f] ${focus}`}>Profile</Link>
                <button type="button" onClick={logout} className={`rounded-full px-3 py-1.5 text-[13px] text-[#1d1d1f]/70 hover:text-[#1d1d1f] ${focus}`}>Sign out</button>
              </div>
            ) : (
              <button type="button" onClick={() => setShowAuth(true)} className={`hidden rounded-full px-3 py-1.5 text-[13px] text-[#1d1d1f]/70 hover:text-[#1d1d1f] lg:block ${focus}`}>
                Sign in
              </button>
            )}
            <Link to="/analysis" className={`inline-flex h-8 items-center rounded-full bg-[#0071e3] px-4 text-[13px] text-white transition-colors hover:bg-[#0077ed] ${focus}`}>
              Start free scan
            </Link>
            <button
              type="button"
              className={`flex h-9 w-9 items-center justify-center rounded-full text-[#1d1d1f] hover:bg-black/5 lg:hidden ${focus}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="site-menu" className="fixed inset-x-0 bottom-0 top-12 z-40 overflow-y-auto bg-white/95 px-6 pb-10 pt-4 backdrop-blur-xl lg:hidden">
          <ul>
            {menuItems.map((item) => (
              <li key={item.href} className="border-b border-[#d2d2d7]/70">
                <Link
                  to={item.href}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className={`flex min-h-[56px] items-center justify-between text-[24px] font-semibold tracking-[-0.02em] ${pathname === item.href ? 'text-[#0071e3]' : 'text-[#1d1d1f]'}`}
                >
                  {item.name}
                  <ChevronRight size={20} className="text-[#86868b]" />
                </Link>
              </li>
            ))}
            <AnimatePresence>
              {isRevealed && (
                <motion.li
                  key="nav-medicare-mobile"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  transition={{ duration: reduceMotion ? 0.12 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-[#d2d2d7]/70"
                >
                  <a
                    href={MEDICARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[56px] items-center justify-between text-[24px] font-semibold tracking-[-0.02em] text-[#0071e3]"
                  >
                    <span className="flex items-center gap-2">
                      MediCare
                      <span className="rounded-full bg-[#0071e3] px-2 py-0.5 text-[11px] font-medium text-white">New Product</span>
                    </span>
                    <ChevronRight size={20} className="text-[#0071e3]" />
                  </a>
                </motion.li>
              )}
            </AnimatePresence>
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="flex h-12 items-center justify-center rounded-full bg-[#f5f5f7] text-[17px] text-[#1d1d1f]">Profile</Link>
                <button type="button" onClick={() => { setOpen(false); logout(); }} className="flex h-12 items-center justify-center rounded-full bg-[#f5f5f7] text-[17px] text-[#1d1d1f]">Sign out</button>
              </>
            ) : (
              <button type="button" onClick={() => { setOpen(false); setShowAuth(true); }} className="flex h-12 items-center justify-center rounded-full bg-[#f5f5f7] text-[17px] text-[#1d1d1f]">Sign in</button>
            )}
            <Link to="/analysis" className="flex h-12 items-center justify-center rounded-full bg-[#0071e3] text-[17px] text-white">Start free scan</Link>
          </div>
        </div>
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
};

export default PremiumNavbar;
