'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/**
 * Advances a slideshow on a timer. It holds while the pointer or keyboard focus
 * is inside, starts paused for visitors who prefer reduced motion, and exposes
 * a toggle for a visible pause/play control.
 */
export function useSlideAutoplay(onAdvance: () => void, intervalMs: number) {
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const playing = userChoice ?? !reducedMotion;
  const running = playing && !hovered && !focused;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(onAdvance, intervalMs);
    return () => clearInterval(timer);
  }, [running, onAdvance, intervalMs]);

  return {
    playing,
    toggle: () => setUserChoice(!playing),
    holdProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocus: (event: React.FocusEvent) => {
        if ((event.target as HTMLElement).matches(':focus-visible')) setFocused(true);
      },
      onBlur: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      },
    },
  };
}
