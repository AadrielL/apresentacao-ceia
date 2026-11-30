import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { CardData } from '../types/slides';

interface CardSpotlightModalProps {
  card: CardData | null;
  onClose: () => void;
}

export const CardSpotlightModal: React.FC<CardSpotlightModalProps> = ({ card, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && card) {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [card, onClose]);

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          key="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/45 backdrop-blur-xs p-4"
        >
          <motion.div
            key="spotlight-dialog"
            initial={{ opacity: 0, scale: 0.92, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.92, y: 20, filter: 'blur(8px)' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#E5C2CC] shadow-2xl overflow-hidden"
          >
            <div className="h-1.5 bg-gradient-to-r from-[#1D4E89] via-[#B85C74] to-[#6E0E2A]" />

            <div className="p-7">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold tracking-wider uppercase text-[#1D4E89] bg-[#F0F6FC] px-3 py-1 rounded-md border border-[#D4E4F4]">
                    {card.tag}
                  </span>
                  {card.highlightBadge && (
                    <span className="text-xs font-bold text-[#6E0E2A] bg-[#F9EDF0] px-3 py-1 rounded-md border border-[#E5C2CC]">
                      {card.highlightBadge}
                    </span>
                  )}
                </div>

                <button
                  onClick={onClose}
                  aria-label="Fechar detalhamento"
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-[#6E0E2A] hover:bg-[#F9EDF0] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-[#0B1F3A] mb-3">
                {card.title}
              </h3>

              <p className="text-[15px] text-[#475569] leading-relaxed mb-5 bg-[#F0F6FC]/70 p-4 rounded-xl border border-[#D4E4F4]">
                {card.summary}
              </p>

              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#6E0E2A]">
                  Especificacoes e Detalhes Tecnicos
                </div>
                <ul className="space-y-3">
                  {card.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[15px] text-[#1E293B] leading-relaxed"
                    >
                      <span className="mt-2 w-2 h-2 rounded-full bg-[#6E0E2A] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-4 border-t border-[#F0F6FC] flex justify-end">
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#6E0E2A] hover:bg-[#8E183A] transition-colors cursor-pointer"
                >
                  Fechar (ESC)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
