import { useEffect, useState } from 'react';

/**
 * Tracks the loading state of an image by preloading it in the background.
 * Useful for CSS background images that have no native `onLoad` event.
 * `isLoaded` becomes true once the image is loaded (also on error or empty src,
 * so placeholders never stay visible forever).
 */
export const useImagePreload = (src?: string) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);

    if (!src) {
      setIsLoaded(true);
      return;
    }

    let isCancelled = false;
    const image = new Image();

    const handleReady = () => {
      if (!isCancelled) setIsLoaded(true);
    };

    image.onload = handleReady;
    image.onerror = handleReady;
    image.src = src;

    // Covers the case when the image is already stored in the browser memory cache
    if (image.complete && image.naturalWidth > 0) handleReady();

    return () => {
      isCancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  return { isLoaded };
};
