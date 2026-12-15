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
  fallbackAccent?: 'emerald' | 'burgundy' | 'gold' | 'teal';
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
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          'relative flex h-full w-full items-end justify-between overflow-hidden bg-[#19181A] p-8',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#713B46]"
        />
        <span className="font-display text-xl font-medium text-[#F4EFE8]/80">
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
