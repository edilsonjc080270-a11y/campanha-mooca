import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  priority?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EAE9E3] via-[#DFDDD5] to-[#D2D0C7] p-6 text-center text-[#5C5C56] ${className}`}
      >
        <Building2 className="h-8 w-8 stroke-[1.25] text-[#1B4332]" aria-hidden="true" />
        <span className="font-display text-xl font-medium text-[#161614]">{fallbackTitle}</span>
        <span className="max-w-xs text-xs leading-relaxed text-[#5C5C56]">
          Visualização arquitetônica do empreendimento Mirante Jardins
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
