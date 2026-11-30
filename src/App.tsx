import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  MessageSquareText,
  Maximize,
  Minimize,
  Layers,
} from 'lucide-react';
import { SLIDES_DATA } from './data/slidesData';
import type { CardData } from './types/slides';
import { ToolBadge } from './components/TechIcons';
import { InteractiveCard } from './components/InteractiveCard';
import { TerminalWidget } from './components/TerminalWidget';
import { CardSpotlightModal } from './components/CardSpotlightModal';
import { SlideOverviewModal } from './components/SlideOverviewModal';

type Stage = 1 | 2 | 3;

const pageVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 64 : -64,
    scale: dir > 0 ? 0.96 : 1.03,
    filter: 'blur(10px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.44,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -64 : 64,
    scale: dir > 0 ? 1.03 : 0.96,
    filter: 'blur(10px)',
    transition: {
      duration: 0.36,
      ease: [0.64, 0, 0.78, 0] as const,
    },
  }),
};

const notesVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: 18,
    scale: 0.98,
    transition: { duration: 0.2, ease: [0.64, 0, 0.78, 0] as const },
  },
};

export function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [stage, setStage] = useState<Stage>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [skipInitialStageAnim, setSkipInitialStageAnim] = useState(false);

  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = SLIDES_DATA.length;
  const currentSlide = SLIDES_DATA[slideIndex];

  const handleNext = useCallback(() => {
    setDirection(1);
    setSkipInitialStageAnim(false);
    if (stage < 3) {
      setStage((prev) => (prev + 1) as Stage);
    } else if (slideIndex < totalSlides - 1) {
      setSlideIndex((prev) => prev + 1);
      setStage(1);
    }
  }, [stage, slideIndex, totalSlides]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    if (stage > 1) {
      setSkipInitialStageAnim(false);
      setStage((prev) => (prev - 1) as Stage);
    } else if (slideIndex > 0) {
      setSkipInitialStageAnim(true);
      setSlideIndex((prev) => prev - 1);
      setStage(3);
    }
  }, [stage, slideIndex]);

  const handleJumpToSlide = useCallback(
    (targetIdx: number) => {
      if (targetIdx === slideIndex) return;
      setDirection(targetIdx > slideIndex ? 1 : -1);
      setSkipInitialStageAnim(false);
      setSlideIndex(targetIdx);
      setStage(1);
    },
    [slideIndex]
  );

  const handleSelectStage = useCallback(
    (targetStage: Stage) => {
      if (targetStage === stage) return;
      setDirection(targetStage > stage ? 1 : -1);
      setSkipInitialStageAnim(false);
      setStage(targetStage);
    },
    [stage]
  );

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Allow modals to handle Escape exclusively
      if (selectedCard || isOverviewOpen) {
        return;
      }
      // Do not intercept typing if inside an interactive text control
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes((prev) => !prev);
      } else if (e.key === 'g' || e.key === 'G') {
        setIsOverviewOpen((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCard, isOverviewOpen, handleNext, handlePrev, toggleFullscreen]);

  const isAtStart = slideIndex === 0 && stage === 1;
  const isAtEnd = slideIndex === totalSlides - 1 && stage === 3;

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-screen w-screen flex flex-col overflow-hidden text-[#0B1F3A]">
        {/* Top Executive Bar */}
        <header className="shrink-0 px-5 sm:px-8 py-3 bg-white/85 backdrop-blur-md border-b border-[#D4E4F4] flex flex-wrap items-center justify-between gap-3 z-20">
          {/* Left: Brand & Sprint Badge */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#6E0E2A] text-white font-heading font-extrabold text-xs shadow-xs">
                C
              </span>
              <span className="font-heading font-extrabold text-xs tracking-wider uppercase text-[#0B1F3A] hidden sm:inline">
                CEIA • SISSA
              </span>
            </div>
            <span className="text-[#CBD5E1] hidden sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#F9EDF0] text-[#6E0E2A] border border-[#E5C2CC] truncate max-w-[280px] sm:max-w-md">
              {currentSlide.sprintBadge}
            </span>
          </div>

          {/* Center: 3-Step Sequential Animation Pills */}
          <div className="flex items-center gap-1.5 bg-[#F0F6FC] p-1 rounded-full border border-[#D4E4F4]">
            <span className="hidden md:inline-flex items-center gap-1 pl-2.5 pr-1 text-[10px] font-bold uppercase tracking-wider text-[#1D4E89]">
              <Layers className="w-3 h-3" />
              <span>Sequencia:</span>
            </span>
            {([1, 2, 3] as Stage[]).map((stepNum) => {
              const isUnlocked = stage >= stepNum;
              const isCurrent = stage === stepNum;
              return (
                <button
                  key={stepNum}
                  type="button"
                  onClick={() => handleSelectStage(stepNum)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isCurrent
                      ? 'bg-[#6E0E2A] text-white shadow-xs'
                      : isUnlocked
                        ? 'bg-white text-[#0B1F3A] border border-[#E5C2CC] hover:border-[#6E0E2A]'
                        : 'text-[#64748B] hover:text-[#0B1F3A] hover:bg-white/70'
                  }`}
                  title={`Etapa ${stepNum}: ${currentSlide.stageLabels[stepNum - 1]}`}
                >
                  <span>{stepNum}/3</span>
                  <span className="hidden xl:inline font-medium">
                    {currentSlide.stageLabels[stepNum - 1]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0B1F3A] bg-white hover:bg-[#F0F6FC] border border-[#D4E4F4] transition-colors cursor-pointer"
              title="Indice de Slides (G)"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#1D4E89]" />
              <span className="hidden sm:inline">Indice</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                showNotes
                  ? 'bg-[#F9EDF0] text-[#6E0E2A] border-[#E5C2CC]'
                  : 'bg-white text-[#0B1F3A] border-[#D4E4F4] hover:bg-[#F0F6FC]'
              }`}
              title="Notas do Orador (N)"
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Notas</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg text-[#0B1F3A] bg-white hover:bg-[#F0F6FC] border border-[#D4E4F4] transition-colors cursor-pointer"
              title="Tela Cheia (F)"
              aria-label="Alternar tela cheia"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4 text-[#6E0E2A]" />
              ) : (
                <Maximize className="w-4 h-4 text-[#1D4E89]" />
              )}
            </button>
          </div>
        </header>

        {/* Main Slide Viewport */}
        <main className="flex-1 relative overflow-y-auto overflow-x-hidden px-5 sm:px-10 py-4 flex flex-col">
          <div className="my-auto w-full max-w-7xl mx-auto">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide.id}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex flex-col gap-4"
              >
              {/* Animation Stage 1 Top: Title Banner + Tech Tool Badges */}
              <div
                className={`flex flex-col gap-3 ${
                  currentSlide.layout === 'cover' ? 'text-center items-center' : ''
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 w-full">
                  <div className={currentSlide.layout === 'cover' ? 'mx-auto max-w-4xl' : 'max-w-4xl'}>
                    <h1
                      className={`font-heading font-extrabold tracking-tight text-[#0B1F3A] leading-[1.15] ${
                        currentSlide.layout === 'cover'
                          ? 'text-2xl sm:text-4xl'
                          : 'text-xl sm:text-3xl'
                      }`}
                    >
                      {currentSlide.titlePrefix}{' '}
                      <span className="text-[#6E0E2A] underline decoration-[#E5C2CC] decoration-3 underline-offset-4">
                        {currentSlide.titleHighlight}
                      </span>
                    </h1>
                    <p
                      className={`mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed ${
                        currentSlide.layout === 'cover' ? 'mx-auto max-w-3xl' : 'max-w-3xl'
                      }`}
                    >
                      {currentSlide.subtitle}
                    </p>
                  </div>

                  {currentSlide.layout !== 'cover' && (
                    <div className="shrink-0 text-right hidden lg:block">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                        Slide
                      </div>
                      <div className="font-heading text-2xl font-extrabold text-[#0B1F3A]">
                        {String(slideIndex + 1).padStart(2, '0')}
                        <span className="text-sm font-semibold text-[#B85C74]">
                          /{String(totalSlides).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tool Icons Row */}
                <div
                  className={`flex flex-wrap items-center gap-2 pt-0.5 ${
                    currentSlide.layout === 'cover' ? 'justify-center' : ''
                  }`}
                >
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#1D4E89] mr-1">
                    Ferramentas:
                  </span>
                  {currentSlide.tools.map((tool) => (
                    <ToolBadge key={tool.id} id={tool.id} label={tool.label} />
                  ))}
                </div>
              </div>

              {/* 3 Fixed Columns Grid so cards materialize in place without layout shifts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch mt-1">
                {/* Slot 1: Materializes on Stage 1 */}
                <div className="min-w-0 flex flex-col">
                  <InteractiveCard
                    card={currentSlide.cards[0]}
                    index={0}
                    skipInitialAnim={skipInitialStageAnim}
                    onSelect={setSelectedCard}
                  />
                </div>

                {/* Slot 2: Materializes on Stage 2 & dematerializes cleanly on Reverse */}
                <div className="min-w-0 flex flex-col">
                  <AnimatePresence mode="wait">
                    {stage >= 2 && (
                      <InteractiveCard
                        key={`${currentSlide.id}-card-2`}
                        card={currentSlide.cards[1]}
                        index={1}
                        skipInitialAnim={skipInitialStageAnim}
                        onSelect={setSelectedCard}
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Slot 3: Materializes on Stage 3 & dematerializes cleanly on Reverse */}
                <div className="min-w-0 flex flex-col">
                  <AnimatePresence mode="wait">
                    {stage >= 3 && (
                      <InteractiveCard
                        key={`${currentSlide.id}-card-3`}
                        card={currentSlide.cards[2]}
                        index={2}
                        skipInitialAnim={skipInitialStageAnim}
                        onSelect={setSelectedCard}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Interactive CLI Terminal Snippet (Materializes on Stage 3) */}
              <div className="min-h-[68px]">
                <AnimatePresence mode="wait">
                  {stage >= 3 && (
                    <TerminalWidget
                      key={`${currentSlide.id}-terminal`}
                      terminal={currentSlide.terminal}
                      skipInitialAnim={skipInitialStageAnim}
                    />
                  )}
                </AnimatePresence>
              </div>
              </motion.div>
            </AnimatePresence>

            {/* Collapsible 1st-Person Speaker Notes Drawer */}
            <AnimatePresence>
              {showNotes && (
                <motion.aside
                  key="speaker-notes"
                  variants={notesVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="w-full mt-3 shrink-0 rounded-xl bg-white/90 border border-[#E5C2CC] px-4 py-2.5 shadow-sm flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#6E0E2A] mb-0.5">
                      Pontos de Fala em 1a Pessoa
                    </div>
                    <p className="text-xs text-[#334155] leading-relaxed italic">
                      "{currentSlide.speakerNotes}"
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNotes(false)}
                    className="text-[10px] font-bold uppercase text-[#64748B] hover:text-[#6E0E2A] shrink-0 cursor-pointer"
                  >
                    Ocultar (N)
                  </button>
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="shrink-0 px-5 sm:px-8 py-2.5 bg-white/90 backdrop-blur-md border-t border-[#D4E4F4] flex items-center justify-between gap-4 z-20">
          <button
            type="button"
            onClick={handlePrev}
            disabled={isAtStart}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
              isAtStart
                ? 'bg-[#F8FAFC] text-[#CBD5E1] border-[#E2E8F0] cursor-not-allowed'
                : 'bg-white text-[#0B1F3A] border-[#D4E4F4] hover:border-[#6E0E2A] hover:text-[#6E0E2A] cursor-pointer shadow-2xs'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>

          {/* Center Slide Progress Dots & Keyboard Hint */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5">
              {SLIDES_DATA.map((s, idx) => {
                const active = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleJumpToSlide(idx)}
                    aria-label={`Ir para Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active
                        ? 'w-7 bg-[#6E0E2A]'
                        : idx < slideIndex
                          ? 'w-2 bg-[#B85C74]'
                          : 'w-2 bg-[#CBD8E8] hover:bg-[#1D4E89]'
                    }`}
                  />
                );
              })}
            </div>
            <div className="text-[10.5px] text-[#64748B] hidden md:block">
              Setas [←] e [→] ou Espaco avançam e revertem animacoes • [N] Notas • [G] Indice • [F] Tela cheia
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={isAtEnd}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              isAtEnd
                ? 'bg-[#F8FAFC] text-[#CBD5E1] border border-[#E2E8F0] cursor-not-allowed'
                : 'bg-[#6E0E2A] hover:bg-[#8E183A] text-white cursor-pointer shadow-xs'
            }`}
          >
            <span>{stage < 3 ? `Proximo (${stage + 1}/3)` : 'Proximo Slide'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </footer>

        {/* Interactive Card Spotlight Modal */}
        <CardSpotlightModal card={selectedCard} onClose={() => setSelectedCard(null)} />

        {/* Interactive Slide Grid Overview Modal */}
        <SlideOverviewModal
          isOpen={isOverviewOpen}
          slides={SLIDES_DATA}
          currentIndex={slideIndex}
          onSelectSlide={handleJumpToSlide}
          onClose={() => setIsOverviewOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
