import React from 'react';
import { motion } from 'framer-motion';
import type { ToolId } from '../types/slides';

interface TechIconProps {
  id: ToolId;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ id, className = 'w-4 h-4' }) => {
  switch (id) {
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.62 11.11L12.89 2.38a1.29 1.29 0 0 0-1.82 0L9.26 4.19l2.3 2.3a1.53 1.53 0 0 1 1.94 1.95l2.22 2.22a1.53 1.53 0 1 1-.92.86l-2.07-2.07v5.45a1.53 1.53 0 1 1-1.26-.05V9.32a1.53 1.53 0 0 1-.83-2.01L8.38 5.06 2.38 11.07a1.29 1.29 0 0 0 0 1.82l8.73 8.73a1.29 1.29 0 0 0 1.82 0l8.69-8.69a1.29 1.29 0 0 0 0-1.82z"
            fill="#F05032"
          />
        </svg>
      );

    case 'gitlab':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51 1.22 3.78a.84.84 0 0 1-.3.92z" fill="#E24329" />
          <path d="M12 22.13l4.05-12.46H7.95L12 22.13z" fill="#FC6D26" />
          <path d="M12 22.13L7.95 9.67H2.27L12 22.13z" fill="#FCA326" />
          <path d="M2.27 9.67l-1.22 3.78a.84.84 0 0 0 .3.94L12 22.13 2.27 9.67z" fill="#FC6D26" />
          <path d="M12 22.13l4.05-12.46h5.68L12 22.13z" fill="#FCA326" />
        </svg>
      );

    case 'terminal':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="3.5" width="20" height="17" rx="3" fill="#0B1F3A" />
          <path d="M6.5 9l3.5 3-3.5 3" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 15h5" stroke="#E5C2CC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'markdown':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="2.5" stroke="#0B1F3A" strokeWidth="1.8" fill="#F0F6FC" />
          <path d="M5.5 15V9l2.5 3 2.5-3v6M16.5 9v5.5m0 0l-2-2m2 2l2-2" stroke="#6E0E2A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4E89" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#6E0E2A" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12 7.52 7.52 12 2 12c5.52 0 10 4.48 10 10 0-5.52 4.48-10 10-10-5.52 0-10-4.48-10-10z"
            fill="url(#geminiGrad)"
          />
        </svg>
      );

    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.75l3.1 1.8v3.6L12 9.95 8.9 8.15v-3.6L12 2.75zm5.8 3.35l3.1 1.8v3.6l-3.1 1.8-3.1-1.8v-3.6l3.1-1.8zm-11.6 0l3.1 1.8v3.6l-3.1 1.8-3.1-1.8v-3.6l3.1-1.8zm5.8 6.7l3.1 1.8v3.6l-3.1 1.8-3.1-1.8v-3.6l3.1-1.8zm5.8-1.1l3.1 1.8v3.6l-3.1 1.8-3.1-1.8v-3.6l3.1-1.8zm-11.6 0l3.1 1.8v3.6l-3.1 1.8-3.1-1.8v-3.6l3.1-1.8z"
            stroke="#0F766E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="#0F766E" />
        </svg>
      );

    case 'json':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8.5 5C6.8 5 6.5 6 6.5 7.5v2.2c0 1.2-.8 1.8-1.5 2.3.7.5 1.5 1.1 1.5 2.3v2.2C6.5 18 6.8 19 8.5 19" stroke="#6E0E2A" strokeWidth="2" strokeLinecap="round" />
          <path d="M15.5 5c1.7 0 2 1 2 2.5v2.2c0 1.2.8 1.8 1.5 2.3-.7.5-1.5 1.1-1.5 2.3v2.2c0 1.5-.3 2.5-2 2.5" stroke="#1D4E89" strokeWidth="2" strokeLinecap="round" />
          <circle cx="10.5" cy="12" r="1.2" fill="#0B1F3A" />
          <circle cx="13.5" cy="12" r="1.2" fill="#0B1F3A" />
        </svg>
      );

    case 'xml':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 8L3.5 12l4 4M16.5 8l4 4-4 4M13.5 6.5l-3 11" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M11.9 2.5c-4.2 0-3.9 1.8-3.9 1.8v1.9h4v.6H6.4S3.5 6.5 3.5 10.6c0 4.1 2.5 4 2.5 4h1.5v-1.9s-.1-2.5 2.5-2.5h4s2.2 0 2.2-2.1V4.7s.3-2.2-4.3-2.2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" fill="#2563EB" />
          <path d="M12.1 21.5c4.2 0 3.9-1.8 3.9-1.8v-1.9h-4v-.6h5.6s2.9.3 2.9-3.8c0-4.1-2.5-4-2.5-4h-1.5v1.9s.1 2.5-2.5 2.5h-4s-2.2 0-2.2 2.1v3.4s-.3 2.2 4.3 2.2zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z" fill="#D97706" />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M10.5 7.5h2.5v2.2h-2.5V7.5zm-3 0H10v2.2H7.5V7.5zm0 2.7H10v2.2H7.5v-2.2zm-3 0H7v2.2H4.5v-2.2zm6 0H13v2.2h-2.5v-2.2zm3 0H16v2.2h-2.5v-2.2zm-3-5.4H13V7h-2.5V4.8z" fill="#0284C7" />
          <path d="M21.5 12.6c-.6-.4-1.8-.5-2.7-.2-.2-1.1-.9-2-1.9-2.5-.3.5-.6 1.5-.2 2.5-.4.2-1 .5-2 .5H2.8c-.2 2.7 1.3 6.2 5.9 6.2 4.6 0 8.5-2.2 10.5-5.8.8.1 1.9.1 2.3-.7z" fill="#0369A1" />
        </svg>
      );

    case 'compose':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="7.5" height="6.5" rx="1.2" fill="#0284C7" />
          <rect x="13.5" y="4" width="7.5" height="6.5" rx="1.2" fill="#1D4E89" />
          <rect x="8.25" y="13.5" width="7.5" height="6.5" rx="1.2" fill="#6E0E2A" />
          <path d="M6.75 10.5v2.5h5.25m5.25-2.5v2.5H12" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#1D4E89" />
          <path d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="#1D4E89" strokeWidth="1.8" fill="#E4EFFA" />
          <path d="M4.5 11.5v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5.5" stroke="#1D4E89" strokeWidth="1.8" fill="#F0F6FC" />
          <path d="M12 14.5v5.5" stroke="#6E0E2A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="4" width="2.8" height="7" rx="0.8" fill="#150458" />
          <rect x="5" y="13" width="2.8" height="2.8" rx="0.8" fill="#E70488" />
          <rect x="5" y="17.5" width="2.8" height="2.5" rx="0.8" fill="#150458" />
          <rect x="10.6" y="7.5" width="2.8" height="12.5" rx="0.8" fill="#150458" />
          <rect x="16.2" y="4" width="2.8" height="5.5" rx="0.8" fill="#150458" />
          <rect x="16.2" y="11" width="2.8" height="2.8" rx="0.8" fill="#FFCA00" />
          <rect x="16.2" y="15.5" width="2.8" height="4.5" rx="0.8" fill="#150458" />
        </svg>
      );

    case 'sqlalchemy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 7.5L12 3.5l7.5 4v9L12 20.5l-7.5-4v-9z" fill="#F9EDF0" stroke="#6E0E2A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8.5 11.5h7M8.5 14.5h4.5" stroke="#6E0E2A" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15" cy="9" r="1.3" fill="#1D4E89" />
        </svg>
      );

    case 'wsl':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#E95420" strokeWidth="2.2" />
          <circle cx="12" cy="3.5" r="1.8" fill="#E95420" stroke="#FFFFFF" strokeWidth="0.8" />
          <circle cx="4.8" cy="16" r="1.8" fill="#E95420" stroke="#FFFFFF" strokeWidth="0.8" />
          <circle cx="19.2" cy="16" r="1.8" fill="#E95420" stroke="#FFFFFF" strokeWidth="0.8" />
        </svg>
      );

    case 'pgadmin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#EFF6FF" stroke="#1D4E89" strokeWidth="1.8" />
          <path d="M3 9h18M9 9v11" stroke="#1D4E89" strokeWidth="1.6" />
          <circle cx="15" cy="14.5" r="2.2" fill="#6E0E2A" />
        </svg>
      );

    case 'oulad':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#1D4E89" />
          <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="#0284C7" />
          <rect x="16.5" y="4.5" width="3.5" height="15.5" rx="1" fill="#6E0E2A" />
          <path d="M4 10l5.5-3 4.5 1.5L19.5 3" stroke="#0B1F3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'scholar':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4L2 9.5l10 5.5 10-5.5L12 4z" fill="#2563EB" />
          <path d="M6 12v5.2c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8V12l-6 3.3L6 12z" fill="#1D4E89" />
          <path d="M20.5 10.2v6" stroke="#6E0E2A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'sbc':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#F0F6FC" stroke="#1D4E89" strokeWidth="1.8" />
          <circle cx="12" cy="7.5" r="1.8" fill="#6E0E2A" />
          <circle cx="8" cy="14.5" r="1.8" fill="#1D4E89" />
          <circle cx="16" cy="14.5" r="1.8" fill="#1D4E89" />
          <path d="M12 7.5l-4 7m4-7l4 7m-8 0h8" stroke="#0B1F3A" strokeWidth="1.4" />
        </svg>
      );

    case 'nlp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 19V5m0 14h16" stroke="#0B1F3A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 19l8-11M4 19l14-5" stroke="#6E0E2A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.2 12.2a6.5 6.5 0 0 1 3.5 3.6" stroke="#1D4E89" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="8" r="1.8" fill="#6E0E2A" />
          <circle cx="18" cy="14" r="1.8" fill="#1D4E89" />
        </svg>
      );

    case 'wikicfp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.7" />
          <path d="M4 8.5h16M8 2.5v3M16 2.5v3" stroke="#6E0E2A" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M8 12.5h8M8 16h5" stroke="#1D4E89" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};

interface ToolBadgeProps {
  id: ToolId;
  label: string;
}

export const ToolBadge: React.FC<ToolBadgeProps> = ({ id, label }) => {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.04 }}
      transition={{ duration: 0.18 }}
      className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-[#D4E4F4] shadow-xs hover:border-[#B85C74] hover:shadow-sm transition-colors select-none"
    >
      <TechIcon id={id} className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </motion.div>
  );
};
