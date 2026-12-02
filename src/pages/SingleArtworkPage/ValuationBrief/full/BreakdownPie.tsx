export type BreakdownPart = { v: number | string; l: string; n: number; m: number; c: string };

type Value = BreakdownPart['v'];
type Props = {
  parts: BreakdownPart[];
  cross: boolean;
  isOn: (value: Value) => boolean;
  isDimmed: (value: Value) => boolean;
  onToggle: (value: Value) => void;
};

const CENTER = 60;
const RADIUS = 57;
const INNER_RADIUS = 35;

const point = (fraction: number, radius: number) => {
  const angle = (fraction - 0.25) * 2 * Math.PI;
  return `${CENTER + radius * Math.cos(angle)} ${CENTER + radius * Math.sin(angle)}`;
};

const sector = (start: number, end: number) => {
  const large = end - start > 0.5 ? 1 : 0;
  return [
    `M ${point(start, RADIUS)}`,
    `A ${RADIUS} ${RADIUS} 0 ${large} 1 ${point(end, RADIUS)}`,
    `L ${point(end, INNER_RADIUS)}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 ${large} 0 ${point(start, INNER_RADIUS)} Z`,
  ].join(' ');
};

const Slice = ({ start, end, color }: { start: number; end: number; color: string }) =>
  end - start >= 1
    ? (
      <circle
        cx={CENTER}
        cy={CENTER}
        r={(RADIUS + INNER_RADIUS) / 2}
        strokeWidth={RADIUS - INNER_RADIUS}
        stroke={color}
        fill="none"
      />
    )
    : <path d={sector(start, end)} fill={color} />;

export const BreakdownPie = ({ parts, cross, isOn, isDimmed, onToggle }: Props) => {
  const shown = parts.filter(({ n }) => n > 0);
  const total = shown.reduce((sum, { n }) => sum + n, 0);
  if (!total) return <p className="ex-pie-empty">No data</p>;

  let offset = 0;
  const slices = shown.map((part) => {
    const start = offset / total;
    offset += part.n;
    return { ...part, start, end: offset / total };
  });

  const itemLabel = ({ l, m, n }: BreakdownPart) => `${l}: ${cross ? `${m} of ` : ''}${n}`;

  return (
    <div className="ex-pie">
      <svg className="ex-pie-chart" aria-hidden="true" viewBox="0 0 120 120">
        {slices.map((part) => {
          const { start, end, v, c, m, n } = part;
          const matchEnd = start + Math.min(m / n, 1) * (end - start);
          return (
            <g
              key={v}
              data-dimmed={isDimmed(v)}
              onClick={() => onToggle(v)}
              className="ex-pie-slice"
            >
              <title>{itemLabel(part)}</title>
              <Slice
                start={start}
                end={end}
                color={cross ? `color-mix(in srgb, ${c} 36%, var(--sheet))` : c}
              />
              {cross && m > 0 && <Slice start={start} end={matchEnd} color={c} />}
            </g>
          );
        })}
      </svg>
      <ul className="ex-pie-legend">
        {shown.map((part) => (
          <li key={part.v}>
            <button
              type="button"
              data-dimmed={isDimmed(part.v)}
              aria-pressed={isOn(part.v)}
              aria-label={itemLabel(part)}
              onClick={() => onToggle(part.v)}
            >
              <i style={{ backgroundColor: part.c }} aria-hidden="true" />
              {part.l}
              <span className="ex-pie-count">
                {cross ? <><b>{part.m}</b> / {part.n}</> : <b>{part.n}</b>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
