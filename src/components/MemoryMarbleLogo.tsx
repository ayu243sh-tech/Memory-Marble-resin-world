import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'gold';
  size?: 'sm' | 'md' | 'lg';
}

export const MemoryMarbleLogo: React.FC<LogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
}) => {
  const isLightText = variant === 'gold' || variant === 'light';

  const sizeMap = {
    sm: { icon: 22, text: 'text-lg' },
    md: { icon: 26, text: 'text-xl' },
    lg: { icon: 30, text: 'text-2xl' },
  };

  const current = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={current.icon}
        height={current.icon}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="4"
          stroke={isLightText ? '#C5A46D' : '#8C6D3F'}
          strokeWidth="1.25"
        />
        <path
          d="M16 7.5C18.5 11.2 21.5 13.5 21.5 17C21.5 20.0376 19.0376 22.5 16 22.5C12.9624 22.5 10.5 20.0376 10.5 17C10.5 13.5 13.5 11.2 16 7.5Z"
          stroke={isLightText ? '#FAF9F6' : '#1C1917'}
          strokeWidth="1.25"
        />
        <circle
          cx="16"
          cy="17.2"
          r="2"
          fill={isLightText ? '#C5A46D' : '#6E2A35'}
        />
      </svg>

      <span
        className={`font-serif font-medium tracking-[0.04em] leading-none whitespace-nowrap ${
          isLightText ? 'text-[#FAF9F6]' : 'text-[#1C1917]'
        } ${current.text}`}
      >
        Memory Marble
      </span>
    </div>
  );
};
