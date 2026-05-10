
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-10", showText = true }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Icon Part */}
      <div className="h-full aspect-square relative flex-shrink-0">
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full drop-shadow-[0_0_12px_rgba(111,207,151,0.5)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Shield/Screen Shape - Darker for better visibility of elements */}
          <rect 
            x="5" y="5" width="90" height="90" rx="24" 
            className="fill-[#0D1B19] stroke-accent/20"
            strokeWidth="2"
          />
          
          {/* Accent Gradient Border - Glowing effect */}
          <rect 
            x="8" y="8" width="84" height="84" rx="22" 
            stroke="url(#logo-gradient)" 
            strokeWidth="6"
            className="opacity-90"
          />

          {/* Play Symbol - Centered and larger for visibility */}
          <path 
            d="M38 32L68 50L38 68V32Z" 
            className="fill-accent drop-shadow-[0_0_8px_rgba(111,207,151,0.6)]"
          />

          {/* 4K Badge - More visible position */}
          <rect 
            x="50" y="62" width="38" height="22" rx="6" 
            className="fill-white shadow-xl"
          />
          <text 
            x="69" y="77" 
            textAnchor="middle" 
            className="fill-[#0D1B19] font-black text-[14px]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            4K
          </text>

          <defs>
            <linearGradient id="logo-gradient" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#6FCF97" />
              <stop offset="50%" stopColor="#2FA084" />
              <stop offset="100%" stopColor="#1F6F5F" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Text Part */}
      {showText && (
        <div className="flex flex-col items-start justify-center mt-0.5">
          <span className="text-sm md:text-base font-serif font-black tracking-tighter text-white uppercase leading-none">
            SMARTER<span className="text-gold italic">PRO</span>
          </span>
          <span className="bg-accent text-[#0D1B19] text-[6.5px] font-black px-1 py-0.5 rounded-sm uppercase tracking-[0.2em] -mt-0.5 shadow-sm">
            PREMIUM
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
