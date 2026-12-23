'use client';
import type { ImageLoaderProps } from 'next/image';

// Variants are encoded before the static export, so the prototype needs no image server.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const variant = Math.min(width, 560);
  return src.replace('.webp', '-' + variant + '.webp');
}
