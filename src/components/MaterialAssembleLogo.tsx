import React, { useState } from 'react';

interface MaterialAssembleLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  variant?: 'full' | 'compact' | 'monochrome';
  useAnimatedGif?: boolean;
}

export const MaterialAssembleLogo: React.FC<MaterialAssembleLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  variant = 'full',
  useAnimatedGif = true,
}) => {
  const [gifFailed, setGifFailed] = useState(false);

  const iconDimensions = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }[size];

  const textSizeClasses = {
    xs: { title: 'text-xs', subtitle: 'text-[9px]' },
    sm: { title: 'text-sm', subtitle: 'text-[10px]' },
    md: { title: 'text-base sm:text-lg', subtitle: 'text-[10px] sm:text-xs' },
    lg: { title: 'text-lg sm:text-xl', subtitle: 'text-xs' },
    xl: { title: 'text-2xl sm:text-3xl', subtitle: 'text-sm' },
  }[size];

  const gifSrc = `${import.meta.env.BASE_URL}smith-logo-animated.gif`;

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 select-none min-w-0 max-w-full ${className}`}>
      {/* Aurora Emblem Frame with Cyan-to-Violet Glow */}
      <div
        className={`relative ${iconDimensions} shrink-0 group rounded-xl overflow-hidden border border-[#22D3EE]/35 bg-[#0B0F1E] shadow-[0_0_20px_-6px_rgba(34,211,238,0.42),0_0_18px_-8px_rgba(139,92,246,0.4)]`}
      >
        {useAnimatedGif && !gifFailed ? (
          <img
            src={gifSrc}
            alt="Smith Solutions E-Commerce Logo"
            referrerPolicy="no-referrer"
            onError={() => setGifFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 100 100"
            className="relative w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="aurora-cyan-top" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <linearGradient id="aurora-violet-base" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>

            <rect
              x="4"
              y="4"
              width="92"
              height="92"
              rx="22"
              fill="#0B0F1E"
              stroke="url(#aurora-cyan-top)"
              strokeOpacity="0.45"
              strokeWidth="2.5"
            />
            <path d="M 50 16 L 76 31 L 50 46 L 24 31 Z" fill="url(#aurora-cyan-top)" stroke="#A5F3FC" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M 50 46 L 76 31 L 76 50 L 50 65 Z" fill="#0891B2" />
            <path d="M 24 31 L 50 46 L 50 65 L 24 50 Z" fill="#0E7490" />
            <path d="M 50 52 L 76 67 L 50 82 L 24 67 Z" fill="url(#aurora-violet-base)" stroke="#DDD6FE" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M 50 82 L 76 67 L 76 79 L 50 94 Z" fill="#7C3AED" />
            <path d="M 24 67 L 50 82 L 50 94 L 24 79 Z" fill="#5B21B6" />
            <path
              d="M 40 28 L 62 28 L 62 36 L 45 36 L 45 45 L 62 50 L 62 72 L 38 72 L 38 64 L 55 64 L 55 56 L 38 51 Z"
              fill="#F1F5F9"
              opacity="0.96"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Brand Typography with Cyan-to-Violet Aurora Gradient */}
      {showText && (
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5 leading-none min-w-0">
            <span
              className={`font-semibold tracking-tight font-display bg-gradient-to-r from-[#F1F5F9] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent whitespace-nowrap truncate ${textSizeClasses.title}`}
            >
              Smith Solutions
            </span>
            <span
              className={`text-[#22D3EE] font-mono font-semibold text-[10px] sm:text-xs tracking-wider uppercase whitespace-nowrap shrink-0 ${
                variant === 'compact' ? 'hidden sm:inline' : ''
              }`}
            >
              E-Commerce
            </span>
          </div>
          {variant !== 'compact' && (
            <span className={`text-[#94A3B8] font-mono tracking-wider mt-0.5 truncate ${textSizeClasses.subtitle}`}>
              Aurora Digital · Venezuela
            </span>
          )}
        </div>
      )}
    </div>
  );
};
