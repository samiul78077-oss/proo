import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedFlag() {
  const [showFill, setShowFill] = useState(false);

  // Trigger the 3D fill fade-in after the drawing animations complete
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFill(true);
    }, 3000); // 3 seconds total drawing time before fill
    return () => clearTimeout(timer);
  }, []);

  // Animation Timings (Staggered building effect)
  const poleTransition = { duration: 1.5, ease: "easeInOut" };
  const flagTransition = { duration: 1.5, delay: 1, ease: "easeInOut" };
  const chakraTransition = { duration: 1, delay: 1.5, ease: "easeInOut" };

  return (
    <div className="w-full min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-5 selection:bg-[#FF9933] selection:text-white overflow-hidden">
      
      {/* 
        Responsive SVG Container 
        w-full and max-w-lg with aspect-[4/5] ensures perfect scaling on any device (mobile to desktop)
      */}
      <div className="w-full max-w-lg aspect-[4/5] relative drop-shadow-2xl flex items-center justify-center">
        <svg 
          viewBox="0 0 400 500" 
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ==========================================
              1. DEFINITIONS (Gradients for the final 3D fill)
              ========================================== */}
          <defs>
            {/* Realistic 3D Gold Gradient for the Pole */}
            <linearGradient id="goldPole" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C59327" />
              <stop offset="25%" stopColor="#FDEB82" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="85%" stopColor="#AA7C11" />
              <stop offset="100%" stopColor="#593D00" />
            </linearGradient>

            {/* Fabric Fold Lighting overlay */}
            <linearGradient id="fabricFolds" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000" stopOpacity="0.5" />
              <stop offset="25%" stopColor="#fff" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#000" stopOpacity="0.1" />
              <stop offset="75%" stopColor="#000" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* ==========================================
              LAYER 1: THE DRAWING ANIMATION (Outlines)
              This layer fades out when the 3D Fill fades in.
              ========================================== */}
          <motion.g 
            initial={{ opacity: 1 }}
            animate={{ opacity: showFill ? 0 : 1 }}
            transition={{ duration: 1 }} // Crossfade duration
          >
            {/* --- POLE OUTLINES --- */}
            <g fill="transparent" stroke="#D4AF37" strokeWidth="2">
              <motion.rect x="83" y="50" width="14" height="410" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.rect x="79" y="45" width="22" height="6" rx="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.circle cx="90" cy="30" r="14" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.rect x="85" y="40" width="10" height="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.path d="M 85 18 L 90 0 L 95 18 Z" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.rect x="75" y="460" width="30" height="10" rx="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.rect x="65" y="470" width="50" height="12" rx="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              <motion.rect x="55" y="482" width="70" height="14" rx="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
            </g>

            {/* --- FLAG BANDS OUTLINES --- */}
            <motion.path 
              d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 120 Q 270 170, 210 120 T 90 120 Z" 
              fill="transparent" stroke="#FF9933" strokeWidth="2.5"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={flagTransition}
            />
            <motion.path 
              d="M 90 120 Q 150 70, 210 120 T 330 120 L 330 170 Q 270 220, 210 170 T 90 170 Z" 
              fill="transparent" stroke="#9ca3af" strokeWidth="2.5" // Gray so it's visible on white bg
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={flagTransition}
            />
            <motion.path 
              d="M 90 170 Q 150 120, 210 170 T 330 170 L 330 220 Q 270 270, 210 220 T 90 220 Z" 
              fill="transparent" stroke="#138808" strokeWidth="2.5"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={flagTransition}
            />

            {/* --- ASHOKA CHAKRA OUTLINES --- */}
            <g transform="translate(210, 145)" fill="transparent">
              <motion.circle 
                cx="0" cy="0" r="20" stroke="#000080" strokeWidth="2.5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={chakraTransition}
              />
              <motion.circle 
                cx="0" cy="0" r="3.5" fill="#000080"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={chakraTransition}
              />
              {[...Array(24)].map((_, i) => (
                <motion.line 
                  key={`spoke-outline-${i}`}
                  x1="0" y1="0" x2="0" y2="-20" 
                  stroke="#000080" strokeWidth="1.2" 
                  transform={`rotate(${i * 15})`} 
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={chakraTransition}
                />
              ))}
            </g>
          </motion.g>

          {/* ==========================================
              LAYER 2: THE FINAL RENDER (3D Fills & Overlays)
              Fades in after the drawing completes.
              ========================================== */}
          <motion.g 
            initial={{ opacity: 0 }}
            animate={{ opacity: showFill ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }} // Smooth fade in
          >
            {/* Solid Golden Pole Parts */}
            <rect x="83" y="50" width="14" height="410" fill="url(#goldPole)" />
            <rect x="79" y="45" width="22" height="6" rx="2" fill="url(#goldPole)" />
            <circle cx="90" cy="30" r="14" fill="url(#goldPole)" />
            <rect x="85" y="40" width="10" height="5" fill="url(#goldPole)" />
            <path d="M 85 18 L 90 0 L 95 18 Z" fill="url(#goldPole)" />
            <rect x="75" y="460" width="30" height="10" rx="3" fill="url(#goldPole)" />
            <rect x="65" y="470" width="50" height="12" rx="4" fill="url(#goldPole)" />
            <rect x="55" y="482" width="70" height="14" rx="5" fill="url(#goldPole)" />

            {/* Filled Flag Bands */}
            <path d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 120 Q 270 170, 210 120 T 90 120 Z" fill="#FF9933" />
            <path d="M 90 120 Q 150 70, 210 120 T 330 120 L 330 170 Q 270 220, 210 170 T 90 170 Z" fill="#FFFFFF" />
            <path d="M 90 170 Q 150 120, 210 170 T 330 170 L 330 220 Q 270 270, 210 220 T 90 220 Z" fill="#138808" />

            {/* Ashoka Chakra */}
            <g transform="translate(210, 145)">
              <circle cx="0" cy="0" r="20" fill="none" stroke="#000080" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="3.5" fill="#000080" />
              {[...Array(24)].map((_, i) => (
                <line 
                  key={`spoke-fill-${i}`} 
                  x1="0" y1="0" x2="0" y2="-20" 
                  stroke="#000080" strokeWidth="1.2" 
                  transform={`rotate(${i * 15})`} 
                />
              ))}
            </g>

            {/* 3D Shadows & Highlights (Maps perfectly over the flag paths) */}
            <path 
              d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 220 Q 270 270, 210 220 T 90 220 Z" 
              fill="url(#fabricFolds)" 
              className="pointer-events-none mix-blend-multiply"
            />
          </motion.g>

        </svg>
      </div>

      {/* Fade-in Text beneath the flag */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showFill ? 1 : 0, y: showFill ? 0 : 20 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center mt-10"
      >
        <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] via-gray-400 to-[#138808]">
          JAI HIND
        </h1>
        <p className="text-gray-500 font-medium tracking-[0.2em] mt-3 uppercase text-sm md:text-base">
          Proudly Coded
        </p>
      </motion.div>

    </div>
  );
}