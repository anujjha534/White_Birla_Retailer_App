import React from 'react';

interface BirlaWhiteLogoProps {
  variant?: 'official' | 'horizontal' | 'stacked' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
  theme?: 'light' | 'dark';
}

export const BirlaWhiteLogo: React.FC<BirlaWhiteLogoProps> = ({
  variant = 'official',
  size = 'md',
  className = '',
  showTagline = true,
  theme = 'dark'
}) => {
  const sizeMap = {
    sm: 'h-8 w-8',
    md: 'h-11 w-11',
    lg: 'h-16 w-16',
    xl: 'h-24 w-24'
  };

  const containerSizeMap = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-16',
    xl: 'h-24'
  };

  if (variant === 'icon' || variant === 'official') {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        <img 
          src="/birla-white-official-logo.svg" 
          alt="Birla White Official Logo" 
          className={`${sizeMap[size]} object-contain rounded-lg shadow-sm shrink-0 border border-white/20`}
        />
        {variant === 'official' && (
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold tracking-[0.2em] text-blue-200 uppercase leading-none">
              ADITYA BIRLA GROUP
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-base font-black tracking-tight text-white leading-none">
                BIRLA WHITE
              </span>
              <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[8px] font-black text-slate-950 uppercase tracking-wider">
                RETAILER
              </span>
            </div>
            {showTagline && (
              <p className="text-[9px] font-semibold text-blue-100/90 tracking-wide mt-0.5">
                The White Cement Solution
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center select-none ${className}`}>
        <img 
          src="/birla-white-official-logo.svg" 
          alt="Birla White Logo" 
          className="h-20 w-20 object-contain rounded-xl shadow-md mb-2 border border-blue-200/50"
        />
        <span className={`text-[10px] font-serif font-bold tracking-[0.25em] uppercase ${theme === 'dark' ? 'text-amber-400' : 'text-[#0080FF]'}`}>
          ADITYA BIRLA GROUP
        </span>
        <h2 className={`text-2xl font-black tracking-tight mt-0.5 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
          BIRLA WHITE
        </h2>
        {showTagline && (
          <p className={`text-[10px] font-bold tracking-widest uppercase mt-1 ${theme === 'dark' ? 'text-blue-200' : 'text-slate-500'}`}>
            THE WHITE CEMENT SOLUTION
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img 
        src="/birla-white-official-logo.svg" 
        alt="Birla White" 
        className={`${containerSizeMap[size]} w-auto object-contain rounded-md shadow-xs shrink-0`}
      />
      <div className="flex flex-col">
        <span className="text-[9px] font-serif font-bold tracking-[0.2em] text-[#0080FF] uppercase leading-none">
          ADITYA BIRLA GROUP
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
            BIRLA WHITE
          </span>
          <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[8px] font-black text-slate-950 uppercase tracking-wider">
            RETAILER
          </span>
        </div>
      </div>
    </div>
  );
};
