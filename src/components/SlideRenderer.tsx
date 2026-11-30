import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Check, ArrowRight, Copy, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import type { DeckSlide, CalloutTone } from '../types/deck';
import {
  OrbitalHeroDiagram,
  PostgresCylinderDiagram,
  OrbitalDomainsDiagram,
  CfpStamp,
} from './VisualDiagrams';

interface SlideRendererProps {
  slide: DeckSlide;
  stage: 1 | 2 | 3;
  skipInitialStageAnim: boolean;
}

const blockVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.96,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.38,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: 18,
    scale: 0.96,
    filter: 'blur(6px)',
    transition: {
      duration: 0.28,
      ease: [0.64, 0, 0.78, 0] as const,
    },
  },
};

function toneColor(tone: CalloutTone, isDark: boolean): string {
  switch (tone) {
    case 'mint':
      return '#4CE0C2';
    case 'coral':
      return '#F47C5E';
    case 'teal':
      return isDark ? '#4CE0C2' : '#1B7A6E';
    case 'terracotta':
      return isDark ? '#F47C5E' : '#C85A3F';
    case 'periwinkle':
      return isDark ? '#A5B8FA' : '#788CE3';
  }
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  stage,
  skipInitialStageAnim,
}) => {
  const isDark = slide.theme === 'dark';
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openOutcomes, setOpenOutcomes] = useState<Record<number, boolean>>({ 0: true });

  const initialFlag = skipInitialStageAnim ? false : 'hidden';

  const handleCopy = async (key: string, text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard fallback safely ignored
    }
  };

  const eyebrowClass = isDark
    ? 'text-[10.5px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-[#4CE0C2]'
    : 'text-[10.5px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1B7A6E]';

  const titleClass = isDark
    ? 'font-heading text-xl sm:text-2xl md:text-[34px] font-medium tracking-tight text-[#F5F7FA] leading-[1.18]'
    : 'font-heading text-xl sm:text-2xl md:text-[34px] font-medium tracking-tight text-[#111A2C] leading-[1.18]';

  const cardSurfaceClass = isDark
    ? 'bg-[#19243A] border border-[#2B3B58] text-[#F5F7FA]'
    : 'bg-[#FCFBFA] border border-[#DFDBD2] text-[#111A2C] shadow-[0_2px_10px_rgba(17,26,44,0.03)]';

  const mutedTextClass = isDark ? 'text-[#A5B2C6]' : 'text-[#525B69]';

  const calloutBarEl = (tone: CalloutTone, text: string) => {
    const borderHex = toneColor(tone, isDark);
    return (
      <div
        style={{ borderLeftColor: borderHex }}
        className={`rounded-xl border-l-4 px-5 py-3.5 text-sm leading-relaxed ${
          isDark
            ? 'bg-[#19243A] border-t border-r border-b border-t-[#2B3B58] border-r-[#2B3B58] border-b-[#2B3B58] text-[#D7E0EE]'
            : 'bg-[#FCFBFA] border-t border-r border-b border-t-[#DFDBD2] border-r-[#DFDBD2] border-b-[#DFDBD2] text-[#334155]'
        }`}
      >
        {text}
      </div>
    );
  };

  // =========================================================================
  // 1. COVER SLIDE (SLIDE 01)
  // =========================================================================
  if (slide.layout === 'cover') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[430px]">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className="flex flex-col gap-4"
          >
            <h1 className="font-heading text-4xl sm:text-[54px] tracking-tight text-[#F5F7FA] leading-[1.06]">
              <span className="font-normal block">{slide.titleBreakLines[0]}</span>
              <span className="font-normal block">{slide.titleBreakLines[1]}</span>
              <span className="font-bold block mt-1">{slide.titleBreakLines[2]}</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#A5B2C6] font-normal max-w-xl">
              {slide.subtitle}
            </p>
          </motion.div>

          <div className="min-h-[64px]">
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.div
                  key="cover-pill"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="inline-block rounded-2xl bg-[#4CE0C2] px-6 py-3.5 text-[11px] sm:text-xs font-semibold tracking-wide text-[#111A2C] uppercase leading-relaxed shadow-[0_12px_30px_-10px_rgba(76,224,194,0.45)] max-w-xl"
                >
                  {slide.integrantes}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.div
                key="cover-orbital"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
                className="w-full"
              >
                <OrbitalHeroDiagram />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 1B. SECTION DIVIDER WITH ORBITAL DIAGRAM (Slides 08 & 15)
  // =========================================================================
  if (slide.layout === 'section-divider') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[420px]">
        <div className="lg:col-span-7 flex flex-col gap-5">
          {slide.eyebrow && (
            <motion.div
              variants={blockVariants}
              initial={initialFlag}
              animate="visible"
              className={eyebrowClass}
            >
              {slide.eyebrow}
            </motion.div>
          )}

          <div className="min-h-[160px]">
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.h1
                  key={`sec-title-${slide.id}`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="font-heading text-3xl sm:text-[42px] font-medium tracking-tight text-[#F5F7FA] leading-[1.15]"
                >
                  {slide.titleLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </motion.h1>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.div
                key={`sec-orbital-${slide.id}`}
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
                className="w-full"
              >
                <OrbitalHeroDiagram />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 1C. STATEMENT MARK (Slide 36 — Karyne Engagement Agent Opener)
  // =========================================================================
  if (slide.layout === 'statement-mark') {
    return (
      <div className="flex flex-col justify-between min-h-[410px] py-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-5">
            {slide.eyebrow && (
              <motion.div
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                className={eyebrowClass}
              >
                {slide.eyebrow}
              </motion.div>
            )}

            <div className="min-h-[160px]">
              <AnimatePresence mode="wait">
                {stage >= 2 && (
                  <motion.h1
                    key={`stmt-${slide.id}`}
                    variants={blockVariants}
                    initial={initialFlag}
                    animate="visible"
                    exit="exit"
                    className="font-heading text-3xl sm:text-[40px] font-normal tracking-tight text-[#F5F7FA] leading-[1.22]"
                  >
                    {slide.statement}
                  </motion.h1>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-4 flex items-end justify-end min-h-[120px]">
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.div
                  key={`mark-${slide.id}`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="font-heading text-[88px] sm:text-[108px] font-light text-[#4CE0C2] leading-none select-none pr-4"
                >
                  {slide.mark}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 text-xs font-medium tracking-[0.22em] uppercase text-[#4CE0C2]/80">
          {slide.authorTag}
        </div>
      </div>
    );
  }

  // =========================================================================
  // STANDARD HEADER FOR REMAINING SLIDES
  // =========================================================================
  const headerBlock = (
    <div className="mb-4 sm:mb-6">
      {slide.eyebrow && <div className={`${eyebrowClass} mb-1.5 sm:mb-2`}>{slide.eyebrow}</div>}
      <h2 className={titleClass}>{slide.title}</h2>
      {slide.layout === 'cards-row' && slide.subtitle && (
        <p className={`text-sm sm:text-base md:text-lg mt-1.5 sm:mt-2 ${mutedTextClass}`}>{slide.subtitle}</p>
      )}
    </div>
  );

  // =========================================================================
  // 2. CARDS ROW (2, 3, 4, or 5 columns)
  // =========================================================================
  if (slide.layout === 'cards-row') {
    const gridColsClass =
      slide.columns === 5
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
        : slide.columns === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : slide.columns === 3
            ? 'grid-cols-1 md:grid-cols-3'
            : 'grid-cols-1 lg:grid-cols-2';

    const unlockStageForIdx = (idx: number): 1 | 2 | 3 => {
      if (slide.columns === 2) {
        return idx === 0 ? 1 : 2;
      }
      if (slide.columns === 3) {
        return idx === 0 ? 1 : idx === 1 ? 2 : 3;
      }
      if (slide.columns === 4) {
        return idx <= 1 ? 1 : idx === 2 ? 2 : 3;
      }
      // 5 columns: cards 0-1 in Stage 1, cards 2-3 in Stage 2, card 4 in Stage 3
      return idx <= 1 ? 1 : idx <= 3 ? 2 : 3;
    };

    return (
      <div className="flex flex-col justify-between gap-6">
        {headerBlock}

        <div className={`grid ${gridColsClass} gap-4 sm:gap-5 items-stretch`}>
          {slide.cards.map((card, idx) => {
            const threshold = unlockStageForIdx(idx);
            const showCard = stage >= threshold;
            const copyId = `card-code-${slide.id}-${idx}`;
            const isCopied = copiedKey === copyId;

            return (
              <div key={idx} className={`min-w-0 flex ${!showCard ? 'hidden md:flex' : ''}`}>
                <AnimatePresence mode="wait">
                  {showCard && (
                    <motion.article
                      key={`${slide.id}-c-${idx}`}
                      variants={blockVariants}
                      initial={initialFlag}
                      animate="visible"
                      exit="exit"
                      whileHover={{
                        y: -4,
                        transition: { duration: 0.18 },
                      }}
                      onClick={
                        card.codeTitle
                          ? (e) => handleCopy(copyId, card.eyebrow, e)
                          : undefined
                      }
                      data-interactive={card.codeTitle ? 'true' : undefined}
                      className={`w-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-colors ${cardSurfaceClass} ${
                        card.dashed
                          ? 'border-dashed'
                          : isDark
                            ? 'hover:border-[#4CE0C2]/70'
                            : 'hover:border-[#1B7A6E]/60'
                      } ${card.codeTitle ? 'cursor-pointer' : ''}`}
                    >
                      {slide.topAccent && slide.topAccent !== 'none' && (
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 ${
                            slide.topAccent === 'teal' ? 'bg-[#1B7A6E]' : 'bg-[#4CE0C2]'
                          }`}
                        />
                      )}

                      <div className="flex flex-col h-full justify-between gap-3">
                        <div>
                          {card.commandLabel && (
                            <div
                              className={`text-[10px] font-semibold uppercase tracking-widest mb-2 ${
                                isDark ? 'text-[#A5B2C6]' : 'text-[#525B69]'
                              }`}
                            >
                              {card.commandLabel}
                            </div>
                          )}

                          {(card.eyebrow || card.codeTitle) && (
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <div
                                className={`${
                                  card.codeTitle
                                    ? `font-mono text-xs sm:text-[13px] font-medium ${
                                        isDark ? 'text-[#4CE0C2]' : 'text-[#1B7A6E]'
                                      } break-all`
                                    : `text-[11px] font-semibold tracking-wider uppercase ${
                                        isDark
                                          ? 'text-[#4CE0C2]'
                                          : card.eyebrow === 'RAYSSA' ||
                                              card.eyebrow === 'ARTHUR'
                                            ? 'text-[#C85A3F]'
                                            : 'text-[#1B7A6E]'
                                      }`
                                }`}
                              >
                                {card.eyebrow}
                              </div>

                              {card.codeTitle && (
                                <span
                                  className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded border ${
                                    isCopied
                                      ? isDark
                                        ? 'bg-[#4CE0C2] text-[#111A2C] border-[#4CE0C2] font-semibold'
                                        : 'bg-[#1B7A6E] text-white border-[#1B7A6E] font-semibold'
                                      : isDark
                                        ? 'bg-[#111A2C]/70 text-[#A5B2C6] border-[#2B3B58]'
                                        : 'bg-[#F5F2EB] text-[#525B69] border-[#DFDBD2]'
                                  }`}
                                >
                                  {isCopied ? 'Copiado' : 'Copiar'}
                                </span>
                              )}
                            </div>
                          )}

                          {card.title && (
                            <h3
                              className={`font-heading text-[17px] font-semibold leading-snug mb-2 ${
                                isDark ? 'text-[#F5F7FA]' : 'text-[#111A2C]'
                              }`}
                            >
                              {card.title}
                            </h3>
                          )}

                          {card.body && (
                            <p
                              className={`text-[14px] leading-relaxed ${
                                slide.columns === 2 && !card.title
                                  ? isDark
                                    ? 'text-[#E2E8F0] text-[15px]'
                                    : 'text-[#111A2C] text-[15px]'
                                  : mutedTextClass
                              }`}
                            >
                              {card.body}
                            </p>
                          )}

                          {card.paragraphs && (
                            <div className="space-y-3">
                              {card.paragraphs.map((p, pIdx) => (
                                <p
                                  key={pIdx}
                                  className={`text-[14.5px] leading-relaxed ${
                                    isDark ? 'text-[#E2E8F0]' : 'text-[#111A2C]'
                                  }`}
                                >
                                  {p}
                                </p>
                              ))}
                            </div>
                          )}

                          {card.groupedItems && (
                            <div className="space-y-5">
                              {card.groupedItems.map((grp, gIdx) => (
                                <div key={gIdx}>
                                  <div
                                    className={`text-[11px] font-semibold tracking-wider uppercase mb-1 ${
                                      isDark ? 'text-[#4CE0C2]' : 'text-[#1B7A6E]'
                                    }`}
                                  >
                                    {grp.eyebrow}
                                  </div>
                                  <p
                                    className={`text-[15px] leading-relaxed ${
                                      isDark ? 'text-[#E2E8F0]' : 'text-[#111A2C]'
                                    }`}
                                  >
                                    {grp.body}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {card.bigStatement && (
                            <div className="py-4 flex flex-col justify-center">
                              <div className="font-heading text-2xl sm:text-3xl font-normal text-[#111A2C] leading-snug">
                                {card.bigStatement.darkText}
                              </div>
                              <div className="font-heading text-2xl sm:text-3xl font-medium text-[#1B7A6E] leading-snug">
                                {card.bigStatement.accentText}
                              </div>
                            </div>
                          )}

                          {card.stackedTerms && (
                            <div className="py-2 space-y-1.5">
                              {card.stackedTerms.map((term) => (
                                <div
                                  key={term}
                                  className={`font-heading text-2xl sm:text-[28px] font-normal leading-snug ${
                                    isDark ? 'text-[#F5F7FA]' : 'text-[#111A2C]'
                                  }`}
                                >
                                  {term}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {card.subnote && (
                          <div
                            className={`mt-2 pt-3 border-t text-xs leading-relaxed ${
                              isDark ? 'border-[#26344D]' : 'border-[#EAE6DD]'
                            } ${mutedTextClass}`}
                          >
                            {card.subnote}
                          </div>
                        )}
                      </div>
                    </motion.article>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {slide.callout && (
          <div className="min-h-[52px]">
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.div
                  key={`${slide.id}-callout`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                >
                  {calloutBarEl(slide.callout.tone, slide.callout.text)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 2B. SINGLE CARD (Slides 09, 13, 14, 17, 20, 22, 43, 44, 47, 48)
  // =========================================================================
  if (slide.layout === 'single-card') {
    return (
      <div className="flex flex-col gap-6 max-w-5xl">
        <motion.div
          variants={blockVariants}
          initial={initialFlag}
          animate="visible"
          className="mb-1"
        >
          {slide.eyebrow && <div className={`${eyebrowClass} mb-2`}>{slide.eyebrow}</div>}
          <h2 className={titleClass}>{slide.title}</h2>
          {slide.subtitle && (
            <p className={`text-base sm:text-lg mt-2 leading-relaxed ${mutedTextClass}`}>
              {slide.subtitle}
            </p>
          )}
          {slide.showDash && <div className="w-12 h-1 rounded-full bg-[#4CE0C2] mt-4" />}
        </motion.div>

        <div className="min-h-[120px]">
          <AnimatePresence mode="wait">
            {stage >= 2 && (
              <motion.div
                key={`single-card-${slide.id}`}
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
                className={`rounded-2xl p-6 sm:p-8 ${cardSurfaceClass}`}
              >
                <p
                  className={`text-base sm:text-[18px] leading-relaxed ${
                    isDark ? 'text-[#E2E8F0]' : 'text-[#1E293B]'
                  }`}
                >
                  {slide.cardText}
                  {slide.boldHighlight && stage >= 3 && (
                    <>
                      {' '}
                      <motion.strong
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.28 }}
                        className={isDark ? 'text-[#F5F7FA]' : 'text-[#111A2C] font-semibold'}
                      >
                        {slide.boldHighlight}
                      </motion.strong>
                    </>
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {slide.callout && (
          <div className="min-h-[48px]">
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.div
                  key={`single-callout-${slide.id}`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                >
                  <div
                    className={`border-l-3 pl-4 py-1 text-sm leading-relaxed ${
                      isDark
                        ? 'border-[#4CE0C2] text-[#CBD5E1]'
                        : 'border-[#1B7A6E] text-[#525B69]'
                    }`}
                  >
                    {slide.callout.text}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 2C. SPLIT CARDS BULLETS (Slide 12 — CFP + Revisão às Cegas)
  // =========================================================================
  if (slide.layout === 'split-cards-bullets') {
    const firstBullets = slide.leftBullets.slice(0, 3);
    const restBullets = slide.leftBullets.slice(3);

    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left card */}
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className={`rounded-2xl p-6 sm:p-7 ${cardSurfaceClass}`}
          >
            <ul className="space-y-3.5 text-[15px] sm:text-base text-[#1E293B]">
              {firstBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#1B7A6E] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
              {stage >= 2 &&
                restBullets.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-2 w-2 h-2 rounded-full bg-[#1B7A6E] shrink-0" />
                    <span>{b}</span>
                  </motion.li>
                ))}
            </ul>
          </motion.div>

          {/* Right card */}
          <div className={`min-w-0 flex ${stage < 3 ? 'hidden lg:flex' : ''}`}>
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.div
                  key="cfp-blind-card"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className={`w-full rounded-2xl p-6 sm:p-7 ${cardSurfaceClass}`}
                >
                  <div className={`${eyebrowClass} mb-3`}>{slide.rightEyebrow}</div>
                  <p className="text-[15px] sm:text-base text-[#1E293B] leading-relaxed">
                    {slide.rightBody}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2D. CODE TREE (Slide 39 — Estrutura simplificada Karyne)
  // =========================================================================
  if (slide.layout === 'code-tree') {
    return (
      <div className="flex flex-col gap-6 max-w-5xl">
        {headerBlock}

        <motion.div
          variants={blockVariants}
          initial={initialFlag}
          animate="visible"
          className={`rounded-2xl p-6 sm:p-8 ${cardSurfaceClass} space-y-6 font-mono text-sm sm:text-[15px]`}
        >
          <div>
            <div className="text-[#111A2C] font-semibold mb-1.5">{slide.blocks[0].heading}</div>
            <div className="space-y-1 text-[#334155]">
              {slide.blocks[0].lines.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {stage >= 2 && slide.blocks[1] && (
              <motion.div
                key="code-tree-block2"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
                className="pt-4 border-t border-[#DFDBD2]"
              >
                <div className="text-[#1B7A6E] font-semibold mb-1.5">
                  {slide.blocks[1].heading}
                </div>
                <div className="space-y-1 text-[#334155]">
                  {slide.blocks[1].lines.map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    );
  }

  // =========================================================================
  // 2E. GRID 2x2 (Slide 42 — Três ferramentas + lista resumo)
  // =========================================================================
  if (slide.layout === 'grid-2x2') {
    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {/* Card 1 (Stage 1) */}
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className={`rounded-2xl p-5 sm:p-6 ${cardSurfaceClass}`}
          >
            <div className="text-[11px] font-mono font-semibold tracking-wider uppercase text-[#1B7A6E] mb-2">
              {slide.cards[0].eyebrow}
            </div>
            <p className="text-[15px] text-[#1E293B] leading-relaxed">{slide.cards[0].body}</p>
          </motion.div>

          {/* Card 2 (Stage 2) */}
          <div className={`min-w-0 flex ${stage < 2 ? 'hidden md:flex' : ''}`}>
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.div
                  key="g2x2-c2"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className={`w-full rounded-2xl p-5 sm:p-6 ${cardSurfaceClass}`}
                >
                  <div className="text-[11px] font-mono font-semibold tracking-wider uppercase text-[#1B7A6E] mb-2">
                    {slide.cards[1].eyebrow}
                  </div>
                  <p className="text-[15px] text-[#1E293B] leading-relaxed">
                    {slide.cards[1].body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Card 3 (Stage 2) */}
          <div className={`min-w-0 flex ${stage < 2 ? 'hidden md:flex' : ''}`}>
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.div
                  key="g2x2-c3"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className={`w-full rounded-2xl p-5 sm:p-6 ${cardSurfaceClass}`}
                >
                  <div className="text-[11px] font-mono font-semibold tracking-wider uppercase text-[#1B7A6E] mb-2">
                    {slide.cards[2].eyebrow}
                  </div>
                  <p className="text-[15px] text-[#1E293B] leading-relaxed">
                    {slide.cards[2].body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Card 4 Summary List (Stage 3) */}
          <div className={`min-w-0 flex ${stage < 3 ? 'hidden md:flex' : ''}`}>
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.div
                  key="g2x2-summary"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className={`w-full rounded-2xl p-5 sm:p-6 flex flex-col justify-center font-mono text-lg sm:text-xl font-medium text-[#111A2C] space-y-1 ${cardSurfaceClass}`}
                >
                  {slide.summaryLines.map((ln) => (
                    <div key={ln}>{ln}</div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. SPLIT HIGHLIGHT (Slides 03, 08, 09, 11, 24)
  // =========================================================================
  if (slide.layout === 'split-highlight') {
    if (slide.leftVariant === 'cfp-big') {
      return (
        <div className="flex flex-col gap-8">
          {headerBlock}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              variants={blockVariants}
              initial={initialFlag}
              animate="visible"
              className="lg:col-span-5 flex flex-col gap-4 py-4"
            >
              <div className="font-heading text-5xl sm:text-6xl font-normal tracking-tight text-[#F5F7FA]">
                {slide.leftHeading}
              </div>
              <div className="w-12 h-1 rounded-full bg-[#4CE0C2]" />
              {slide.leftLines?.map((ln, idx) => (
                <div key={idx} className="text-lg italic text-[#CBD5E1]">
                  {ln.replace(/\*/g, '')}
                </div>
              ))}
            </motion.div>

            <div className="lg:col-span-7 min-h-[140px]">
              <AnimatePresence mode="wait">
                {stage >= 2 && (
                  <motion.div
                    key="cfp-big-right"
                    variants={blockVariants}
                    initial={initialFlag}
                    animate="visible"
                    exit="exit"
                    className={`rounded-2xl p-7 sm:p-8 ${cardSurfaceClass}`}
                  >
                    <p className="text-lg sm:text-xl text-[#E2E8F0] leading-relaxed">
                      {slide.rightSubtext}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      );
    }

    const splitIdx = Math.ceil(slide.rightChecks.length / 2);
    const checksFirst = slide.rightChecks.slice(0, splitIdx);
    const checksRest = slide.rightChecks.slice(splitIdx);

    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Featured Card (Stage 1) */}
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className={`lg:col-span-6 rounded-2xl p-8 relative overflow-hidden ${cardSurfaceClass}`}
          >
            {slide.leftVariant === 'key-idea' && (
              <div>
                <div className={`${eyebrowClass} mb-4`}>{slide.leftEyebrow}</div>
                <div className="font-heading text-2xl sm:text-3xl font-medium text-[#111A2C] leading-snug mb-4">
                  {slide.leftHeading}
                </div>
                {slide.leftLines?.map((l, i) => (
                  <p key={i} className={`text-sm sm:text-base leading-relaxed ${mutedTextClass}`}>
                    {l}
                  </p>
                ))}
              </div>
            )}

            {slide.leftVariant === 'flow-pills' && slide.leftFlowPills && (
              <div className="py-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                {slide.leftFlowPills.map((pill, i) => (
                  <React.Fragment key={pill}>
                    <span className="text-xs sm:text-[13px] font-semibold tracking-wider text-[#1B7A6E] uppercase">
                      {pill}
                    </span>
                    {i < slide.leftFlowPills!.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#C85A3F]" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            {slide.leftVariant === 'cfp-stamp' && (
              <div className="relative min-h-[210px] flex flex-col justify-between">
                <div>
                  <div className={`${eyebrowClass} mb-5`}>{slide.leftEyebrow}</div>
                  <div className="space-y-1.5">
                    {slide.leftLines?.map((line, i) => (
                      <div key={i} className="font-heading text-2xl font-medium text-[#F5F7FA]">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="self-end mt-6">
                  <CfpStamp />
                </div>
              </div>
            )}

            {slide.leftVariant === 'postgres-cylinder' && <PostgresCylinderDiagram />}
          </motion.div>

          {/* Right Explanation + Checkmarks (Stages 2 & 3) */}
          <div className="lg:col-span-6 flex flex-col gap-4 min-h-[200px] justify-center">
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.div
                  key={`${slide.id}-right-main`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="flex flex-col gap-2"
                >
                  <h3
                    className={`font-heading text-2xl font-medium ${
                      isDark ? 'text-[#F5F7FA]' : 'text-[#111A2C]'
                    }`}
                  >
                    {slide.rightHeading}
                  </h3>
                  {slide.rightSubtext && (
                    <p
                      className={`text-base leading-relaxed ${
                        isDark ? 'text-[#D7E0EE]' : 'text-[#334155]'
                      }`}
                    >
                      {slide.rightSubtext}
                    </p>
                  )}
                  {slide.rightSubnote && (
                    <p className={`text-xs leading-relaxed ${mutedTextClass}`}>
                      {slide.rightSubnote}
                    </p>
                  )}

                  {checksFirst.length > 0 && (
                    <ul className="space-y-3 mt-2">
                      {checksFirst.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15px]">
                          <Check
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              isDark ? 'text-[#4CE0C2]' : 'text-[#1B7A6E]'
                            }`}
                          />
                          <span className={mutedTextClass}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {stage >= 3 && checksRest.length > 0 && (
                <motion.ul
                  key={`${slide.id}-right-rest`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="space-y-3"
                >
                  {checksRest.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[15px]">
                      <Check
                        className={`w-4 h-4 mt-1 shrink-0 ${
                          isDark ? 'text-[#4CE0C2]' : 'text-[#1B7A6E]'
                        }`}
                      />
                      <span className={mutedTextClass}>{item}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. COMPARISON (Slide 05)
  // =========================================================================
  if (slide.layout === 'comparison') {
    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className="rounded-2xl p-6 bg-[#FCFBFA] border border-[#DFDBD2] flex flex-col justify-between gap-6"
          >
            <div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-[#C85A3F] mb-3">
                {slide.leftLabel}
              </div>
              <p className="text-base text-[#111A2C] leading-relaxed">{slide.leftPrompt}</p>
            </div>
            <div className="rounded-xl bg-[#35232B] px-5 py-4 text-sm text-[#F5F7FA]">
              {slide.leftOutput}
            </div>
          </motion.div>

          <div className={`min-w-0 flex ${stage < 2 ? 'hidden lg:flex' : ''}`}>
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.div
                  key="comparison-right"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="w-full rounded-2xl p-6 bg-[#FCFBFA] border border-[#DFDBD2] flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="text-[11px] font-semibold tracking-widest uppercase text-[#1B7A6E] mb-3">
                      {slide.rightLabel}
                    </div>
                    <p className="text-base text-[#111A2C] leading-relaxed">
                      {slide.rightPrompt}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#0E2931] px-5 py-4 text-sm text-[#F5F7FA] leading-relaxed">
                    {slide.rightOutput}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="min-h-[24px]">
          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.p
                key="comparison-note"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
                className="text-xs text-[#525B69]"
              >
                {slide.bottomNote}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. QR CENTER (Slide 07)
  // =========================================================================
  if (slide.layout === 'qr-center') {
    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="flex flex-col items-center justify-center py-4 gap-5">
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className="bg-white p-5 rounded-xl shadow-lg"
          >
            <QRCodeSVG value={slide.url} size={220} level="M" bgColor="#FFFFFF" fgColor="#111A2C" />
          </motion.div>

          <div className="min-h-[32px]">
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.a
                  key="qr-center-url"
                  href={slide.url}
                  target="_blank"
                  rel="noreferrer"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="inline-flex items-center gap-2 text-lg sm:text-xl font-medium text-[#4CE0C2] underline underline-offset-4 hover:opacity-85 transition-opacity"
                >
                  <span>{slide.url}</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              )}
            </AnimatePresence>
          </div>

          <div className="min-h-[24px]">
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.p
                  key="qr-center-caption"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="text-xs text-[#A5B2C6]"
                >
                  Material base consultado pelo time durante os estudos iniciais de engenharia de prompt.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6. QR SPLIT (Slide 31)
  // =========================================================================
  if (slide.layout === 'qr-split') {
    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              variants={blockVariants}
              initial={initialFlag}
              animate="visible"
              className="space-y-5"
            >
              {slide.sections.map((sec, idx) => (
                <div key={idx}>
                  <h3 className="font-heading text-2xl font-medium text-[#111A2C] mb-1.5">
                    {sec.heading}
                  </h3>
                  <p className="text-base text-[#525B69] leading-relaxed">
                    {sec.body}{' '}
                    {sec.boldSuffix && (
                      <strong className="text-[#111A2C] font-semibold">{sec.boldSuffix}</strong>
                    )}
                  </p>
                </div>
              ))}
            </motion.div>

            <div className="min-h-[40px]">
              <AnimatePresence mode="wait">
                {stage >= 2 && (
                  <motion.div
                    key="qr-split-ethics"
                    variants={blockVariants}
                    initial={initialFlag}
                    animate="visible"
                    exit="exit"
                    className="border-l-3 border-[#C85A3F] pl-4 py-1 text-sm text-[#525B69]"
                  >
                    {slide.ethicalNote}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[250px] gap-3">
            <AnimatePresence mode="wait">
              {stage >= 3 && (
                <motion.div
                  key="qr-split-code"
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  className="flex flex-col items-center gap-3"
                >
                  <div className="bg-white p-5 rounded-xl border border-[#DFDBD2] shadow-sm">
                    <QRCodeSVG
                      value={slide.url}
                      size={210}
                      level="M"
                      bgColor="#FFFFFF"
                      fgColor="#111A2C"
                    />
                  </div>
                  <a
                    href={slide.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-[#1B7A6E] hover:underline flex items-center gap-1"
                  >
                    <span>analyse.kmi.open.ac.uk/open-dataset</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 7. EDITORIAL TEXT
  // =========================================================================
  if (slide.layout === 'editorial-text') {
    return (
      <div className="flex flex-col gap-6 max-w-5xl">
        {headerBlock}

        <div className="space-y-5 text-base sm:text-[18px] leading-relaxed text-[#E2E8F0]">
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            className="space-y-5"
          >
            <p>{slide.paragraphs[0]}</p>
            <p>{slide.paragraphs[1]}</p>
          </motion.div>

          <AnimatePresence mode="wait">
            {stage >= 2 && (
              <motion.p
                key={`${slide.id}-p3`}
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
              >
                {slide.paragraphs[2]}
              </motion.p>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.p
                key={`${slide.id}-p4`}
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
              >
                {slide.paragraphs[3]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 8. TWO COLUMN BARS (Theme-aware for both Dark & Light slides!)
  // =========================================================================
  if (slide.layout === 'two-column-bars') {
    const col1 = slide.columns[0];
    const col2 = slide.columns[1];
    const barColor1 = toneColor(col1.barTone, isDark);
    const barColor2 = toneColor(col2.barTone, isDark);

    const col2Bullets = col2.bullets ?? [];
    const col2First = col2Bullets.slice(0, Math.max(1, col2Bullets.length - 1));
    const col2Last = col2Bullets.slice(Math.max(1, col2Bullets.length - 1));

    const col2Pars = col2.paragraphs ?? [];
    const col2ParFirst = col2Pars.slice(0, 1);
    const col2ParLast = col2Pars.slice(1);

    const colHeadingClass = isDark
      ? 'font-heading text-2xl sm:text-3xl font-semibold text-[#F5F7FA] leading-tight'
      : 'font-heading text-2xl sm:text-3xl font-semibold text-[#111A2C] leading-tight';

    const colParaClass = isDark
      ? 'text-[15px] leading-relaxed text-[#CBD5E1]'
      : 'text-[15px] leading-relaxed text-[#334155]';

    const colBulletLabelClass = isDark
      ? 'text-[#F5F7FA] font-semibold block'
      : 'text-[#111A2C] font-semibold block';

    const colBulletTextClass = isDark ? 'text-[#A5B2C6]' : 'text-[#525B69]';

    const colBulletLastTextClass = isDark ? 'text-[#D7E0EE]' : 'text-[#334155]';

    return (
      <div className="flex flex-col gap-8">
        {headerBlock}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Bar Column (Stage 1) */}
          <motion.div
            variants={blockVariants}
            initial={initialFlag}
            animate="visible"
            style={{ borderLeftColor: barColor1 }}
            className="lg:col-span-5 border-l-4 pl-6 py-1 flex flex-col gap-3"
          >
            <div
              style={{ color: barColor1 }}
              className="text-[11px] font-semibold tracking-[0.22em] uppercase"
            >
              {col1.eyebrow}
            </div>
            <h3 className={colHeadingClass}>{col1.heading}</h3>
            {col1.paragraphs?.map((p, idx) => (
              <p key={idx} className={colParaClass}>
                {p}
              </p>
            ))}
            {col1.bullets && (
              <ul className="space-y-3 mt-1">
                {col1.bullets.map((b, idx) => (
                  <li key={idx} className="text-sm leading-relaxed">
                    {b.label && <strong className={colBulletLabelClass}>{b.label}</strong>}
                    <span className={colBulletTextClass}>{b.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>

          {/* Right Bar Column (Stages 2 & 3) */}
          <div className="lg:col-span-7 min-h-[200px]">
            <AnimatePresence mode="wait">
              {stage >= 2 && (
                <motion.div
                  key={`${slide.id}-col2`}
                  variants={blockVariants}
                  initial={initialFlag}
                  animate="visible"
                  exit="exit"
                  style={{ borderLeftColor: barColor2 }}
                  className="border-l-4 pl-6 py-1 flex flex-col gap-3"
                >
                  <div
                    style={{ color: barColor2 }}
                    className="text-[11px] font-semibold tracking-[0.22em] uppercase"
                  >
                    {col2.eyebrow}
                  </div>
                  <h3 className={colHeadingClass}>{col2.heading}</h3>

                  {col2ParFirst.map((p, idx) => (
                    <p key={idx} className={colParaClass}>
                      {p}
                    </p>
                  ))}

                  {col2First.length > 0 && (
                    <ul className="space-y-3 mt-1">
                      {col2First.map((b, idx) => (
                        <li key={idx} className="text-sm leading-relaxed">
                          {b.label && <strong className={colBulletLabelClass}>{b.label}</strong>}
                          <span className={colBulletTextClass}>{b.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <AnimatePresence mode="wait">
                    {stage >= 3 && (col2ParLast.length > 0 || col2Last.length > 0) && (
                      <motion.div
                        key={`${slide.id}-col2-rest`}
                        variants={blockVariants}
                        initial={initialFlag}
                        animate="visible"
                        exit="exit"
                        className="flex flex-col gap-3 pt-1"
                      >
                        {col2ParLast.map((p, idx) => (
                          <p key={idx} className={colParaClass}>
                            {p}
                          </p>
                        ))}
                        {col2Last.map((b, idx) => (
                          <div key={idx} className="text-sm leading-relaxed">
                            {b.label && (
                              <strong
                                style={{ color: barColor2 }}
                                className="font-semibold block"
                              >
                                {b.label}
                              </strong>
                            )}
                            <span className={colBulletLastTextClass}>{b.text}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 9. AGENT FORMULA (Slide 32)
  // =========================================================================
  if (slide.layout === 'agent-formula') {
    return (
      <div className="flex flex-col gap-8">
        {headerBlock}

        <motion.div
          variants={blockVariants}
          initial={initialFlag}
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-3 py-4"
        >
          {slide.tokens.map((token) => (
            <React.Fragment key={token}>
              <div className="px-5 py-3 rounded-xl bg-[#19243A] border border-[#2B3B58] text-xs font-semibold tracking-wider text-[#A5B2C6]">
                {token}
              </div>
              <span className="text-[#F47C5E] font-bold text-lg">+</span>
            </React.Fragment>
          ))}
          <div className="px-6 py-3 rounded-xl bg-[#4CE0C2] text-xs font-bold tracking-wider text-[#111A2C] shadow-[0_8px_24px_-6px_rgba(76,224,194,0.45)]">
            {slide.resultToken}
          </div>
        </motion.div>

        <div className="min-h-[40px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {stage >= 2 && (
              <motion.p
                key="formula-tagline"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
                className="text-center text-lg sm:text-xl text-[#F5F7FA]"
              >
                {slide.taglineBefore}{' '}
                <span className="text-[#4CE0C2] font-semibold">{slide.taglineAccent}</span>{' '}
                {slide.taglineAfter}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="min-h-[54px]">
          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.div
                key="formula-callout"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
              >
                {calloutBarEl(slide.callout.tone, slide.callout.text)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 10. REACT CIRCLES (Slide 33)
  // =========================================================================
  if (slide.layout === 'react-circles') {
    const circleStroke = (tone: 'teal' | 'terracotta' | 'periwinkle') =>
      tone === 'teal'
        ? { border: 'border-[#1B7A6E]', text: 'text-[#1B7A6E]' }
        : tone === 'terracotta'
          ? { border: 'border-[#C85A3F]', text: 'text-[#C85A3F]' }
          : { border: 'border-[#788CE3]', text: 'text-[#788CE3]' };

    return (
      <div className="flex flex-col gap-6">
        {headerBlock}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center py-4 max-w-4xl mx-auto w-full">
          {slide.circles.map((c, idx) => {
            const st = circleStroke(c.tone);
            const showCircle = stage >= idx + 1;
            return (
              <div key={c.label} className="min-h-[220px] flex items-center justify-center relative">
                <AnimatePresence mode="wait">
                  {showCircle && (
                    <motion.div
                      key={`circle-${idx}`}
                      variants={blockVariants}
                      initial={initialFlag}
                      animate="visible"
                      exit="exit"
                      whileHover={{ scale: 1.04 }}
                      className={`w-52 h-52 rounded-full bg-white border-2 ${st.border} flex flex-col items-center justify-center text-center p-5 shadow-xs relative`}
                    >
                      <span className={`font-heading text-3xl font-medium ${st.text} mb-1`}>
                        {c.letter}
                      </span>
                      <span className="font-heading text-base font-semibold text-[#111A2C]">
                        {c.label}
                      </span>
                      <span className="text-xs text-[#525B69] mt-1">{c.sub}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                {idx < 2 && stage >= idx + 2 && (
                  <ArrowRight
                    className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C85A3F]"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 11. ORBITAL DOMAINS (Slide 34)
  // =========================================================================
  if (slide.layout === 'orbital-domains') {
    return (
      <div className="flex flex-col gap-5">
        {headerBlock}

        <div className="min-h-[290px]">
          {stage >= 1 && (
            <OrbitalDomainsDiagram
              centerTitle={slide.centerTitle}
              centerSub={slide.centerSub}
              satellites={stage >= 2 ? slide.satellites : []}
            />
          )}
        </div>

        <div className="min-h-[52px]">
          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.div
                key="orbital-callout"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
              >
                {calloutBarEl(slide.callout.tone, slide.callout.text)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 12. DEMO CASES INTERACTIVE (Slide 55 — KENNETH LIVE DEMO)
  // =========================================================================
  if (slide.layout === 'demo-cases') {
    return (
      <div className="flex flex-col gap-5">
        <div className="mb-1">
          {slide.eyebrow && <div className={`${eyebrowClass} mb-2`}>{slide.eyebrow}</div>}
          <h2 className={titleClass}>{slide.title}</h2>
          <p className="text-sm text-[#A5B2C6] mt-2">{slide.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {slide.cases.map((item, idx) => {
            const showCase = stage >= idx + 1;
            const isOpen = Boolean(openOutcomes[idx]);
            const tagHex = toneColor(item.tagTone, true);
            const copyKey = `demo-q-${idx}`;
            const isCopied = copiedKey === copyKey;

            return (
              <div key={idx} className={`min-w-0 flex ${!showCase ? 'hidden md:flex' : ''}`}>
                <AnimatePresence mode="wait">
                  {showCase && (
                    <motion.div
                      key={`demo-case-${idx}`}
                      variants={blockVariants}
                      initial={initialFlag}
                      animate="visible"
                      exit="exit"
                      onClick={() =>
                        setOpenOutcomes((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      data-interactive="true"
                      className="w-full rounded-2xl bg-[#19243A] border border-[#2B3B58] hover:border-[#4CE0C2]/70 p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            style={{ color: tagHex }}
                            className="text-[11px] font-semibold tracking-wider uppercase"
                          >
                            {item.number}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleCopy(copyKey, item.query, e)}
                            className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[#111A2C] text-[#A5B2C6] hover:text-[#4CE0C2] border border-[#2B3B58] cursor-pointer"
                          >
                            {isCopied ? (
                              <span className="text-[#4CE0C2]">Copiado</span>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="text-[11px] uppercase tracking-wide text-[#A5B2C6] mb-1.5">
                          {item.type}
                        </div>

                        <div className="font-mono text-[13px] text-[#F5F7FA] bg-[#111A2C]/90 rounded-lg p-3 border border-[#26344D] leading-relaxed">
                          “{item.query}”
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#4CE0C2] pt-2 border-t border-[#26344D]">
                          <span>Resultado esperado</span>
                          {isOpen ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="text-xs text-[#D7E0EE] leading-relaxed mt-2 overflow-hidden"
                            >
                              {item.expectedOutcome}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="min-h-[50px]">
          <AnimatePresence mode="wait">
            {stage >= 3 && (
              <motion.div
                key="demo-callout"
                variants={blockVariants}
                initial={initialFlag}
                animate="visible"
                exit="exit"
              >
                {calloutBarEl(slide.callout.tone, slide.callout.text)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 13. CONCLUSION & REFERENCES (Slide 56)
  // =========================================================================
  return (
    <div className="flex flex-col gap-5">
      {headerBlock}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {slide.summaryCards.map((card, idx) => {
          const threshold = idx <= 1 ? 1 : 2;
          const show = stage >= threshold;
          return (
            <div key={idx} className="min-w-0 flex">
              <AnimatePresence mode="wait">
                {show && (
                  <motion.div
                    key={`conc-c-${idx}`}
                    variants={blockVariants}
                    initial={initialFlag}
                    animate="visible"
                    exit="exit"
                    className={`w-full rounded-2xl p-4 flex flex-col justify-between ${cardSurfaceClass}`}
                  >
                    <div>
                      <div className="text-[10.5px] font-semibold tracking-wider uppercase text-[#1B7A6E] mb-2">
                        {card.eyebrow}
                      </div>
                      <h3 className="font-heading text-base font-semibold text-[#111A2C] mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#525B69] leading-relaxed">{card.body}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="min-h-[140px]">
        <AnimatePresence mode="wait">
          {stage >= 3 && (
            <motion.div
              key="conc-refs-box"
              variants={blockVariants}
              initial={initialFlag}
              animate="visible"
              exit="exit"
              className="rounded-2xl bg-[#FCFBFA] border border-[#DFDBD2] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-1.5 flex-1">
                <div className="text-[11px] font-semibold tracking-widest uppercase text-[#1B7A6E] mb-2">
                  REFERÊNCIAS ESSENCIAIS
                </div>
                {slide.references.map((ref, idx) => (
                  <p key={idx} className="text-xs text-[#525B69] leading-relaxed">
                    {ref}
                  </p>
                ))}
              </div>

              <div className="shrink-0 rounded-xl bg-[#111A2C] text-[#F5F7FA] px-6 py-4 text-center">
                <div className="font-heading text-lg font-semibold text-[#4CE0C2]">
                  {slide.closingMessage}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
