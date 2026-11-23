import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { MEDICARE_URL, useMediCareReveal } from '../lib/medicare';

export const MediCareBanner: React.FC = () => {
  const { isRevealed, reveal, collapse } = useMediCareReveal();

  const toggle = () => {
    if (isRevealed) {
      collapse();
    } else {
      reveal();
    }
  };

  return (
    <aside
      aria-label="Product announcement"
      className="relative z-30 mx-auto w-full max-w-[1240px] px-4 pt-3 sm:px-6"
    >
      <motion.div
        layout
        transition={{ duration: 0.35, ease: [0.28, 0.11, 0.32, 1] }}
        className="group relative overflow-hidden rounded-2xl border border-black/[0.08] bg-gradient-to-r from-blue-50/70 via-white/80 to-indigo-50/60 shadow-[0_4px_24px_-4px_rgba(0,113,227,0.08)] backdrop-blur-xl transition-all hover:border-[#0071e3]/30"
      >
        {/* Subtle ambient gradient aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-[#0071e3]/15 to-[#7a5cff]/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Collapsed / Teaser View */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={isRevealed}
          aria-controls="medicare-announcement-panel"
          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]/40 sm:px-5 sm:py-3"
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-3">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0071e3]/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#0071e3] sm:text-[12px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3] animate-pulse" />
              Coming Soon
            </span>
            <span className="truncate text-[13px] font-medium text-[#1d1d1f] sm:text-[14px]">
              Something new is coming to Medicus Labs.
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1 text-[12px] font-medium text-[#0071e3] transition-transform duration-200 group-hover:translate-x-0.5">
            <span className="hidden sm:inline">
              {isRevealed ? 'Hide details' : 'Learn more'}
            </span>
            {isRevealed ? (
              <ChevronUp size={16} className="text-[#0071e3]" />
            ) : (
              <ChevronDown size={16} className="text-[#0071e3]" />
            )}
          </div>
        </button>

        {/* Expanded Details Revealed On Click */}
        <AnimatePresence initial={false}>
          {isRevealed && (
            <motion.div
              id="medicare-announcement-panel"
              key="medicare-expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.28, 0.11, 0.32, 1] }}
              className="overflow-hidden border-t border-black/[0.06] bg-white/60 px-4 py-4 sm:px-5 sm:py-5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide text-[#0071e3]">
                    <Sparkles size={14} className="text-[#0071e3]" />
                    <span>MediCare — A new experience by Medicus Labs.</span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#1d1d1f] sm:text-[15px]">
                    Meet MediCare — AI-powered voice and text health assistance in your language.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3 pt-1 md:pt-0">
                  <a
                    href={MEDICARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-full bg-[#0071e3] px-4 text-[13px] font-medium text-white shadow-sm transition-all hover:bg-[#0077ed] hover:shadow-[0_4px_16px_-2px_rgba(0,113,227,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]/40 sm:h-10 sm:px-5 sm:text-[14px]"
                  >
                    <span>Discover MediCare</span>
                    <ArrowRight size={15} />
                  </a>

                  <button
                    type="button"
                    onClick={collapse}
                    className="rounded-full px-3 py-1.5 text-[12px] font-medium text-[#6e6e73] transition-colors hover:bg-black/5 hover:text-[#1d1d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]/30"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </aside>
  );
};

export default MediCareBanner;
