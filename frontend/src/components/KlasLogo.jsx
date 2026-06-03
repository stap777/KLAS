import React from 'react';
import { motion } from 'framer-motion';

const KlasLogo = ({ isDark, size = 'text-xl' }) => {
  return (
    <div className="flex items-center gap-3 select-none group pointer-events-auto">
      {/* Dynamic Glow Logo Emblem */}
      <div className="relative flex items-center justify-center shrink-0">
        {/* Glow Layer */}
        <div className="absolute -inset-1.5 bg-gradient-to-r from-violet-600 via-indigo-600 to-accent rounded-xl blur-[6px] opacity-15 group-hover:opacity-30 transition duration-500" />
        
        {/* Emblem Frame */}
        <motion.div 
          className="relative w-9 h-9 rounded-xl bg-surface-raised border border-border/80 flex items-center justify-center shadow-sm overflow-hidden"
          whileHover={{ scale: 1.05, rotate: [0, -4, 4, 0] }}
          transition={{ type: 'spring', stiffness: 350, damping: 15 }}
        >
          {/* Abstract Layered Learning Prisms (SVG) */}
          <svg className="w-5 h-5 text-text-main relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path 
              d="M12 2L2 7L12 12L22 7L12 2Z" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
            />
            <motion.path 
              d="M2 17L12 22L22 17" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            />
            <motion.path 
              d="M2 12L12 17L22 12" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Brand Text Elements */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`${size} font-black tracking-tight text-text-main uppercase`}>
            Klas
          </span>
          <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-accent/5 text-accent border border-accent/10 tracking-widest uppercase">
            Pro
          </span>
        </div>
        <span className="text-[9px] text-text-muted font-bold tracking-wider -mt-0.5 uppercase">
          AI Quiz Engine
        </span>
      </div>
    </div>
  );
};

export default KlasLogo;
