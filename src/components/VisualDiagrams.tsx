import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const OrbitalHeroDiagram: React.FC = () => {
  return (
    <div className="relative w-full max-w-[440px] aspect-[4/3] flex items-center justify-center select-none mx-auto">
      <svg viewBox="0 0 420 300" className="w-full h-full overflow-visible" aria-hidden="true">
        {/* Three concentric thin orbital ellipses matching colleague cover slide */}
        <ellipse
          cx="225"
          cy="150"
          rx="185"
          ry="105"
          fill="none"
          stroke="#2E3E5B"
          strokeWidth="1.2"
        />
        <ellipse
          cx="225"
          cy="150"
          rx="140"
          ry="78"
          fill="none"
          stroke="#2E3E5B"
          strokeWidth="1.2"
        />
        <ellipse
          cx="225"
          cy="150"
          rx="96"
          ry="52"
          fill="none"
          stroke="#2E3E5B"
          strokeWidth="1.2"
        />

        {/* Animated orbiting dots on the rings */}
        <motion.circle
          cx="116"
          cy="95"
          r="6.5"
          fill="#F47C5E"
          animate={{ y: [-3, 3, -3], x: [-2, 2, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="340"
          cy="104"
          r="5.5"
          fill="#4CE0C2"
          animate={{ y: [3, -3, 3], x: [2, -2, 2] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="140"
          cy="214"
          r="7"
          fill="#A5B8FA"
          animate={{ y: [2, -4, 2] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="312"
          cy="226"
          r="6.5"
          fill="#F47C5E"
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Center glowing Mint Teal sphere */}
        <motion.circle
          cx="225"
          cy="150"
          r="32"
          fill="#4CE0C2"
          initial={{ scale: 0.92 }}
          animate={{ scale: [0.98, 1.03, 0.98] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <text
          x="225"
          y="156"
          textAnchor="middle"
          fill="#111A2C"
          fontSize="18"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          IA
        </text>
      </svg>
    </div>
  );
};

export const PostgresCylinderDiagram: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-4 select-none">
      <svg viewBox="0 0 260 175" className="w-60 h-40" aria-hidden="true">
        {/* Cylinder body */}
        <path
          d="M 35 48 L 35 128 C 35 144 77 156 130 156 C 183 156 225 144 225 128 L 225 48 Z"
          fill="#113C40"
          stroke="#4CE0C2"
          strokeWidth="1.5"
        />
        {/* Cylinder top cap */}
        <ellipse
          cx="130"
          cy="48"
          rx="95"
          ry="24"
          fill="#134549"
          stroke="#75E9D2"
          strokeWidth="1.8"
        />
        {/* Title inside cylinder */}
        <text
          x="130"
          y="96"
          textAnchor="middle"
          fill="#F5F7FA"
          fontSize="20"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          PostgreSQL
        </text>
        <text
          x="130"
          y="122"
          textAnchor="middle"
          fill="#99BDB9"
          fontSize="12"
          fontFamily="Inter, sans-serif"
        >
          SQL · tabelas · relações
        </text>
      </svg>

      <div className="mt-2 flex items-center gap-2.5 text-xs font-medium text-[#1B7A6E]">
        <span>estudante</span>
        <span aria-hidden="true">↔</span>
        <span>matrícula</span>
        <span aria-hidden="true">↔</span>
        <span>módulo</span>
      </div>
    </div>
  );
};

interface OrbitalDomainsDiagramProps {
  centerTitle: string;
  centerSub: string;
  satellites: string[];
}

export const OrbitalDomainsDiagram: React.FC<OrbitalDomainsDiagramProps> = ({
  centerTitle,
  centerSub,
  satellites,
}) => {
  // Position the 5 satellites neatly around the elliptical ring
  const positions = [
    { top: '8%', left: '16%' },   // VLE (top-left)
    { top: '2%', left: '52%' },   // matricula (top-center)
    { top: '44%', left: '84%' },  // perfil (right)
    { top: '82%', left: '49%' },  // entregas (bottom-center)
    { top: '44%', left: '4%' },   // calendario (left)
  ];

  return (
    <div className="relative w-full max-w-[660px] h-[290px] mx-auto select-none flex items-center justify-center">
      {/* Dashed elliptical orbit */}
      <svg viewBox="0 0 620 260" className="w-full h-full" aria-hidden="true">
        <ellipse
          cx="310"
          cy="130"
          rx="240"
          ry="102"
          fill="none"
          stroke="#4A5A76"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Center Mint Sphere */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute w-40 h-40 rounded-full bg-[#4CE0C2] flex flex-col items-center justify-center text-center px-3 shadow-[0_0_40px_rgba(76,224,194,0.22)]"
      >
        <div className="font-heading text-sm font-bold text-[#111A2C] tracking-tight">
          {centerTitle}
        </div>
        <div className="text-[11px] text-[#111A2C]/85 mt-1 font-medium">
          {centerSub}
        </div>
      </motion.div>

      {/* Satellite domain pills */}
      <AnimatePresence>
        {satellites.map((sat, idx) => {
          const pos = positions[idx % positions.length];
          return (
            <motion.div
              key={sat}
              initial={{ opacity: 0, scale: 0.85, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.85, filter: 'blur(4px)' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.07, borderColor: '#4CE0C2' }}
              style={{ top: pos.top, left: pos.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-[#19243A] border border-[#2E405E] text-[#F5F7FA] text-xs font-medium shadow-md transition-colors cursor-default whitespace-nowrap"
            >
              {sat}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export const CfpStamp: React.FC = () => {
  return (
    <div className="inline-block -rotate-6 border-2 border-[#F47C5E] px-4 py-1.5 rounded-xs select-none">
      <span className="font-heading text-2xl font-medium tracking-wider text-[#F47C5E]">
        CFP
      </span>
    </div>
  );
};
