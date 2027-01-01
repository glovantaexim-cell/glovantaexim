'use client';

/**
 * Hero Background Component
 * Displays the full hero background image - fits entire viewport
 */

export default function HeroBackground() {
  return (
    <img
      src="/hero-bg.png"
      alt=""
      width="1920"
      height="1080"
      className="absolute inset-0 h-full w-full object-cover object-center"
      loading="eager"
      fetchPriority="high"
    />
  );
}
