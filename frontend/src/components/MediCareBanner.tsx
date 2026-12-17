import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { MEDICARE_URL, useMediCareReveal } from '../lib/medicare';

const EASE_APPLE = [0.28, 0.11, 0.32, 1] as const;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const MediCareBanner: React.FC = () => {
  const { isRevealed, reveal, collapse } = useMediCareReveal();
  const reduceMotion = useReducedMotion();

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
        layout={!reduceMotion}
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease: EASE_OUT_EXPO,
          layout: { duration: 0.38, ease: EASE_APPLE },
        }}
        className="group relative overflow-hidden rounded-2xl border border-black/[0.08] bg-gradient-to-r from-[#eef5ff]/90 via-white/85 to-[#f3efff]/85 shadow-[0_4px_24px_-4px_rgba(0,113,227,0.09)] backdrop-blur-xl transition-colors duration-300 hover:border-[#0071e3]/35 hover:shadow-[0_8px_30px_-6px_rgba(0,113,227,0.16)]"
      >
        {/* Subtle specular light sweep on mount & hover */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '220%', opacity: [0, 0.55, 0] }}
            transition={{ duration: 1.5, delay: 0.45, ease: EASE_APPLE }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
          />
        )}

        {/* Ambient radial aura */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : {
                  scale: isRevealed ? 1.25 : 1,
                  opacity: isRevealed ? 0.9 : 0.55,
                }
          }
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-[#0071e3]/20 via-[#5e5ce6]/15 to-[#30b8d5]/20 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Collapsed / Teaser View */}
        <motion.button
          type="button"
          onClick={toggle}
          aria-expanded={isRevealed}
          aria-controls="medicare-announcement-panel"
          whileTap={reduceMotion ? undefined : { scale: 0.994 }}
          className="relative flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071e3]/45 sm:px-5 sm:py-3"
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-3">
            <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0071e3]/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#0071e3] ring-1 ring-[#0071e3]/15 sm:text-[12px]">
              <span className="relative flex h-2 w-2 items-center justify-center">
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 1, opacity: 0.75 }}
                    animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0] }}
                    transition={{ duration: 1.6, repeat: 2, ease: 'easeOut' }}
                    className="absolute inline-flex h-full w-full rounded-full bg-[#0071e3]"
                  />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0071e3]" />
              </span>
              Coming Soon
            </span>
            <span className="truncate text-[13px] font-medium text-[#1d1d1f] sm:text-[14px]">
              Something new is coming to Medicus Labs.
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-[#0071e3]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isRevealed ? 'hide' : 'learn'}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: reduceMotion ? 0 : 0.18, ease: EASE_APPLE }}
                className="hidden sm:inline"
              >
                {isRevealed ? 'Hide details' : 'Learn more'}
              </motion.span>
            </AnimatePresence>
            <motion.span
              aria-hidden="true"
              animate={{ rotate: isRevealed ? 180 : 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 320, damping: 24 }
              }
              className="inline-flex items-center justify-center"
            >
              <ChevronDown size={16} className="text-[#0071e3]" />
            </motion.span>
          </div>
        </motion.button>

        {/* Expanded Details Revealed On Click */}
        <AnimatePresence initial={false}>
          {isRevealed && (
            <motion.div
              id="medicare-announcement-panel"
              key="medicare-expanded"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{
                duration: reduceMotion ? 0.12 : 0.42,
                ease: EASE_OUT_EXPO,
              }}
              className="relative overflow-hidden bg-white/70"
            >
              {/* Animated hairline gradient divider */}
              <motion.div
                aria-hidden="true"
                initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
                className="h-px w-full origin-left bg-gradient-to-r from-[#0071e3]/35 via-[#7a5cff]/25 to-black/[0.06]"
              />

              <div className="flex flex-col gap-4 px-4 py-4 sm:px-5 sm:py-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-1.5">
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                      delay: reduceMotion ? 0 : 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide text-[#0071e3]"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={reduceMotion ? false : { rotate: -25, scale: 0.7 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 18,
                        delay: reduceMotion ? 0 : 0.12,
                      }}
                      className="inline-flex"
                    >
                      <Sparkles size={14} className="text-[#0071e3]" />
                    </motion.span>
                    <span>MediCare — A new experience by Medicus Labs.</span>
                    {/* Subtle voice waveform signature */}
                    <span className="inline-flex h-3 items-center gap-[2px]" aria-hidden="true">
                      {[0.45, 0.9, 0.6].map((h, idx) => (
                        <motion.span
                          key={idx}
                          className="h-2.5 w-[2px] origin-center rounded-full bg-gradient-to-t from-[#0071e3] to-[#7a5cff]"
                          initial={reduceMotion ? false : { scaleY: 0.35 }}
                          animate={
                            reduceMotion
                              ? { scaleY: h }
                              : { scaleY: [0.35, h * 1.15, 0.5, h] }
                          }
                          transition={{
                            duration: reduceMotion ? 0 : 0.9,
                            delay: reduceMotion ? 0 : 0.14 + idx * 0.08,
                            ease: EASE_APPLE,
                          }}
                        />
                      ))}
                    </span>
                  </motion.div>

                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.38,
                      delay: reduceMotion ? 0 : 0.12,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="text-[14px] leading-relaxed text-[#1d1d1f] sm:text-[15px]"
                  >
                    Meet MediCare — AI-powered voice and text health assistance in your language.
                  </motion.p>
                </div>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : 0.18,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex shrink-0 flex-wrap items-center gap-3 pt-1 md:pt-0"
                >
                  <motion.a
                    href={MEDICARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="group/cta relative inline-flex h-9 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#0071e3] to-[#2997ff] px-4 text-[13px] font-medium text-white shadow-[0_4px_14px_-3px_rgba(0,113,227,0.45)] transition-shadow hover:shadow-[0_8px_22px_-4px_rgba(0,113,227,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2 sm:h-10 sm:px-5 sm:text-[14px]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full"
                    />
                    <span className="relative">Discover MediCare</span>
                    <ArrowRight
                      size={15}
                      className="relative transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    />
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={collapse}
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    className="rounded-full px-3 py-1.5 text-[12px] font-medium text-[#6e6e73] transition-colors hover:bg-black/5 hover:text-[#1d1d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]/35"
                  >
                    Close
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </aside>
  );
};

export default MediCareBanner;
