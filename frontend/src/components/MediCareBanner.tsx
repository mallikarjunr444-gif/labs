import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MEDICARE_URL } from '../lib/medicare';

const FOCUS = 'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0071e3]/30';

/** Launch strip for MediCare: neutral surface, one blue action. */
export const MediCareBanner: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <aside aria-label="MediCare" className="mx-auto w-full max-w-[1240px] px-4 pt-3 sm:px-6">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.28, 0.11, 0.32, 1] }}
        className="flex flex-col gap-3 rounded-[22px] bg-[#f5f5f7] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7"
      >
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#bf4800]">New</p>
          <p className="mt-0.5 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#1d1d1f]">
            Meet MediCare.{' '}
            <span className="font-normal text-[#6e6e73]">AI voice and text health help, in your language.</span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-5">
          <a
            href={MEDICARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-11 items-center gap-1.5 rounded-full bg-[#0071e3] px-6 text-[17px] text-white transition-colors hover:bg-[#0077ed] ${FOCUS}`}
          >
            Try now
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </aside>
  );
};

export default MediCareBanner;
