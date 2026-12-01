/**
 * An artwork image with its even border (a mat, a wall, a scan edge) cropped off, from the crop box
 * the backend measured ({t, b, l, r}: the share to drop on each side; `image_crop` beside comparable
 * images, `inputImageCrop` for the work's photo). Pure CSS: a box with the cropped part's aspect
 * ratio, the image enlarged and offset inside it, so no pixels are read and any host works.
 *
 * fit "contain" / "cover" fill the parent (or `style`'s size) like object-fit; "natural" is as wide
 * as its parent with the cropped height. Without a box, or until the image's size is known, it is a
 * plain <img>.
 */
import { SyntheticEvent, CSSProperties, useState } from 'react';

export type CropBox = { t: number; b: number; l: number; r: number };

type Props = {
  fit?: 'contain' | 'cover' | 'natural';
  loading?: 'eager' | 'lazy';
  crop?: CropBox | null;
  style?: CSSProperties;
  className?: string;
  alt?: string;
  src: string;
};

const valid = (c?: CropBox | null) => !!c && [c.t, c.b, c.l, c.r].every((v) => typeof v === 'number' && v >= 0 && v < 0.45) && c.t + c.b + c.l + c.r > 0;

export const CropImg = ({ fit = 'contain', className, alt = '', loading, style, crop, src }: Props) => {
  const [size, setSize] = useState<{ src: string; ar: number; } | null>(null);
  const ar = size?.src === src ? size.ar : null; // measured for this image only
  const c = valid(crop) ? (crop as CropBox) : null;
  const fw = c ? 1 - c.l - c.r : 1;
  const fh = c ? 1 - c.t - c.b : 1;
  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const im = e.currentTarget;
    if (c && im.naturalWidth && im.naturalHeight) setSize({ ar: (im.naturalWidth * fw) / (im.naturalHeight * fh), src });
  };
  if (!c || ar == null) {
    const plain: CSSProperties =
      fit === 'natural' ? { display: 'block', height: 'auto', width: '100%' } : { display: 'block', objectFit: fit, height: '100%', width: '100%' };
    return <img onLoad={c ? onLoad : undefined} style={{ ...plain, ...style }} className={className} loading={loading} src={src} alt={alt} />;
  }
  const inner = (
    <span
      style={{
        width: fit === 'natural' ? '100%' : fit === 'contain' ? `min(100cqw, calc(100cqh * ${ar}))` : `max(100cqw, calc(100cqh * ${ar}))`,
        aspectRatio: String(ar),
        position: 'relative',
        overflow: 'hidden',
        display: 'block',
        flex: 'none',
      }}
    >
      <img
        style={{
          left: `${(-c.l / fw) * 100}%`,
          top: `${(-c.t / fh) * 100}%`,
          height: `${100 / fh}%`,
          width: `${100 / fw}%`,
          position: 'absolute',
          maxWidth: 'none',
          display: 'block',
        }}
        loading={loading}
        src={src}
        alt={alt}
      />
    </span>
  );
  if (fit === 'natural')
    return (
      <span style={{ display: 'block', width: '100%', ...style }} className={className}>
        {inner}
      </span>
    );
  return (
    <span style={{ containerType: 'size', placeItems: 'center', overflow: 'hidden', display: 'grid', height: '100%', width: '100%', ...style }} className={className}>
      {inner}
    </span>
  );
};
