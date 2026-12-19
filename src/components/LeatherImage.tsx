import { useState } from 'react';

interface LeatherImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function LeatherImage({ src, alt, title, className = '' }: LeatherImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE7DC] via-[#E6DACB] to-[#D8C5B0] text-[#5A463A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#7A3E1D]/70"
        >
          <rect
            x="4"
            y="10"
            width="28"
            height="20"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12 10V8a6 6 0 0 1 12 0v2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 16h20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        </svg>
        <span className="font-display text-lg font-semibold text-[#231812]">{title}</span>
        <span className="mt-1 text-xs text-[#7C685B]">Hand-Stitched Full-Grain Leather</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
