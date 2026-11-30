import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { DeckSlide, SpeakerGroup } from '../types/deck';

interface OverviewModalProps {
  isOpen: boolean;
  slides: DeckSlide[];
  currentIndex: number;
  onSelectSlide: (idx: number) => void;
  onClose: () => void;
}

const GROUPS: { key: SpeakerGroup; label: string }[] = [
  { key: 'Capa', label: 'Abertura & Roteiro' },
  { key: 'Arthur', label: '01 · Arthur · Prompts' },
  { key: 'Karyne', label: '02 · Karyne · Conferências e GitLab' },
  { key: 'Adriel', label: '03 · Adriel · PostgreSQL e Docker' },
  { key: 'Rayssa', label: '04 · Rayssa · Agentes e OULAD' },
  { key: 'KaryneAgente', label: '04B · Karyne · Agente de Engajamento AVA' },
  { key: 'Kenneth', label: '05 · Kenneth · Agente de Calendário & Demo' },
];

export const OverviewModal: React.FC<OverviewModalProps> = ({
  isOpen,
  slides,
  currentIndex,
  onSelectSlide,
  onClose,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F1A]/70 backdrop-blur-xs p-4 sm:p-8"
        >
          <motion.div
            key="overview-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: 16, filter: 'blur(6px)' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[86vh] flex flex-col rounded-2xl bg-[#111A2C] border border-[#2B3B58] shadow-2xl overflow-hidden text-[#F5F7FA]"
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#19243A] border-b border-[#2B3B58]">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4CE0C2]">
                  NAVEGAÇÃO POR BLOCOS
                </div>
                <h3 className="font-heading text-lg font-semibold">
                  Índice Completo dos {slides.length} Slides
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-[#A5B2C6] hover:text-[#4CE0C2] hover:bg-[#111A2C] transition-colors cursor-pointer"
                aria-label="Fechar índice"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {GROUPS.map((g) => {
                const groupSlides = slides
                  .map((s, idx) => ({ slide: s, idx }))
                  .filter((entry) => entry.slide.speakerGroup === g.key);

                if (groupSlides.length === 0) return null;

                return (
                  <div key={g.key}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#4CE0C2] mb-2.5 flex items-center gap-2">
                      <span>{g.label}</span>
                      <span className="text-[#64748B]">({groupSlides.length})</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {groupSlides.map(({ slide, idx }) => {
                        const isActive = idx === currentIndex;
                        const isLight = slide.theme === 'light';
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => {
                              onSelectSlide(idx);
                              onClose();
                            }}
                            className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                              isLight
                                ? 'bg-[#F5F2EB] text-[#111A2C] border-[#DFDBD2]'
                                : 'bg-[#19243A] text-[#F5F7FA] border-[#2B3B58]'
                            } ${
                              isActive
                                ? 'ring-2 ring-[#4CE0C2]'
                                : 'hover:border-[#4CE0C2] hover:-translate-y-0.5'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                  isActive
                                    ? 'bg-[#4CE0C2] text-[#111A2C]'
                                    : isLight
                                      ? 'bg-[#111A2C]/10 text-[#111A2C]'
                                      : 'bg-[#111A2C] text-[#4CE0C2]'
                                }`}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span
                                className={`text-[9px] uppercase tracking-wider ${
                                  isLight ? 'text-[#525B69]' : 'text-[#A5B2C6]'
                                }`}
                              >
                                {isLight ? 'Claro' : 'Escuro'}
                              </span>
                            </div>

                            <div className="font-heading text-xs font-semibold leading-snug line-clamp-2">
                              {slide.title}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
