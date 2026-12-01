import { DURATION, cssEase, EASE } from '/src/common/motion/tokens';

const drawerMs = `${DURATION.drawer * 1000}ms ${cssEase(EASE.inOut)}`;

export const labelTransition = `max-width ${drawerMs}, opacity 200ms ${cssEase(EASE.inOut)}`;

export const iconTransition = `margin-right ${drawerMs}`;

export const gapTransition = `gap ${drawerMs}`;

/** Smoothly expands/collapses and fades the menu label next to the drawer icons. */
export const getLabelSx = (open: boolean) => ({
  transition: labelTransition,
  maxWidth: open ? 150 : 0,
  opacity: open ? 1 : 0,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  minWidth: 0,
});

/** Smoothly animates the margin that separates the icon from the label. */
export const getIconSx = (open: boolean) => ({
  transition: iconTransition,
  justifyContent: 'center',
  mr: open ? '8px' : 0,
  minWidth: 0,
});

const logoFade = `opacity ${drawerMs}`;

/**
 * Cross-fade helper for the drawer header logo (Big <-> Small).
 * `hidden` should be true for the logo that must disappear.
 * visibility is delayed so the fade stays visible during the transition,
 * then the element is removed from interaction/a11y tree after fading out.
 */
export const getLogoFadeSx = (hidden: boolean) => ({
  transition: hidden
    ? `${logoFade}, visibility 0s ${DURATION.drawer * 1000}ms`
    : `${logoFade}, visibility 0s`,
  visibility: (hidden ? 'hidden' : 'visible') as 'hidden' | 'visible',
  pointerEvents: 'none' as const,
  opacity: hidden ? 0 : 1,
});
