
import React from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", light = false }) => {
  return (
    <div className={`flex flex-col leading-none group select-none ${className}`}>
      <div className="flex items-baseline gap-1">
        <span 
          className={`font-serif text-3xl md:text-4xl font-bold tracking-tight transition-colors duration-300 ${
            light ? 'text-white' : 'text-blue-900 group-hover:text-blue-800'
          }`}
        >
          Encore
        </span>
        <span className="text-yellow-400 text-3xl md:text-4xl font-black transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
          .
        </span>
      </div>
      <div className="flex items-center gap-2 mt-1">
        <div className={`h-[1px] w-4 transition-all duration-300 ${light ? 'bg-yellow-400/40' : 'bg-yellow-400'} group-hover:w-6`}></div>
        <span 
          className={`text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 ${
            light ? 'text-blue-100/90' : 'text-gray-500 group-hover:text-blue-900'
          }`}
        >
          Accounting LLC
        </span>
      </div>
    </div>
  );
};

export default Logo;
