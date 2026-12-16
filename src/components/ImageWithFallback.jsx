import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

/**
 * Responsive image component with graceful editorial placeholder fallback.
 */
export function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fetchPriority,
  aspectRatio,
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E2EFF0] ${containerClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover block ${className}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F2EDE2] border border-[#D8D9D0]"
          role="img"
          aria-label={alt}
        >
          <BookOpen className="w-8 h-8 text-[#103E46] mb-2" strokeWidth={1.5} aria-hidden="true" />
          <p className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C] mb-1">
            Illustrative Visual Placeholder
          </p>
          <p className="text-xs text-[#303B3D] max-w-xs">{alt}</p>
        </div>
      )}
    </div>
  );
}

export default ImageWithFallback;
