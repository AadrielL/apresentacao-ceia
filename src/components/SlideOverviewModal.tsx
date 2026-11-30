import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import type { SlideData } from '../types/slides';

interface SlideOverviewModalProps {
  isOpen: boolean;
  slides: SlideData[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  isOpen,
  slides,
  currentIndex,
  onSelectSlide,
  onClose,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/45 backdrop-blur-xs p-4 sm:p-8"
        >
          <motion.div
            key="overview-panel"
            initial={{ opacity: 0, scale: 0.94, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: 16, filter: 'blur(6px)' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[85vh] flex flex-col rounded-2xl bg-[#F0F6FC] border border-[#D4E4F4] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#D4E4F4]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E0E2A]">
                  Mapa da Apresentacao
                </span>
                <h3 className="font-heading text-lg font-extrabold text-[#0B1F3A]">
                  Indice Geral dos 10 Slides
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-[#64748B] hover:text-[#6E0E2A] hover:bg-[#F9EDF0] transition-colors cursor-pointer"
                aria-label="Fechar indice"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 overflow-y-auto">
              {slides.map((s, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`group text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isActive
                        ? 'bg-white border-[#6E0E2A] ring-2 ring-[#E5C2CC] shadow-md'
                        : 'bg-white/90 border-[#D4E4F4] hover:border-[#B85C74] hover:shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            isActive
                              ? 'bg-[#6E0E2A] text-white'
                              : 'bg-[#F9EDF0] text-[#6E0E2A]'
                          }`}
                        >
                          Slide {idx + 1}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#6E0E2A] transition-colors" />
                      </div>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#1D4E89] mb-1 truncate">
                        {s.sprintBadge}
                      </div>
                      <div className="font-heading text-sm font-bold text-[#0B1F3A] group-hover:text-[#6E0E2A] leading-snug">
                        {s.titlePrefix} <span className="text-[#6E0E2A]">{s.titleHighlight}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
