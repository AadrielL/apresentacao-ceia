import { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize,
  Minimize,
  Layers,
} from 'lucide-react';
import { DECK_SLIDES } from './data/deckSlides';
import { SlideRenderer } from './components/SlideRenderer';
import { OverviewModal } from './components/OverviewModal';

type Stage = 1 | 2 | 3;

const pageVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 56 : -56,
    scale: dir > 0 ? 0.97 : 1.02,
    filter: 'blur(8px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -56 : 56,
    scale: dir > 0 ? 1.02 : 0.97,
    filter: 'blur(8px)',
    transition: {
      duration: 0.32,
      ease: [0.64, 0, 0.78, 0] as const,
    },
  }),
};

export function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [stage, setStage] = useState<Stage>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [skipInitialStageAnim, setSkipInitialStageAnim] = useState(false);
  const [stepMode, setStepMode] = useState(true);

  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tapFeedback, setTapFeedback] = useState<'left' | 'right' | null>(null);

  const lastTapRef = useRef<{ time: number; side: 'left' | 'right'; x: number; y: number } | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; ignored: boolean } | null>(null);
  const tapFeedbackTimerRef = useRef<number | null>(null);

  const totalSlides = DECK_SLIDES.length;
  const currentSlide = DECK_SLIDES[slideIndex];
  const isDark = currentSlide.theme === 'dark';

  const handleNext = useCallback(() => {
    setDirection(1);
    setSkipInitialStageAnim(false);
    if (stepMode && stage < 3) {
      setStage((prev) => (prev + 1) as Stage);
    } else if (slideIndex < totalSlides - 1) {
      setSlideIndex((prev) => prev + 1);
      setStage(stepMode ? 1 : 3);
    }
  }, [stepMode, stage, slideIndex, totalSlides]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    if (stepMode && stage > 1) {
      setSkipInitialStageAnim(false);
      setStage((prev) => (prev - 1) as Stage);
    } else if (slideIndex > 0) {
      setSkipInitialStageAnim(true);
      setSlideIndex((prev) => prev - 1);
      setStage(3);
    }
  }, [stepMode, stage, slideIndex]);

  const handleSkipSlideForward = useCallback(() => {
    if (slideIndex < totalSlides - 1) {
      setDirection(1);
      setSkipInitialStageAnim(false);
      setSlideIndex((prev) => prev + 1);
      setStage(stepMode ? 1 : 3);
    }
  }, [slideIndex, totalSlides, stepMode]);

  const handleSkipSlideBackward = useCallback(() => {
    if (slideIndex > 0) {
      setDirection(-1);
      setSkipInitialStageAnim(true);
      setSlideIndex((prev) => prev - 1);
      setStage(3);
    }
  }, [slideIndex]);

  const handleJumpToSlide = useCallback(
    (targetIdx: number) => {
      if (targetIdx === slideIndex) return;
      setDirection(targetIdx > slideIndex ? 1 : -1);
      setSkipInitialStageAnim(false);
      setSlideIndex(targetIdx);
      setStage(stepMode ? 1 : 3);
    },
    [slideIndex, stepMode]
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

  const toggleStepMode = useCallback(() => {
    setStepMode((prev) => {
      const next = !prev;
      setSkipInitialStageAnim(false);
      setStage(next ? 1 : 3);
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      if (tapFeedbackTimerRef.current !== null) {
        window.clearTimeout(tapFeedbackTimerRef.current);
      }
    };
  }, []);

  const triggerTapFeedback = useCallback((side: 'left' | 'right') => {
    setTapFeedback(side);
    if (tapFeedbackTimerRef.current !== null) {
      window.clearTimeout(tapFeedbackTimerRef.current);
    }
    tapFeedbackTimerRef.current = window.setTimeout(() => {
      setTapFeedback(null);
    }, 360);
  }, []);

  const handleMainClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (isOverviewOpen) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, textarea, [data-interactive="true"]')) {
        lastTapRef.current = null;
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const side: 'left' | 'right' = e.clientX - rect.left >= rect.width / 2 ? 'right' : 'left';
      const now = Date.now();
      const prev = lastTapRef.current;

      if (
        prev &&
        prev.side === side &&
        now - prev.time <= 340 &&
        Math.abs(e.clientX - prev.x) < 40 &&
        Math.abs(e.clientY - prev.y) < 40
      ) {
        lastTapRef.current = null;
        if (side === 'right') {
          handleNext();
        } else {
          handlePrev();
        }
        triggerTapFeedback(side);
      } else {
        lastTapRef.current = { time: now, side, x: e.clientX, y: e.clientY };
      }
    },
    [isOverviewOpen, handleNext, handlePrev, triggerTapFeedback]
  );

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const ignored = Boolean(target?.closest('button, a, input, textarea, [data-interactive="true"]'));
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      ignored,
    };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || start.ignored || e.changedTouches.length !== 1) return;

      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;

      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0) {
          handleNext();
          triggerTapFeedback('right');
        } else {
          handlePrev();
          triggerTapFeedback('left');
        }
      }
    },
    [handleNext, handlePrev, triggerTapFeedback]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isOverviewOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (e.shiftKey && e.key === 'ArrowRight') {
        e.preventDefault();
        handleSkipSlideForward();
      } else if (e.shiftKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSkipSlideBackward();
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'g' || e.key === 'G') {
        setIsOverviewOpen((prev) => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        toggleStepMode();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isOverviewOpen,
    handleNext,
    handlePrev,
    handleSkipSlideForward,
    handleSkipSlideBackward,
    toggleStepMode,
    toggleFullscreen,
  ]);

  const isAtStart = slideIndex === 0 && (stepMode ? stage === 1 : true);
  const isAtEnd = slideIndex === totalSlides - 1 && (stepMode ? stage === 3 : true);
  const activeStage = stepMode ? stage : 3;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`h-screen h-dvh min-h-screen w-screen max-w-full flex flex-col overflow-hidden transition-colors duration-500 ${
          isDark ? 'bg-[#111A2C] text-[#F5F7FA]' : 'bg-[#F5F2EB] text-[#111A2C]'
        }`}
      >
        {/* Subtle Editorial Top Control HUD */}
        <header className="shrink-0 px-3 sm:px-8 md:px-12 pt-2 sm:pt-3 pb-1.5 sm:pb-2 flex items-center justify-between gap-2 sm:gap-3 z-20">
          {/* Speaker Group Breadcrumb */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-medium tracking-wider uppercase overflow-hidden">
            <span
              className={`px-2 py-0.5 sm:px-2.5 rounded-full border truncate ${
                isDark
                  ? 'bg-[#19243A] border-[#2B3B58] text-[#4CE0C2]'
                  : 'bg-[#FCFBFA] border-[#DFDBD2] text-[#1B7A6E]'
              }`}
            >
              {currentSlide.speakerGroup === 'KaryneAgente'
                ? 'Karyne · Agente AVA'
                : currentSlide.speakerGroup}
            </span>
            <span className={`hidden xs:inline ${isDark ? 'text-[#64748B]' : 'text-[#94A3B8]'}`}>•</span>
            <span className={`hidden sm:inline ${isDark ? 'text-[#A5B2C6]' : 'text-[#525B69]'}`}>
              SISSA / CEIA–UFG
            </span>
          </div>

          {/* Right Controls: 3-step pills, Mode toggle, Index, Fullscreen */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {stepMode && (
              <div
                className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-full border ${
                  isDark
                    ? 'bg-[#19243A] border-[#2B3B58]'
                    : 'bg-[#FCFBFA] border-[#DFDBD2]'
                }`}
              >
                {([1, 2, 3] as Stage[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSelectStage(s)}
                    className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[9.5px] sm:text-[10.5px] font-semibold transition-all cursor-pointer ${
                      stage === s
                        ? isDark
                          ? 'bg-[#4CE0C2] text-[#111A2C]'
                          : 'bg-[#1B7A6E] text-white'
                        : isDark
                          ? 'text-[#A5B2C6] hover:text-white'
                          : 'text-[#525B69] hover:text-[#111A2C]'
                    }`}
                  >
                    {s}/3
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={toggleStepMode}
              title="Alternar entre animacao em 3 etapas e slide direto (M)"
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-medium border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#19243A] border-[#2B3B58] text-[#A5B2C6] hover:text-[#4CE0C2]'
                  : 'bg-[#FCFBFA] border-[#DFDBD2] text-[#525B69] hover:text-[#1B7A6E]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{stepMode ? '3 Etapas' : 'Direto'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              title="Indice de Slides (G)"
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-medium border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#19243A] border-[#2B3B58] text-[#A5B2C6] hover:text-[#4CE0C2]'
                  : 'bg-[#FCFBFA] border-[#DFDBD2] text-[#525B69] hover:text-[#1B7A6E]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Indice</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title="Tela Cheia (F)"
              aria-label="Alternar tela cheia"
              className={`p-1 sm:p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#19243A] border-[#2B3B58] text-[#A5B2C6] hover:text-[#4CE0C2]'
                  : 'bg-[#FCFBFA] border-[#DFDBD2] text-[#525B69] hover:text-[#1B7A6E]'
              }`}
            >
              {isFullscreen ? (
                <Minimize className="w-3.5 h-3.5" />
              ) : (
                <Maximize className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* Main Presentation Canvas (supports double-click/tap left/right & touch swipe) */}
        <main
          onClick={handleMainClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 relative overflow-y-auto overflow-x-hidden px-3 sm:px-8 md:px-14 py-2 sm:py-4 flex flex-col touch-manipulation select-none"
        >
          {/* Subtle visual feedback when advancing/reversing via double-tap or swipe */}
          <AnimatePresence>
            {tapFeedback && (
              <motion.div
                key={`tap-pulse-${tapFeedback}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className={`pointer-events-none fixed top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center border shadow-md ${
                  tapFeedback === 'left' ? 'left-3 sm:left-6' : 'right-3 sm:right-6'
                } ${
                  isDark
                    ? 'bg-[#19243A]/90 border-[#4CE0C2] text-[#4CE0C2]'
                    : 'bg-[#FCFBFA]/90 border-[#1B7A6E] text-[#1B7A6E]'
                }`}
              >
                {tapFeedback === 'left' ? (
                  <ChevronLeft className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="my-auto w-full max-w-[1220px] mx-auto">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide.id}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                <SlideRenderer
                  slide={currentSlide}
                  stage={activeStage}
                  skipInitialStageAnim={skipInitialStageAnim}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Colleague-Style Hairline Footer + Subtle Navigation Controls */}
        <footer className="shrink-0 px-3 sm:px-8 md:px-14 pb-3 sm:pb-4 pt-1.5 sm:pt-2 z-20">
          <div
            className={`border-t pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 ${
              isDark ? 'border-[#26344D]' : 'border-[#DDD8CE]'
            }`}
          >
            {/* Left Source / Citation matching colleague slides */}
            <div
              className={`text-[10px] sm:text-xs truncate max-w-full sm:max-w-md ${
                isDark ? 'text-[#8C9BB0]' : 'text-[#667080]'
              }`}
            >
              {currentSlide.footerLeft}
            </div>

            {/* Bottom Row on Mobile / Center & Right on Desktop */}
            <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2 sm:gap-4">
              {/* Counter on Mobile */}
              <div
                className={`font-mono text-[11px] sm:text-xs tracking-wider sm:order-2 ${
                  isDark ? 'text-[#8C9BB0]' : 'text-[#667080]'
                }`}
              >
                {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </div>

              {/* Nav Buttons with comfortable touch target */}
              <div className="flex items-center gap-1.5 sm:gap-2 sm:order-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={isAtStart}
                  className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isAtStart
                      ? 'opacity-30 cursor-not-allowed border-transparent'
                      : isDark
                        ? 'bg-[#19243A] border-[#2B3B58] text-[#F5F7FA] hover:border-[#4CE0C2] cursor-pointer'
                        : 'bg-[#FCFBFA] border-[#DFDBD2] text-[#111A2C] hover:border-[#1B7A6E] cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Voltar</span>
                </button>

                <span className="text-[10.5px] font-mono px-1.5 opacity-60 hidden md:inline">
                  [←] [→] · 2x clique
                </span>
                <span className="text-[10px] px-1 opacity-65 md:hidden">
                  Deslize / 2x toque
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={isAtEnd}
                  className={`inline-flex items-center gap-1 px-3.5 sm:px-4 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-colors ${
                    isAtEnd
                      ? 'opacity-30 cursor-not-allowed'
                      : isDark
                        ? 'bg-[#4CE0C2] text-[#111A2C] hover:bg-[#3ccdb0] cursor-pointer'
                        : 'bg-[#1B7A6E] text-white hover:bg-[#156258] cursor-pointer'
                  }`}
                >
                  <span>
                    {stepMode && stage < 3 ? `Etapa ${stage + 1}/3` : 'Avançar'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </footer>

        <OverviewModal
          isOpen={isOverviewOpen}
          slides={DECK_SLIDES}
          currentIndex={slideIndex}
          onSelectSlide={handleJumpToSlide}
          onClose={() => setIsOverviewOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
