import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FFF9F3] via-[#FFF1E4] to-[#F5E7D2] dark:from-[#29130F] dark:via-[#15100F] dark:to-[#080808] p-6 text-center theme-transition"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#F26722]/12 dark:bg-[#FF671F]/15 border border-[#F5E7D2] dark:border-[#EBCB8B]/30 flex items-center justify-center text-[#F26722] dark:text-[#EBCB8B]">
          <UtensilsCrossed className="w-5 h-5" />
        </div>
        <span className="text-xs tracking-wide text-[#171717]/80 dark:text-white/75 font-medium max-w-[180px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
