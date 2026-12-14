'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ResilientImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  fallbackTitle?: string;
  fallbackAccent?: 'emerald' | 'burgundy' | 'gold';
}

export default function ResilientImage({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className,
  fallbackTitle,
  fallbackAccent = 'emerald',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const gradientClass =
      fallbackAccent === 'burgundy'
        ? 'lubb-gradient-burgundy-depth'
        : fallbackAccent === 'gold'
          ? 'lubb-gradient-dark-emerald'
          : 'lubb-gradient-dark-emerald';

    return (
      <div
        className={cn(
          'relative flex h-full w-full items-end justify-between overflow-hidden p-8',
          gradientClass,
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-[#A6824A]/20"
        />
        <span className="font-serif text-2xl italic text-[#E6E2DA]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn('object-cover', className)}
    />
  );
}
