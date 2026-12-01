import { UseInViewOptions, useInView } from 'motion/react';
import { RefObject, useState } from 'react';

/**
 * `useInView` for page content, where `main` scrolls and not the window: an observer honours a
 * margin only when the scroller is its root. Stays true after the first hit.
 */
export const useMainInView = (ref: RefObject<Element | null>, margin: UseInViewOptions['margin']) => {
  const [root] = useState(() => ({ current: document.querySelector('main') }));

  return useInView(ref, { once: true, margin, root });
};
