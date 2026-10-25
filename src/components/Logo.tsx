import React from 'react';

interface LogoProps {
  variant?: 'header' | 'footer' | 'mobile';
  className?: string;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'header',
  className = '',
  showSubtitle = true,
}) => {
  const isDark = variant === 'footer';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Traditional Indian Architectural Emblem */}
      <div
        className={`relative shrink-0 flex items-center justify-center rounded-full border transition-all duration-300 ${
          variant === 'mobile'
            ? 'w-10 h-10 border-[#B77A16]/80 bg-[#FFFDF9] shadow-xs'
            : isDark
            ? 'w-11 h-11 border-[#D4AF37]/70 bg-[#3D2E22] shadow-sm'
            : 'w-11 h-11 border-[#B77A16] bg-[#FFFDF9] shadow-xs group-hover:border-[#986510]'
        }`}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-8 h-8 drop-shadow-xs"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`goldGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E5C158" />
              <stop offset="45%" stopColor="#B77A16" />
              <stop offset="100%" stopColor="#7A4F0A" />
            </linearGradient>
          </defs>

          {/* Delicate outer dotted aura */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke={isDark ? '#D4AF37' : '#B77A16'}
            strokeWidth="0.8"
            strokeDasharray="2.5,2.5"
            strokeOpacity="0.6"
          />

          {/* Traditional Temple-Arch Silhouette (Torana / Jharokha motif) */}
          <path
            d="M 50 14 
               C 52 18, 55 21, 58 24 
               C 67 27, 74 36, 74 49 
               L 74 77 
               L 69 77 
               L 69 52 
               C 69 40, 61 32, 50 32 
               C 39 32, 31 40, 31 52 
               L 31 77 
               L 26 77 
               L 26 49 
               C 26 36, 33 27, 42 24 
               C 45 21, 48 18, 50 14 Z"
            fill={`url(#goldGrad-${variant})`}
          />

          {/* Arch Pedestal Bar */}
          <rect
            x="23"
            y="76"
            width="54"
            height="3"
            rx="1.2"
            fill={`url(#goldGrad-${variant})`}
          />
          <rect
            x="28"
            y="80.5"
            width="44"
            height="1.5"
            rx="0.75"
            fill={isDark ? '#D4AF37' : '#B77A16'}
          />

          {/* Central Monogram */}
          <text
            x="50"
            y="61"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="21"
            fontWeight="700"
            fill={isDark ? '#FFF3E2' : '#30251D'}
            textAnchor="middle"
            letterSpacing="0.5"
          >
            NB
          </text>

          {/* Auspicious Kalash Finial Dot */}
          <circle cx="50" cy="11" r="2.2" fill="#E5C158" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col text-left">
        <span
          className={`font-serif font-bold tracking-tight transition-colors leading-tight ${
            variant === 'mobile'
              ? 'text-lg text-[#30251D]'
              : isDark
              ? 'text-xl sm:text-2xl text-[#FFF3E2] tracking-wide'
              : 'text-xl sm:text-2xl text-[#30251D] group-hover:text-[#B77A16]'
          }`}
        >
          NEELADRI BHAKTA NIWAS
        </span>

        {showSubtitle && (
          <span
            className={`text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-semibold mt-0.5 ${
              isDark ? 'text-[#D4AF37]' : 'text-[#B77A16]'
            }`}
          >
            Grand Road · Puri, Odisha
          </span>
        )}
      </div>
    </div>
  );
};
