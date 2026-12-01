/** Durations in seconds. CSS helpers and Motion share them so both feel the same. */
export const DURATION = {
  reveal: 0.6,
  number: 0.7,
  drawer: 0.3,
  modal: 0.28,
  micro: 0.18,
  page: 0.24,
  card: 0.25,
  burst: 0.9,
  exit: 0.2,
  pop: 0.45,
  bar: 0.6,
};

export const EASE = {
  // Overshoots its target and settles back, for things that should land with a little spring.
  back: [0.34, 1.56, 0.64, 1] as const,
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.4, 0, 0.2, 1] as const,
  in: [0.4, 0, 1, 1] as const,
};

export const cssEase = (ease: readonly number[]) => `cubic-bezier(${ease.join(', ')})`;

export const STAGGER_STEP = 0.04;

// Long lists must not keep the user waiting: everything after this index appears together.
export const STAGGER_LIMIT = 8;

export const staggerDelay = (index: number) => Math.min(index, STAGGER_LIMIT) * STAGGER_STEP;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
