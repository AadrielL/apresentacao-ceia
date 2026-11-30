import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Terminal as TerminalIcon, Play, ChevronUp } from 'lucide-react';
import type { TerminalBlockData } from '../types/slides';

interface TerminalWidgetProps {
  terminal: TerminalBlockData;
  skipInitialAnim: boolean;
}

export const terminalMaterializeVariants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.97,
    filter: 'blur(6px)',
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
    y: 22,
    scale: 0.97,
    filter: 'blur(6px)',
    transition: {
      duration: 0.3,
      ease: [0.64, 0, 0.78, 0] as const,
    },
  },
};

export const TerminalWidget: React.FC<TerminalWidgetProps> = ({ terminal, skipInitialAnim }) => {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  // Collapse output smoothly when terminal content changes across slides
  useEffect(() => {
    setShowOutput(false);
    setCopied(false);
  }, [terminal.command]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(terminal.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <motion.div
      variants={terminalMaterializeVariants}
      initial={skipInitialAnim ? false : 'hidden'}
      animate="visible"
      exit="exit"
      className="rounded-xl bg-[#0B1F3A] border border-[#1D4E89]/60 shadow-[0_12px_28px_-8px_rgba(11,31,58,0.3)] overflow-hidden"
    >
      {/* Terminal Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#08172C] border-b border-[#1D4E89]/40">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B85C74]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5C2CC]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
          </div>
          <TerminalIcon className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" />
          <span className="text-[11px] font-semibold text-[#E4EFFA] truncate">
            {terminal.title}
          </span>
          <span className="hidden sm:inline-block font-mono text-[10.5px] text-[#94A3B8] bg-[#112A4C] px-2 py-0.5 rounded">
            {terminal.cwd}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowOutput((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold text-white bg-[#6E0E2A] hover:bg-[#8E183A] transition-colors cursor-pointer"
          >
            {showOutput ? (
              <>
                <ChevronUp className="w-3 h-3" />
                <span>Ocultar Saida</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>Ver Saida</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#E4EFFA] bg-[#16345C] hover:bg-[#1D4E89] border border-[#2A4E7E] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#4ADE80]" />
                <span className="text-[#4ADE80]">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Command Body */}
      <div className="px-4 py-2.5 font-mono text-[12px] leading-relaxed text-[#F0F6FC] overflow-x-auto">
        <div className="flex items-start gap-2">
          <span className="text-[#E5C2CC] font-bold select-none shrink-0">$</span>
          <code className="whitespace-pre-wrap break-all text-[#E0F2FE]">{terminal.command}</code>
        </div>
      </div>

      {/* Collapsible Verified Output */}
      <AnimatePresence initial={false}>
        {showOutput && (
          <motion.div
            key="terminal-output"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#1D4E89]/40 bg-[#061224]"
          >
            <pre className="px-4 py-2.5 font-mono text-[11px] leading-relaxed text-[#CBD5E1] overflow-x-auto whitespace-pre">
              {terminal.output}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
