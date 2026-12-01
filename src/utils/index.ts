import type { Stripe } from '@stripe/stripe-js';

import { Area } from 'react-easy-crop';

import { STRIPE_PUBLISH_KEY } from '../constants/envVarables';
import { refreshTokenPost } from '../services/authService';

export const checkIsAuthorized = async (refreshToken: string) => {
  try {
    const data = await refreshTokenPost(refreshToken);
    return { refreshToken: data.tokens.refreshToken, token: data.tokens.accessToken, isAuthorized: true };
  } catch (error: any) {
    localStorage.clear();
    window.location.reload();
    if (error?.response?.status === 401) {
      return { isAuthorized: false, token: null };
    }
    console.error('Token refresh failed:', error);
    return { isAuthorized: false, token: null };
  }
};

export const stringCapitalize = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};

export const ScrollBarStylesGenerator = (
  height?: string,
  maxHeight?: string,
  paddingRight?: string,
  hasOverflowX?: boolean,
  color?: string,
) => {
  const thumbColor = color ? color : 'var(--mui-palette-primary-main)';

  return {
    '&::-webkit-scrollbar-track': {
      backgroundColor: color
        ? color + 25
        : 'color-mix(in srgb, var(--mui-palette-primary-main) 25%, transparent)',
      border: '2px solid transparent',
      backgroundClip: 'padding-box',
      borderRadius: '8px',
      transition: '0.3s',
      cursor: 'pointer',
    },
    '&::-webkit-scrollbar-thumb': {
      border: '2px solid transparent',
      backgroundClip: 'padding-box',
      backgroundColor: thumbColor,
      borderRadius: '8px',
      cursor: 'pointer',
    },
    '&::-webkit-scrollbar-thumb:hover': {
      backgroundColor: `color-mix(in srgb, ${thumbColor} 85%, white)`,
      border: '0px solid transparent',
    },
    '&::-webkit-scrollbar': {
      backgroundColor: 'transparent',
      borderRadius: '8px',
      height: '6px',
      width: '6px',
    },
    '&::-webkit-scrollbar-track:hover': {
      border: '0px solid transparent',
    },
    paddingRight: paddingRight ? paddingRight : '6px',
    overflow: hasOverflowX ? 'auto' : 'hidden',
    maxHeight: maxHeight ? maxHeight : null,
    height: height ? height : null,
    overflowY: 'auto',
  };
};

export const generateUserInitials = ({
  firstName,
  lastName,
  fullName,
}: {
  firstName?: string;
  lastName?: string;
  fullName?: string;
}) => {
  if (fullName) {
    const wordsArray = fullName.split(' ');
    return (
      wordsArray[0].charAt(0).toUpperCase() + (wordsArray[1] ? wordsArray[1].charAt(0).toUpperCase() : '')
    );
  }

  if (firstName || lastName) {
    return (
      (firstName ? firstName.charAt(0).toUpperCase() : '') +
      (lastName ? lastName.charAt(0).toUpperCase() : '')
    );
  }
  return null;
};

let stripePromise: null | Promise<null | Stripe> = null;

// Stripe.js is imported on first use, so it stays out of the bundle every page loads.
export const getStripe = () => {
  if (!STRIPE_PUBLISH_KEY) {
    console.error('no_stripe_PUBLISH_KEY');
    return null;
  }
  if (!stripePromise) {
    stripePromise = import('@stripe/stripe-js').then(({ loadStripe }) => loadStripe(STRIPE_PUBLISH_KEY));
  }
  return stripePromise;
};

export const formatNumber = (value: number | string) => {
  const numberValue = Number(String(value).replace(/,/g, ''));

  if (isNaN(numberValue)) return '';

  return numberValue.toLocaleString('en-US');
};

export async function getCroppedFile(
  imageSrc: string,
  pixelCrop: Area,
  rotation = 0,
  flip = { horizontal: false, vertical: false },
): Promise<File | null> {
  const image = await createImage(imageSrc);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return null;
  }

  const rotRad = getRadianAngle(rotation);

  const { height: bBoxHeight, width: bBoxWidth } = rotateSize(image.width, image.height, rotation);

  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;

  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rotRad);
  ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
  ctx.translate(-image.width / 2, -image.height / 2);

  ctx.drawImage(image, 0, 0);

  const croppedCanvas = document.createElement('canvas');
  const croppedCtx = croppedCanvas.getContext('2d');

  if (!croppedCtx) {
    return null;
  }

  croppedCanvas.width = pixelCrop.width;
  croppedCanvas.height = pixelCrop.height;

  croppedCtx.drawImage(
    canvas,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height,
  );

  return new Promise((resolve) => {
    croppedCanvas.toBlob(
      (blob) => {
        if (!blob) {
          resolve(null);
          return;
        }

        resolve(
          new File([blob], 'cropped-image.jpg', {
            lastModified: Date.now(),
            type: blob.type,
          }),
        );
      },
      'image/jpeg',
      1,
    );
  });
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

function getRadianAngle(degreeValue: number) {
  return (degreeValue * Math.PI) / 180;
}

function rotateSize(width: number, height: number, rotation: number) {
  const rotRad = getRadianAngle(rotation);

  return {
    height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
    width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
  };
}
