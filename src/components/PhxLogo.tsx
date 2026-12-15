import React from 'react';

interface PhxLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PhxLogo: React.FC<PhxLogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-3xl sm:text-4xl md:text-5xl',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-lg bg-[#000000] border border-[#E50914] p-1.5 shadow-[0_0_16px_rgba(229,9,20,0.35)] ${iconSizes[size]}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full h-full text-[#E50914]"
        >
          {/* Phoenix Crest / Sharp Geometric Wing Emblem */}
          <path d="M12 3l3 4 5-2-3 6 3 4-8 6-8-6 3-4-3-6 5 2 3-4z" fill="#E50914" fillOpacity="0.2" stroke="#E50914" />
          <path d="M12 7v10" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M9 11l3-3 3 3" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className={`font-heading font-black tracking-widest uppercase ${sizeClasses[size]}`}>
          <span className="text-[#E50914] drop-shadow-[0_0_12px_rgba(229,9,20,0.45)]">PHX</span>
        </span>
      </div>
    </div>
  );
};
