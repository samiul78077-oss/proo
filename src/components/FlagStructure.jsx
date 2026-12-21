import React from 'react';

export default function FlagStructure() {
  return (
    <div className="w-full min-h-screen bg-white flex items-center justify-center p-4">
      {/* 
        The viewBox ensures the SVG scales infinitely while maintaining its aspect ratio. 
        Tailwind's w-full and max-w-lg makes it responsive across all devices.
      */}
      <div className="w-full max-w-lg aspect-[4/5] relative drop-shadow-2xl">
        <svg 
          viewBox="0 0 400 500" 
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Realistic 3D Gold Gradient for the Pole and Base */}
            <linearGradient id="goldPole" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C59327" />
              <stop offset="25%" stopColor="#FDEB82" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="85%" stopColor="#AA7C11" />
              <stop offset="100%" stopColor="#593D00" />
            </linearGradient>

            {/* Fabric Fold Lighting overlay (Maps to the wave curves) */}
            <linearGradient id="fabricFolds" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000" stopOpacity="0.5" />    {/* Pole shadow */}
              <stop offset="25%" stopColor="#fff" stopOpacity="0.4" />   {/* Convex highlight */}
              <stop offset="50%" stopColor="#000" stopOpacity="0.1" />    {/* Inflection point */}
              <stop offset="75%" stopColor="#000" stopOpacity="0.3" />   {/* Concave shadow */}
              <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />  {/* Tail edge light */}
            </linearGradient>
          </defs>

          {/* ==========================================
              1. THE FLAGPOLE & FINIAL (GOLDEN STAND)
              ========================================== */}
          <g id="flag-pole">
            {/* Main Vertical Pole */}
            <rect x="83" y="50" width="14" height="410" fill="url(#goldPole)" />
            
            {/* Finial (Top decorative elements) */}
            <rect x="79" y="45" width="22" height="6" rx="2" fill="url(#goldPole)" />
            <circle cx="90" cy="30" r="14" fill="url(#goldPole)" />
            <rect x="85" y="40" width="10" height="5" fill="url(#goldPole)" />
            <path d="M 85 18 L 90 0 L 95 18 Z" fill="url(#goldPole)" />

            {/* Base Stand (Bottom elements) */}
            <rect x="75" y="460" width="30" height="10" rx="3" fill="url(#goldPole)" />
            <rect x="65" y="470" width="50" height="12" rx="4" fill="url(#goldPole)" />
            <rect x="55" y="482" width="70" height="14" rx="5" fill="url(#goldPole)" />
          </g>

          {/* ==========================================
              2. THE FLAG BANDS (WAVY PATHS)
              ========================================== */}
          <g id="flag-fabric">
            {/* Saffron Band (Top) */}
            <path 
              d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 120 Q 270 170, 210 120 T 90 120 Z" 
              fill="#FF9933" 
            />
            
            {/* White Band (Middle) */}
            <path 
              d="M 90 120 Q 150 70, 210 120 T 330 120 L 330 170 Q 270 220, 210 170 T 90 170 Z" 
              fill="#FFFFFF" 
            />
            
            {/* Green Band (Bottom) */}
            <path 
              d="M 90 170 Q 150 120, 210 170 T 330 170 L 330 220 Q 270 270, 210 220 T 90 220 Z" 
              fill="#138808" 
            />
          </g>

          {/* ==========================================
              3. THE ASHOKA CHAKRA
              ========================================== */}
          <g id="ashoka-chakra" transform="translate(210, 145)">
            {/* Outer Rim */}
            <circle cx="0" cy="0" r="20" fill="none" stroke="#000080" strokeWidth="2.5" />
            {/* Inner Hub */}
            <circle cx="0" cy="0" r="3.5" fill="#000080" />
            
            {/* Generate 24 Spokes */}
            {[...Array(24)].map((_, i) => (
              <line 
                key={i} 
                x1="0" 
                y1="0" 
                x2="0" 
                y2="-20" 
                stroke="#000080" 
                strokeWidth="1.2" 
                transform={`rotate(${i * 15})`} 
              />
            ))}
          </g>

          {/* ==========================================
              4. 3D SHADING OVERLAY
              ========================================== */}
          {/* This exact shape matches the outer boundary of the flag and overlays the shadow gradient */}
          <path 
            d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 220 Q 270 270, 210 220 T 90 220 Z" 
            fill="url(#fabricFolds)" 
            className="pointer-events-none mix-blend-multiply"
          />
        </svg>
      </div>
    </div>
  );
}