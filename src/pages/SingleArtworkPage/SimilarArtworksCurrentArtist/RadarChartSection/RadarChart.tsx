import { useState, useMemo } from 'react';
import { Box } from '@mui/material';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const SOURCES_5 = [
  'Auction Houses',
  'Verified Sources',
  'Online Markets',
  'Gallery Network',
  'Private Sales',
];

const sectorsColor = [
  NewColors().alternativeColor + 20,
  NewColors().invalid + 20,
  NewColors().textSecondary + 20,
  NewColors().warning + 20,
  NewColors().primary + 20,
];
const sectorsNameBorderColor = [
  NewColors().alternativeColor,
  NewColors().invalid,
  NewColors().textSecondary,
  NewColors().warning,
  NewColors().primary,
];

const SOURCE_MAP = {
  marketplace: 'Online Markets',
  verified: 'Verified Sources',
  gallery: 'Gallery Network',
  auction: 'Auction Houses',
  private: 'Private Sales',
};

//@ts-ignore
function mapItemToSector(item) {
  const raw = String(item?.source ?? '')
    .trim()
    .toLowerCase();
  //@ts-ignore
  return SOURCE_MAP[raw] || 'Verified Sources';
}
//@ts-ignore
function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}
//@ts-ignore
function polarToCartesian(cx, cy, r, angleRad) {
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}
//@ts-ignore
function describeSectorPath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`,
    'Z',
  ].join(' ');
}

//@ts-ignore
function borderColor(sim) {
  if (sim >= 85) return NewColors().alternativeColor; // high
  if (sim >= 70) return NewColors().primary; // moderate
  return NewColors().textSecondary; // low
}

//@ts-ignore
function similarityLabel(sim) {
  if (sim >= 85) return { color: NewColors().alternativeColor, label: 'High Similarity' };
  if (sim >= 70) return { color: NewColors().primary, label: 'Moderate Match' };
  return { color: NewColors().textSecondary, label: 'Context Reference' };
}

const TOOLTIP_W = 240;
const TOOLTIP_IMG_H = 120;
const TOOLTIP_PAD = 12;
const TOOLTIP_IMG_PAD = 8;
const TOOLTIP_TEXT_TOP = TOOLTIP_IMG_H + TOOLTIP_IMG_PAD + 16;
const TOOLTIP_H = TOOLTIP_TEXT_TOP + 100;

export default function SimilarityRadarChart({
  //@ts-ignore
  yourArtworkUrl,
  height = 560,
  maxSim = 100,
  width = 760,
  minSim = 60,
  //@ts-ignore
  data,
}) {
  const padding = 32;
  const size = Math.min(width, height);
  const cx = width / 2;
  const cy = height / 2;

  const R = size / 2 - padding;
  const rMin = R * 0.18;
  const rMax = R * 0.92;

  const ring70 = R * 0.72;
  const ring85 = R * 0.48;

  const { isMobile } = useArtyContext();

  const [tooltip, setTooltip] = useState<{
    source_name: string;
    sold_year?: string;
    sector: string;
    source: string;
    price: string;
    title: string;
    size: string;
    img: string;
    sim: number;
    id: string;
    x: number;
    y: number;
  } | null>(null);

  const sectors = useMemo(() => {
    const n = SOURCES_5.length;
    const baseStart = -Math.PI / 2;
    const step = (2 * Math.PI) / n;

    return SOURCES_5.map((name, i) => {
      const start = baseStart + i * step;
      const end = start + step;
      const mid = (start + end) / 2;
      return { index: i, start, name, end, mid };
    });
  }, []);

  const points = useMemo(() => {
    const groups = new Map();
    for (const item of data || []) {
      const sectorName = mapItemToSector(item);
      if (!groups.has(sectorName)) groups.set(sectorName, []);
      groups.get(sectorName).push(item);
    }
    //@ts-ignore
    const out = [];

    for (const s of sectors) {
      const items = groups.get(s.name) || [];
      //@ts-ignore
      items.forEach((item, idx) => {
        const sim = Number(item?.similarity_score ?? 0);

        const t = (clamp(sim, minSim, maxSim) - minSim) / (maxSim - minSim);
        const baseR = rMax - t * (rMax - rMin);

        const jitterA = ((idx % 7) - 3) * 0.035;
        const jitterR = (Math.floor(idx / 7) % 4) * 10;

        const angle = clamp(s.mid + jitterA, s.start + 0.1, s.end - 0.1);
        const r = clamp(baseR + jitterR, rMin, rMax);

        const pos = polarToCartesian(cx, cy, r, angle);

        const safeId = `pt-${s.index}-${idx}`;
        out.push({
          source_name: item?.source_name || '',
          sold_year: item?.sold_year || '',
          img: item?.s3_image_url || '',
          source: item?.source || '',
          title: item?.title || '',
          price: item?.price || '',
          size: item?.size || '',
          sector: s.name,
          id: safeId,
          x: pos.x,
          y: pos.y,
          sim,
        });
      });
    }
    //@ts-ignore
    return out;
  }, [data, sectors, cx, cy, rMin, rMax, minSim, maxSim]);

  // compute tooltip position so it stays inside SVG
  //@ts-ignore
  function getTooltipPos(px, py) {
    let tx = px + 30;
    let ty = py - TOOLTIP_H / 2;
    if (tx + TOOLTIP_W > width - 8) tx = px - TOOLTIP_W - 30;
    if (ty < 8) ty = 8;
    if (ty + TOOLTIP_H > height - 8) ty = height - TOOLTIP_H - 8;
    return { tx, ty };
  }

  return (
    <Box>
      <Box sx={{ overflow: 'hidden', borderRadius: 2, height, width }}>
        <svg viewBox={`0 0 ${width} ${height}`} height={height} width={width}>
          {/* clip paths for circular images */}
          <defs>
            <clipPath id="clip-center">
              <circle cx={cx} cy={cy} r={18} />
            </clipPath>
            {points.map((p) => (
              <clipPath key={`clip-${p.id}`} id={`clip-${p.id}`}>
                <circle cx={p.x} cy={p.y} r={22} />
              </clipPath>
            ))}
            <clipPath id="clip-tooltip-img">
              <rect width={TOOLTIP_W} height={120} rx={8} x={0} y={0} />
            </clipPath>
          </defs>
          {/* background */}
          <rect fill={NewColors().mineBackground} height={height} width={width} x="0" y="0" />
          {/* sectors */}
          {sectors.map((s, i) => (
            <path
              d={describeSectorPath(cx, cy, R, s.start, s.end)}
              stroke={NewColors().textPrimary + 30}
              fill={sectorsColor[i]}
              strokeDasharray="6 4"
              strokeWidth="1"
              key={s.name}
            />
          ))}
          {/* rings */}
          <circle
            stroke={NewColors().textPrimary + 30}
            strokeDasharray="6 6"
            fill="none"
            r={ring70}
            cx={cx}
            cy={cy}
          />
          <circle
            stroke={NewColors().textPrimary + 30}
            strokeDasharray="6 6"
            fill="none"
            r={ring85}
            cx={cx}
            cy={cy}
          />
          <circle stroke={NewColors().textPrimary + 50} strokeWidth="2" fill="none" cx={cx} cy={cy} r={R} />
          {/* ring labels */}
          <text
            fill={NewColors().textSecondary}
            y={cy - ring70 - 10}
            textAnchor="middle"
            fontSize="12"
            x={cx}
          >
            Context Reference (&lt;70%)
          </text>
          <text fill={NewColors().primary} y={cy - ring85 - 10} textAnchor="middle" fontSize="12" x={cx}>
            Moderate Match (70–85%)
          </text>
          <text
            fill={NewColors().alternativeColor}
            y={cy - R * 0.3 - 10}
            textAnchor="middle"
            fontSize="12"
            x={cx}
          >
            High Similarity (&gt;85%)
          </text>
          {/* source labels on border */}
          {sectors.map((s, i) => {
            const labelPos = polarToCartesian(cx, cy, R + 22, s.mid);
            return (
              <g key={`label-${s.name}`}>
                <rect
                  fill={sectorsNameBorderColor[i] + 30}
                  x={labelPos.x - 46}
                  y={labelPos.y - 20}
                  height={22}
                  width={90}
                  rx={8}
                />
                <text
                  fill={sectorsNameBorderColor[i]}
                  textAnchor="middle"
                  x={labelPos.x - 1}
                  y={labelPos.y - 6}
                  fontWeight={500}
                  fontSize="10"
                >
                  {s.name}
                </text>
              </g>
            );
          })}

          <g clipPath="url(#clip-center)">
            <image
              preserveAspectRatio="xMidYMid slice"
              href={yourArtworkUrl}
              height={36}
              y={cy - 18}
              x={cx - 18}
              width={36}
            />
          </g>
          <text fill={NewColors().textPrimary} textAnchor="middle" fontSize="10" y={cy + 28} x={cx}>
            Your Artwork
          </text>
          {/* points */}
          {points.map((p) => (
            <g
              onMouseLeave={() => setTooltip(null)}
              onMouseEnter={() => setTooltip(p)}
              style={{ cursor: 'pointer' }}
              key={p.id}
            >
              {/* border */}
              <circle stroke={borderColor(p.sim)} strokeWidth="2" fill="white" cx={p.x} cy={p.y} r={24} />
              {/* image */}
              {p.img ? (
                <g clipPath={`url(#clip-${p.id})`}>
                  <image
                    preserveAspectRatio="xMidYMid slice"
                    href={p.img}
                    x={p.x - 22}
                    y={p.y - 22}
                    height={44}
                    width={44}
                  />
                </g>
              ) : (
                <circle fill="rgba(148,163,184,0.25)" cx={p.x} cy={p.y} r={22} />
              )}
              {/* small check */}
              {p.sim >= 70 && (
                <>
                  <circle
                    stroke={borderColor(p.sim)}
                    strokeWidth="1"
                    cx={p.x + 16}
                    cy={p.y - 16}
                    fill="white"
                    r={7}
                  />
                  <path
                    d={`M ${p.x + 12} ${p.y - 16} L ${p.x + 15} ${p.y - 13} L ${p.x + 20} ${p.y - 19}`}
                    stroke={borderColor(p.sim)}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="1"
                    fill="none"
                  />
                </>
              )}
            </g>
          ))}
          {/* tooltip */}
          {tooltip &&
            (() => {
              const { tx, ty } = getTooltipPos(tooltip.x, tooltip.y);
              const { color } = similarityLabel(tooltip.sim);
              const titleText = tooltip.title?.length > 24 ? tooltip.title.slice(0, 24) + '…' : tooltip.title;
              const isPrivate = tooltip.source === 'Private';

              return (
                <g
                  transform={`translate(${isMobile ? 50 : tx}, ${isMobile ? 0 : ty})`}
                  style={{ pointerEvents: 'none' }}
                >
                  {/* shadow */}
                  <rect
                    fill="rgba(0,0,0,0.10)"
                    height={TOOLTIP_H + 2}
                    width={TOOLTIP_W}
                    rx={10}
                    x={2}
                    y={2}
                  />
                  {/* card bg */}
                  <rect
                    fill={NewColors().cardBackground}
                    stroke={NewColors().borderColor}
                    height={TOOLTIP_H}
                    width={TOOLTIP_W}
                    strokeWidth={1}
                    rx={10}
                    x={0}
                    y={0}
                  />
                  {/* image with padding */}
                  <defs>
                    <clipPath id="clip-tt-img2">
                      <rect
                        width={TOOLTIP_W - TOOLTIP_IMG_PAD * 2}
                        height={TOOLTIP_IMG_H}
                        x={TOOLTIP_IMG_PAD}
                        y={TOOLTIP_IMG_PAD}
                        rx={8}
                      />
                    </clipPath>
                  </defs>
                  <rect
                    width={TOOLTIP_W - TOOLTIP_IMG_PAD * 2}
                    height={TOOLTIP_IMG_H}
                    x={TOOLTIP_IMG_PAD}
                    y={TOOLTIP_IMG_PAD}
                    fill="#F1F5F9"
                    rx={8}
                  />
                  {tooltip.img && (
                    <g clipPath="url(#clip-tt-img2)">
                      <image
                        width={TOOLTIP_W - TOOLTIP_IMG_PAD * 2}
                        preserveAspectRatio="xMidYMid slice"
                        height={TOOLTIP_IMG_H}
                        x={TOOLTIP_IMG_PAD}
                        y={TOOLTIP_IMG_PAD}
                        href={tooltip.img}
                      />
                    </g>
                  )}
                  {/* title */}
                  <text
                    fill={NewColors().textPrimary}
                    y={TOOLTIP_TEXT_TOP + 4}
                    fontWeight={600}
                    x={TOOLTIP_PAD}
                    fontSize="14"
                  >
                    {titleText}
                  </text>
                  {/* source: source_name · sector */}
                  <text
                    fill={NewColors().textSecondary}
                    y={TOOLTIP_TEXT_TOP + 28}
                    fontWeight={400}
                    x={TOOLTIP_PAD}
                    fontSize="12"
                  >
                    {tooltip.source_name}
                    {tooltip.source_name && tooltip.sector ? ' · ' : ''}
                    {tooltip.sector}
                  </text>
                  {/* size */}
                  {tooltip.size ? (
                    <text
                      fill={NewColors().textSecondary}
                      y={TOOLTIP_TEXT_TOP + 44}
                      fontWeight={400}
                      x={TOOLTIP_PAD}
                      fontSize="10"
                    >
                      Size: {tooltip.size}
                    </text>
                  ) : null}
                  {/* match */}
                  {isPrivate ? (
                    <text
                      y={TOOLTIP_TEXT_TOP + 66}
                      fontWeight={500}
                      x={TOOLTIP_PAD}
                      fontSize="12"
                      fill={color}
                    >
                      Year: {tooltip.sold_year}
                    </text>
                  ) : (
                    <text
                      y={TOOLTIP_TEXT_TOP + 66}
                      fontWeight={500}
                      x={TOOLTIP_PAD}
                      fontSize="12"
                      fill={color}
                    >
                      Match: {tooltip.sim}%
                    </text>
                  )}
                  {/* price */}
                  <text
                    fill={NewColors().textSecondary}
                    y={TOOLTIP_TEXT_TOP + 88}
                    fontWeight={500}
                    x={TOOLTIP_PAD}
                    fontSize="12"
                  >
                    Price: {tooltip.price || '—'}
                  </text>
                </g>
              );
            })()}
        </svg>
      </Box>
    </Box>
  );
}
