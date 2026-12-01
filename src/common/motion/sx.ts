import { STAGGER_LIMIT, STAGGER_STEP, staggerDelay, DURATION, cssEase, EASE } from './tokens';

/** Class of the image layer that a hovered card zooms. Set by `FadeInBackgroundImage`. */
export const ARTWORK_IMAGE_CLASS = 'arty-artwork-image';

/** Class of a `RevealGroup` that has scrolled into view. */
export const REVEALED_CLASS = 'arty-revealed';

/** Class of a `ScrollReveal` section that has scrolled into view. */
export const SECTION_IN_CLASS = 'arty-section-in';

export type EnterVariant = 'fadeDown' | 'fadeIn' | 'fadeUp' | 'pop' | 'scaleIn' | 'slideLeft' | 'slideRight';

type EnterOptions = {
  duration?: number;
  index?: number;
  delay?: number;
};

const enterKeyframes: Record<EnterVariant, string> = {
  slideRight: 'arty-slide-right',
  slideLeft: 'arty-slide-left',
  fadeDown: 'arty-fade-down',
  scaleIn: 'arty-scale-in',
  fadeUp: 'arty-fade-up',
  fadeIn: 'arty-fade-in',
  pop: 'arty-pop',
};

const accentBorder = 'color-mix(in srgb, var(--mui-palette-primary-main) 45%, transparent)';

/**
 * Mount animation applied straight to an element, so lists need no wrapper nodes.
 * `backwards` releases `transform` when it ends, which keeps hover transforms working.
 */
export const enterSx = (
  variant: EnterVariant = 'fadeUp',
  { duration = DURATION.card, index = 0, delay = 0 }: EnterOptions = {},
) => ({
  animation: `${enterKeyframes[variant]} ${duration}s ${cssEase(EASE.out)} ${delay + staggerDelay(index)}s backwards`,
});

/** Keeps an item of a `RevealGroup` hidden, then staggers it in when the group is revealed. */
export const revealItemSx = (index = 0) => ({
  [`.${REVEALED_CLASS} &`]: { ...enterSx('fadeUp', { index }), opacity: 1 },
  opacity: 0,
});

const childDelays = (step: number, base = 0) => {
  const delays: Record<string, { animationDelay: string }> = {};

  for (let position = 2; position <= STAGGER_LIMIT + 1; position += 1) {
    delays[`&:nth-of-type(${position})`] = { animationDelay: `${base + (position - 1) * step}s` };
  }
  delays[`&:nth-of-type(n + ${STAGGER_LIMIT + 2})`] = { animationDelay: `${base + STAGGER_LIMIT * step}s` };

  return delays;
};

/** For a `RevealGroup`: keeps its direct children hidden, then staggers them in when it is revealed. */
export const revealChildrenSx = (variant: EnterVariant = 'fadeUp', step = STAGGER_STEP * 3) => ({
  [`&.${REVEALED_CLASS} > *`]: {
    ...childDelays(step),
    animation: `${enterKeyframes[variant]} ${DURATION.reveal}s ${cssEase(EASE.out)} backwards`,
    opacity: 1,
  },
  // A child that renders nothing must not leave an empty box in the parent's gap.
  '&:empty': { display: 'none' },
  '& > *': { opacity: 0 },
});

/** Runs an enter animation when the enclosing `ScrollReveal` section comes on screen, not on mount. */
export const inSectionSx = (variant: EnterVariant = 'fadeUp', options: EnterOptions = {}) => ({
  [`.${SECTION_IN_CLASS} &`]: enterSx(variant, options),
});

const cascade = (step: number, base: number) => ({
  ...childDelays(step, base),
  animation: `arty-fade-up ${DURATION.pop}s ${cssEase(EASE.out)} ${base}s backwards`,
});

/**
 * Cascade for a revealed section: its blocks rise one after another, then the pieces inside each
 * block follow. It goes by structure alone (section root, its children, their children), so a
 * section needs no markup of its own.
 */
export const sectionCascadeSx = () => ({
  [`&.${SECTION_IN_CLASS} > * > * > *`]: cascade(0.07, 0.2),
  [`&.${SECTION_IN_CLASS} > * > *`]: cascade(0.12, 0.05),
});

/** Draws the arc of a determinate MUI `CircularProgress` of thickness 4 when its section is revealed. */
export const ringDrawSx = () => ({
  [`.${SECTION_IN_CLASS} & .MuiCircularProgress-circle`]: {
    animation: `arty-ring-draw 1.4s ${cssEase(EASE.out)} 0.3s backwards`,
  },
});

/**
 * Staggers the direct children of a container in, with no change to the children themselves.
 * It counts with `nth-of-type` (emotion warns on `nth-child`), so the children must share one tag.
 */
export const staggerChildrenSx = (variant: EnterVariant = 'fadeUp', step = STAGGER_STEP * 2) => ({
  '& > *': {
    ...childDelays(step),
    animation: `${enterKeyframes[variant]} ${DURATION.card}s ${cssEase(EASE.out)} backwards`,
  },
});

/** Slow endless bob. One element per screen at most, e.g. the icon of an empty state. */
export const floatSx = () => ({
  animation: 'arty-float 3.2s ease-in-out infinite',
});

/** One-shot success moment: the badge pops in and two rings burst out of it. */
export const celebrateSx = (color: string) => ({
  '&::before, &::after': {
    animation: `arty-burst-ring ${DURATION.burst}s ${cssEase(EASE.out)} 0.2s backwards`,
    border: `2px solid ${color}`,
    borderRadius: 'inherit',
    pointerEvents: 'none',
    position: 'absolute',
    content: '""',
    opacity: 0,
    inset: 0,
  },
  animation: `arty-pop ${DURATION.pop}s ${cssEase(EASE.out)} backwards`,
  '&::after': { animationDelay: '0.42s' },
  position: 'relative',
});

/** One-shot failure moment: the badge scales in, then shakes its head. */
export const failSx = () => ({
  animation: [
    `arty-scale-in ${DURATION.modal}s ${cssEase(EASE.out)} backwards`,
    `arty-shake 0.5s ${cssEase(EASE.inOut)} ${DURATION.modal}s`,
  ].join(', '),
});

/** Lift, shadow and accent border for cards. Transform-only, so neighbours never shift. */
export const cardHoverSx = () => ({
  '@media (hover: hover)': {
    '&:hover': {
      boxShadow: `0px 0px 10px 0px color-mix(in srgb, var(--mui-palette-primary-main) 25%, transparent)`,
      [`& .${ARTWORK_IMAGE_CLASS}`]: { transform: 'scale(1.04)' },
      // boxShadow: '0px 8px 24px 0px #00000029',
      borderColor: accentBorder,
    },
  },
  transition: ['transform', 'box-shadow', 'border-color']
    .map((property) => `${property} ${DURATION.card}s ${cssEase(EASE.out)}`)
    .join(', '),
  '@media (hover: hover) and (prefers-reduced-motion: no-preference)': {
    '&:hover': { transform: 'translateY(-2px)' },
  },
});

/** Grows a progress bar from its left edge when it mounts. */
export const growXSx = () => ({
  animation: `arty-grow-x ${DURATION.bar}s ${cssEase(EASE.out)} backwards`,
  transformOrigin: 'left center',
});

/** Soft ring for live states only ("In review", "Processing"). Final states stay still. */
export const pulseSx = (color: string) => ({
  '&::after': {
    animation: 'arty-pulse-ring 2s ease-out infinite',
    border: `1px solid ${color}`,
    borderRadius: 'inherit',
    pointerEvents: 'none',
    position: 'absolute',
    content: '""',
    inset: 0,
  },
  position: 'relative',
});
