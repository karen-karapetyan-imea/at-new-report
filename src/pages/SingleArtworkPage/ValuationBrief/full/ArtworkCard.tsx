/** The artwork card of the price-level sections: image with its listing badge and match, then the facts. */
import { ReactNode } from 'react';

import { imageOf } from '../adapters';
import { CropImg } from './CropImg';
import { cap, C } from './util';

export const ImgTag = ({ children, dot, pos }: { pos: React.CSSProperties; children: ReactNode; dot?: string }) => (
  <span className="img-tag" style={pos}>
    {dot && <i style={{ background: dot }} />}
    {children}
  </span>
);

const KeyValue = ({ label, value }: { value: unknown; label: string; }) => (
  <div style={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', margin: '4px 0', gap: 12 }}>
    <p style={{ fontWeight: 700, flex: 'none', fontSize: 10, color: C.ts, margin: 0 }}>{label}</p>
    <p style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'right', overflow: 'hidden', fontWeight: 600, fontSize: 13, margin: 0 }}>{String(value || '-')}</p>
  </div>
);

type Props = {
  priceLabel: string;
  badgeColor: string;
  footer?: ReactNode;
  byline?: string;
  match?: number;
  height: number;
  badge: string;
  price: string;
  w: any;
};

export const ArtworkCard = ({ priceLabel, badgeColor, byline, footer, height, badge, match, price, w }: Props) => {
  const src = imageOf(w);
  const medium = cap(w.medium_en || w.medium) || '-';
  const link = typeof w.source === 'string' && /^https?:/.test(w.source) ? w.source : '';
  return (
    <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, flexDirection: 'column', overflow: 'hidden', borderRadius: 6, display: 'flex', height: '100%', width: '100%' }} className="hov">
      <div style={{ backgroundColor: C.block, position: 'relative', overflow: 'hidden', width: '100%', height }}>
        {src && <CropImg crop={w.image_crop} alt={w.title || ''} className="aimg" loading="lazy" fit="contain" src={src} />}
        <ImgTag pos={{ left: 12, top: 12 }} dot={badgeColor}>
          {badge}
        </ImgTag>
        {!!match && <ImgTag pos={{ right: 12, top: 12 }}>Match {match}%</ImgTag>}
      </div>
      <div style={{ padding: '14px 16px 16px', flexDirection: 'column', display: 'flex', flex: 1 }}>
        <p
          style={{ WebkitBoxOrient: 'vertical', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, overflow: 'hidden', fontWeight: 700, fontSize: 14, height: 40, margin: 0 }}
          title={w.title || '-'}
        >
          {link ? (
            <a style={{ textDecoration: 'none', color: C.alt }} rel="noopener noreferrer" target="_blank" href={link}>
              {w.title}
            </a>
          ) : (
            w.title || '-'
          )}
        </p>
        {byline && <p style={{ fontWeight: 600, marginBottom: 0, fontSize: 12, marginTop: 2, color: C.ts }}>{byline}</p>}
        <p
          style={{ borderBottom: `1px solid ${C.border}`, textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', paddingBottom: 6, marginBottom: 6, fontSize: 12, marginTop: 0, color: C.ts }}
          title={w.medium_en ? `Original: ${w.medium}` : w.medium || ''}
        >
          {medium}
        </p>
        <KeyValue value={w.size} label="Size" />
        <KeyValue label={priceLabel} value={price} />
        {w.year != null && <KeyValue value={w.year} label="Year" />}
        {footer && <div style={{ marginTop: 'auto', paddingTop: 12 }}>{footer}</div>}
      </div>
    </div>
  );
};
