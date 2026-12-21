import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  pictureClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
}

function getLocalWebpSources(src: string): { smWebp: string; webp: string } | null {
  const isManagedLocal =
    src.startsWith('/src/assets/images/') || src.startsWith('/assets/aistudio/');
  if (!isManagedLocal) {
    return null;
  }
  const dotIdx = src.lastIndexOf('.');
  if (dotIdx === -1) return null;
  const ext = src.slice(dotIdx).toLowerCase();
  if (ext !== '.jpg' && ext !== '.jpeg') {
    return null;
  }
  const base = src.slice(0, dotIdx);
  return {
    smWebp: `${base}-sm.webp`,
    webp: `${base}.webp`,
  };
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  pictureClassName = 'block w-full h-full',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  sizes = '(max-width: 640px) 96vw, (max-width: 1024px) 50vw, 1120px',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F5C46] via-[#0D4D4A] to-[#08241C] text-white/90 p-6 text-center ${className}`}
      >
        <Compass className="w-8 h-8 mb-2 text-[#C89B3C]" aria-hidden="true" />
        <span className="font-editorial text-lg tracking-wide">{alt}</span>
      </div>
    );
  }

  const webpSources = getLocalWebpSources(src);

  if (webpSources) {
    return (
      <picture className={pictureClassName}>
        <source
          type="image/webp"
          srcSet={`${webpSources.smWebp} 560w, ${webpSources.webp} 1120w`}
          sizes={sizes}
        />
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`bg-[#D8E5DB] ${className}`}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`bg-[#D8E5DB] ${className}`}
    />
  );
};
