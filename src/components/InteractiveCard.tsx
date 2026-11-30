import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { CardData } from '../types/slides';

interface InteractiveCardProps {
  card: CardData;
  index: number;
  skipInitialAnim: boolean;
  onSelect: (card: CardData) => void;
}

export const cardMaterializeVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.94,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: 28,
    scale: 0.94,
    filter: 'blur(8px)',
    transition: {
      duration: 0.32,
      ease: [0.64, 0, 0.78, 0] as const,
    },
  },
};

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  card,
  index,
  skipInitialAnim,
  onSelect,
}) => {
  return (
    <motion.article
      variants={cardMaterializeVariants}
      initial={skipInitialAnim ? false : 'hidden'}
      animate="visible"
      exit="exit"
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(card)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.stopPropagation();
          onSelect(card);
        }
      }}
      aria-label={`Ampliar card ${card.title}`}
      className="group relative flex flex-col justify-between rounded-2xl bg-white/95 p-5 border border-[#D4E4F4] shadow-[0_8px_24px_-6px_rgba(11,31,58,0.06)] hover:border-[#B85C74] hover:shadow-[0_14px_30px_-8px_rgba(110,14,42,0.14)] transition-colors cursor-pointer select-none overflow-hidden"
    >
      {/* Top subtle accent gradient strip blending ice blue and light wine */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1D4E89] via-[#B85C74] to-[#6E0E2A] opacity-85 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Card header row */}
        <div className="flex items-center justify-between gap-2 mb-3 pt-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-[#1D4E89] bg-[#F0F6FC] px-2.5 py-1 rounded-md border border-[#D4E4F4]">
            <span>0{index + 1}</span>
            <span className="text-[#94A3B8]">•</span>
            <span>{card.tag}</span>
          </span>

          <div className="flex items-center gap-1.5">
            {card.highlightBadge && (
              <span className="text-[11px] font-bold text-[#6E0E2A] bg-[#F9EDF0] px-2.5 py-1 rounded-md border border-[#E5C2CC]">
                {card.highlightBadge}
              </span>
            )}
            <span className="p-1 rounded-md text-[#64748B] group-hover:text-[#6E0E2A] group-hover:bg-[#F9EDF0] transition-colors">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* High contrast Title */}
        <h3 className="font-heading text-[16px] font-bold text-[#0B1F3A] group-hover:text-[#6E0E2A] transition-colors leading-snug mb-2">
          {card.title}
        </h3>

        {/* Summary */}
        <p className="text-[12.5px] text-[#475569] leading-relaxed mb-3.5">
          {card.summary}
        </p>

        {/* Bullets */}
        <ul className="space-y-2 border-t border-[#F0F6FC] pt-3">
          {card.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[12.5px] text-[#334155] leading-snug">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B85C74] group-hover:bg-[#6E0E2A] shrink-0 transition-colors" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Subtle footer hint on hover */}
      <div className="mt-4 pt-2 border-t border-[#F8FAFC] flex items-center justify-between text-[10.5px] font-medium text-[#94A3B8] group-hover:text-[#6E0E2A] transition-colors">
        <span>Clique para ampliar</span>
        <span>Etapa {index + 1}/3</span>
      </div>
    </motion.article>
  );
};
