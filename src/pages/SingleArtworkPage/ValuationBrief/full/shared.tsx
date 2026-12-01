/**
 * Shared pieces of the full valuation (the report's section code, ported 2026-11-27): colour
 * tokens, icons, section header and box, "show more", small formatters. Colours are CSS variables
 * defined on `.vb` (vb.css), so every section follows the light / dark theme.
 */
import {
  type Icon as PhosphorIcon,
  MagnifyingGlassIcon,
  GraduationCapIcon,
  InstagramLogoIcon,
  FacebookLogoIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CaretRightIcon,
  TrendDownIcon,
  BuildingsIcon,
  CaretDownIcon,
  CaretLeftIcon,
  ChartLineIcon,
  FileTextIcon,
  CalendarIcon,
  BookOpenIcon,
  TrendUpIcon,
  SparkleIcon,
  CaretUpIcon,
  ShieldIcon,
  MapPinIcon,
  PulseIcon,
  GlobeIcon,
  CheckIcon,
  InfoIcon,
} from '@phosphor-icons/react';
import { CSSProperties, ReactNode, useState, useRef } from 'react';

import { type CropBox, CropImg } from './CropImg';
import { useLabelStep, useM, A, C } from './util';

const ICONS: Record<string, PhosphorIcon> = {
  magnifier: MagnifyingGlassIcon,
  chartLineUp: ChartLineUpIcon,
  checkCircle: CheckCircleIcon,
  instagram: InstagramLogoIcon,
  arrowRight: ArrowRightIcon,
  facebook: FacebookLogoIcon,
  gradCap: GraduationCapIcon,
  caretRight: CaretRightIcon,
  buildings: BuildingsIcon,
  caretLeft: CaretLeftIcon,
  caretDown: CaretDownIcon,
  chartLine: ChartLineIcon,
  trendDown: TrendDownIcon,
  calendar: CalendarIcon,
  bookOpen: BookOpenIcon,
  fileText: FileTextIcon,
  caretUp: CaretUpIcon,
  sparkle: SparkleIcon,
  trendUp: TrendUpIcon,
  shield: ShieldIcon,
  mapPin: MapPinIcon,
  pulse: PulseIcon,
  globe: GlobeIcon,
  check: CheckIcon,
  info: InfoIcon,
};

export const Icon = ({ color, name, size, fill }: { fill?: boolean; color: string; name: string; size: number }) => {
  if (name === 'circle')
    return (
      <svg style={{ flex: 'none', color }} viewBox="0 0 256 256" aria-hidden="true" height={size} width={size}>
        <circle fill={fill ? 'currentColor' : 'none'} strokeWidth={fill ? 0 : 16} stroke="currentColor" cx="128" cy="128" r="104" />
      </svg>
    );
  const Glyph = ICONS[name];
  if (!Glyph) return null;
  return <Glyph weight={fill ? 'fill' : 'regular'} style={{ flex: 'none' }} aria-hidden="true" color={color} size={size} />;
};

/**
 * A section's title (any "N. " numbering in it is dropped: the groups carry the question numbers), its
 * one-line takeaway, and an optional ⓘ that opens a note on how to read the section.
 */
export const SectionHeader = ({ title, take, desc, info }: { info?: ReactNode; desc?: string; take?: string; title: string }) => {
  const M = useM();
  const [open, setOpen] = useState(false);
  const t = String(title).replace(/^\d+\.\s*/, '');
  const line = take || desc;
  return (
    <div style={{ padding: M ? '18px 12px 12px' : '30px 24px 18px' }} className="sh">
      <div className="sh-b">
        <p className="sh-t">
          {t}
          {info && (
            <button
              aria-label={open ? 'Hide the note on this section' : 'How to read this section'}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="sh-info"
              type="button"
            >
              <Icon color="currentColor" name="info" size={16} />
            </button>
          )}
        </p>
        {line && <p className="sh-d">{line}</p>}
        {info && open && <p className="sh-note">{info}</p>}
      </div>
    </div>
  );
};

export const SectionBox = ({ children, style }: { style?: CSSProperties; children: ReactNode }) => (
  <div style={{ flexDirection: 'column', display: 'flex', width: '100%', ...style }} className="sec">
    {children}
  </div>
);

export const ShowMoreBar = ({ onToggle, total, open }: { onToggle: () => void; total?: number; open: boolean }) => (
  <button
    style={{
      justifyContent: 'center',
      backgroundColor: C.card,
      alignItems: 'center',
      cursor: 'pointer',
      font: 'inherit',
      display: 'flex',
      width: '100%',
      gap: '8px',
      border: 0,
    }}
    aria-expanded={open}
    onClick={onToggle}
    type="button"
  >
    <span style={{ color: 'var(--act)', marginBottom: 12, fontWeight: 400, marginTop: 12, fontSize: 14 }}>
      {open ? 'Show fewer' : total ? `Show all ${total}` : 'Show more'}
    </span>
    <Icon name={open ? 'caretUp' : 'caretDown'} color="var(--act)" size={18} />
  </button>
);

export const NoInfo = () => (
  <div
    style={{
      backgroundColor: A(C.invalid, '20'),
      border: `1px solid ${C.invalid}`,
      alignItems: 'center',
      borderRadius: '6px',
      paddingLeft: '16px',
      display: 'flex',
      height: '44px',
    }}
  >
    <p style={{ color: C.invalid, fontWeight: 600, fontSize: 14, margin: 0 }}>No Information</p>
  </div>
);

export const Pill = ({ children, color }: { children: ReactNode; color: string }) => (
  <span style={{ display: 'inline-flex', whiteSpace: 'nowrap', alignItems: 'center', fontWeight: 500, fontSize: 12, color: C.ts, gap: 6 }}>
    <i style={{ borderRadius: '50%', background: color, flex: 'none', height: 7, width: 7 }} />
    {children}
  </span>
);


/**
 * A round thumbnail inside an SVG, drawn as an HTML <img> (foreignObject): S3 copies have no file
 * extension and are served as generic binary data, which SVG <image> refuses but <img> shows.
 */
export const SvgThumb = ({ round = true, radius, crop, src, x, y, w, h }: { crop?: CropBox | null; radius?: number; round?: boolean; src: string; x: number; y: number; w: number; h: number }) => (
  <foreignObject style={{ pointerEvents: 'none' }} height={h} width={w} x={x} y={y}>
    <CropImg style={{ borderRadius: round ? '50%' : radius ?? 0 }} crop={crop} fit="cover" src={src} />
  </foreignObject>
);

/**
 * The year labels under a bar chart, as cells of the chart's own grid: one every `step` years (the
 * smallest of 1, 2, 5, 10 that fits `labelPx` per label, from the grid's measured width), plus the
 * selected year; each label may spill into its empty neighbours.
 */
export const YearLabels = ({ labelPx, years, short, isOn, size, row }: { isOn: (y: number) => boolean; labelPx: number; years: number[]; short?: boolean; size: number; row: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const step = useLabelStep(ref, years.length, labelPx);
  return (
    <>
      <span style={{ gridColumn: '1 / -1', gridRow: row, height: 0 }} aria-hidden="true" ref={ref} />
      {years.map((y, i) => {
        const on = isOn(y);
        return (
          <span
            style={{ fontVariantNumeric: 'tabular-nums', color: on ? 'var(--tp)' : C.ts, fontWeight: on ? 700 : 400, justifySelf: 'center', whiteSpace: 'nowrap', textAlign: 'center', gridColumn: i + 1, fontSize: size, gridRow: row }}
            key={y}
          >
            {on || y % step === 0 ? (short ? `'${String(y).slice(2)}` : y) : ''}
          </span>
        );
      })}
    </>
  );
};
