import { useState } from 'react';
import { motion } from 'framer-motion';

interface ImageFallbackProps {
  src: string;
  alt: string;
  className?: string;
  studio?: 'Disney' | 'Pixar';
}

export default function ImageFallback({ src, alt, className = "", studio }: ImageFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-[#1a1f3a] p-4 text-center ${className}`}>
        <span className="text-4xl mb-2 opacity-60">
          {studio === 'Pixar' ? '💡' : '✨'}
        </span>
        <span className="text-sm font-bold text-white/80 px-2 leading-tight">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <motion.img
      src={src}
      className={className}
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      onError={(e) => {
          // fallback placehold to avoid constant visual holes if possible, but safely set error if that fails too
          const target = e.currentTarget as HTMLImageElement;
          const fallback = `https://placehold.co/400x600/1a1f3a/00D9FF?text=${encodeURIComponent(alt.substring(0, 15))}`;
          if (target.src !== fallback) {
             target.src = fallback;
          } else {
             setError(true);
          }
      }}
    />
  );
}
