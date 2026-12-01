import type { PointerEvent as ReactPointerEvent } from 'react';

import {
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  ArrowsOutSimpleIcon,
  MouseScrollIcon,
  HandIcon,
} from '@phosphor-icons/react';
import { useLayoutEffect, useEffect, useState, useMemo, useRef, useId } from 'react';
import { Typography, IconButton, Button, Box } from '@mui/material';
import { addMonths, format } from 'date-fns';

import type { PredictionGroupKey, SeriesGroupKey, SaleGroupKey, ChartDatum, SalePoint } from './types';

import {
  HISTORICAL_WIDTH_RATIO,
  formatAxisCurrency,
  PREDICTION_GROUPS,
  MIN_ZOOM_SPAN_MS,
  SALE_GROUPS,
  YEAR_MS,
  C,
} from './constants';
import { PredictionTooltip, SaleTooltip } from './tooltips';
import { ArtPin } from './ArtPin';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  isGroupVisible: (group: SeriesGroupKey) => boolean;
  connectedGroups: Record<SaleGroupKey, boolean>;
  todayDatum: ChartDatum | undefined;
  // Data from the Today datum onwards (the predictive zone).
  predictionData: ChartDatum[];
  selectedArtworkId: string;
  // Sorted by time.
  points: SalePoint[];
  todayTime: number;
};

// Visible window of the historical (time) axis, in ms.
type View = { start: number; end: number };

type Hovered =
  | { group: PredictionGroupKey; kind: 'prediction'; value: number; year: string; x: number; y: number }
  | { point: SalePoint; kind: 'sale'; x: number; y: number };

const PLOT_HEIGHT = 560;
const MARGIN = { bottom: 34, right: 24, left: 64, top: 36 };
const TOOLTIP_GAP = 18;
const SALE_TOOLTIP = { halfHeight: 165, width: 300 };
const PREDICTION_TOOLTIP = { halfHeight: 32, width: 150 };
const ZOOM_FACTOR = 1.2;
const BUTTON_ZOOM_FACTOR = 1.5;
const DIMMED_OPACITY = 0.2;

const SALE_COLOR = Object.fromEntries(SALE_GROUPS.map((g) => [g.key, g.color])) as Record<
  SaleGroupKey,
  string
>;

function getYAxis(maxValue: number) {
  if (maxValue <= 0) return { ticks: [0], max: 1 };
  const raw = maxValue / 5;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * magnitude >= raw) ?? 10) * magnitude;
  const max = Math.ceil(maxValue / step) * step;
  const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
  return { ticks, max };
}

// Tick density follows the zoom level: every 2 years → yearly → half-yearly → quarterly.
function getTimeTicks({ start, end }: View) {
  const years = (end - start) / YEAR_MS;
  const [months, pattern]: [number, string] =
    years > 6 ? [24, 'yyyy'] : years > 3 ? [12, 'yyyy'] : years > 1.5 ? [6, "MMM ''yy"] : [3, "MMM ''yy"];

  const ticks: { label: string; time: number }[] = [];
  let cursor = new Date(new Date(start).getFullYear(), 0, 1);
  while (cursor.getTime() < start) cursor = addMonths(cursor, months);
  while (cursor.getTime() <= end) {
    ticks.push({ label: format(cursor, pattern), time: cursor.getTime() });
    cursor = addMonths(cursor, months);
  }
  return ticks;
}

// Keeps the window inside the full range; null means "not zoomed".
function clampView(start: number, span: number, full: View): null | View {
  if (span >= full.end - full.start) return null;
  const clampedStart = Math.min(Math.max(start, full.start), full.end - span);
  return { end: clampedStart + span, start: clampedStart };
}

// Scales the window around `anchor` (ms); a factor below 1 zooms in.
function zoomView(current: View, full: View, factor: number, anchor: number): null | View {
  const span = current.end - current.start;
  const nextSpan = Math.max(MIN_ZOOM_SPAN_MS, span * factor);
  return clampView(anchor - ((anchor - current.start) / span) * nextSpan, nextSpan, full);
}

const toPath = (coords: { x: number; y: number }[]) =>
  coords.map(({ x, y }, i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');

export const MiddlePart = ({
  selectedArtworkId,
  connectedGroups,
  isGroupVisible,
  predictionData,
  todayDatum,
  todayTime,
  points,
}: Props) => {
  const colors = NewColors();
  const clipId = `history-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<null | SVGSVGElement>(null);
  const dragRef = useRef<{ startX: number; view: View } | null>(null);

  const [hovered, setHovered] = useState<Hovered | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [view, setView] = useState<null | View>(null);
  // "Scroll to zoom / Drag to pan" hint: shown on every page load until the first zoom-in.
  const [isZoomHintVisible, setIsZoomHintVisible] = useState(true);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // ── Scales ─────────────────────────────────────────────────────────────────
  const fullView = useMemo<View>(() => {
    const start = points.length ? points[0].time : todayTime - 10 * YEAR_MS;
    return { start: Math.min(start, todayTime - MIN_ZOOM_SPAN_MS), end: todayTime };
  }, [points, todayTime]);

  const currentView = view ?? fullView;
  const span = currentView.end - currentView.start;
  const spanYears = span / YEAR_MS;

  const plotLeft = MARGIN.left;
  const plotRight = Math.max(width - MARGIN.right, plotLeft + 1);
  const plotTop = MARGIN.top;
  const plotBottom = PLOT_HEIGHT - MARGIN.bottom;
  const todayX = plotLeft + (plotRight - plotLeft) * HISTORICAL_WIDTH_RATIO;
  const historyWidth = todayX - plotLeft;

  const currentArtwork = todayDatum?.currentOwnerArtwork;
  const pinValue = todayDatum?.currentOwner ?? currentArtwork?.price ?? null;

  const yAxis = useMemo(() => {
    const values = [
      ...points.map((p) => p.sale.price),
      ...predictionData.flatMap((d) => PREDICTION_GROUPS.map((g) => d[g.field])),
      pinValue,
    ].filter((v): v is number => typeof v === 'number');
    return getYAxis(Math.max(0, ...values));
  }, [points, predictionData, pinValue]);

  const xTime = (time: number) => plotLeft + ((time - currentView.start) / span) * historyWidth;
  const xPrediction = (index: number) =>
    predictionData.length > 1
      ? todayX + (index / (predictionData.length - 1)) * (plotRight - todayX)
      : todayX;
  const yValue = (value: number) => plotBottom - (value / yAxis.max) * (plotBottom - plotTop);

  // ── Zoom (wheel) and pan (drag) — historical zone only ─────────────────────
  // The native wheel listener needs the latest geometry without re-binding.
  const latestRef = useRef({ historyWidth, currentView, fullView, plotLeft });
  useLayoutEffect(() => {
    latestRef.current = { historyWidth, currentView, fullView, plotLeft };
  });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (event: WheelEvent) => {
      const { currentView: current, historyWidth: hw, fullView: full, plotLeft: left } = latestRef.current;
      const x = event.clientX - svg.getBoundingClientRect().left;
      if (x < left || x > left + hw) return;
      event.preventDefault();
      const anchor = current.start + ((x - left) / hw) * (current.end - current.start);
      const next = zoomView(current, full, event.deltaY > 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR, anchor);
      setView(next);
      if (next) setIsZoomHintVisible(false);
      setHovered(null);
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, []);

  const isZoomed = view !== null;
  const isMaxZoom = span <= MIN_ZOOM_SPAN_MS;

  // Zoom buttons scale around the centre of the visible window.
  const handleButtonZoom = (factor: number) => {
    const next = zoomView(currentView, fullView, factor, currentView.start + span / 2);
    setView(next);
    if (next) setIsZoomHintVisible(false);
  };

  const handlePointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
    if (!isZoomed || x < plotLeft || x > todayX) return;
    dragRef.current = { startX: event.clientX, view: currentView };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    setHovered(null);
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dragSpan = drag.view.end - drag.view.start;
    const shift = ((event.clientX - drag.startX) / historyWidth) * dragSpan;
    setView(clampView(drag.view.start - shift, dragSpan, fullView));
  };

  const handlePointerUp = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setIsDragging(false);
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  // ── Derived render data ────────────────────────────────────────────────────
  const visiblePoints = points.filter(
    (p) => isGroupVisible(p.group) && p.time >= currentView.start && p.time <= currentView.end,
  );
  const isPinVisible =
    !!currentArtwork && pinValue !== null && PREDICTION_GROUPS.some((g) => isGroupVisible(g.key));
  const pinY = pinValue !== null ? yValue(pinValue) : 0;
  const sameArtworkPoints = isPinVisible ? visiblePoints.filter((p) => p.sale.isSameArtwork) : [];

  const dotSize = spanYears < 5 ? 10 : 8;
  const pointsCount = visiblePoints.length + (isPinVisible ? 1 : 0);
  const spanLabel = spanYears >= 10 ? `${Math.round(spanYears)}y` : `${spanYears.toFixed(1)}y`;

  const hoveredGroup: null | SeriesGroupKey =
    hovered?.kind === 'sale' ? hovered.point.group : (hovered?.group ?? null);
  const opacityFor = (group: SeriesGroupKey) => (hoveredGroup && hoveredGroup !== group ? DIMMED_OPACITY : 1);
  const fade = { transition: 'opacity 0.2s' };

  const timeTicks = getTimeTicks(currentView).filter(
    (tick) => xTime(tick.time) >= plotLeft && xTime(tick.time) <= todayX - 24,
  );
  const todayYear = Number(predictionData[0]?.year);

  const predictionSeries = PREDICTION_GROUPS.filter((g) => isGroupVisible(g.key)).map((group) => ({
    ...group,
    coords: predictionData.flatMap((datum, index) => {
      const value = datum[group.field];
      return typeof value === 'number'
        ? [{ x: xPrediction(index), y: yValue(value), year: datum.year, index, value }]
        : [];
    }),
  }));

  const tooltipPosition = (x: number, y: number, size: { halfHeight: number; width: number }) => ({
    left: x + TOOLTIP_GAP + size.width > width ? x - TOOLTIP_GAP - size.width : x + TOOLTIP_GAP,
    top: Math.min(Math.max(y, size.halfHeight), PLOT_HEIGHT - size.halfHeight),
  });

  const axisTextProps = { fill: colors.textSecondary, fontSize: 9 };

  return (
    <Box>
      {/* Info strip */}
      <Box
        sx={{
          borderBottom: `1px solid ${colors.borderColor}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 12px',
          flexWrap: 'wrap',
          display: 'flex',
          gap: '8px',
        }}
      >
        <Typography
          sx={{
            fontSize: 11,
          }}
          color={colors.textSecondary}
        >
          {format(currentView.start, 'd MMM yyyy')} – {format(currentView.end, 'd MMM yyyy')} ·{' '}
          <Box sx={{ color: colors.textPrimary, fontWeight: 700 }} component="span">
            {spanLabel}
          </Box>{' '}
          · {pointsCount} points · dot {dotSize}px
        </Typography>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
          <Typography
            sx={{
              display: { sm: 'block', xs: 'none' },
              fontSize: 10,
            }}
            color={colors.textSecondary}
          >
            scroll to zoom · drag to pan · history only
          </Typography>
          <Button
            sx={{ borderRadius: '8px', minWidth: '64px', height: '26px' }}
            onClick={() => setView(null)}
            disabled={!isZoomed}
            variant="outlined"
            size="small"
          >
            Reset
          </Button>
        </Box>
      </Box>

      {/* Plot */}
      <Box
        sx={{
          '@keyframes connectDraw': { from: { strokeDashoffset: 1 }, to: { strokeDashoffset: 0 } },
          '@keyframes sameArtworkFlow': { to: { strokeDashoffset: -18 } },
          height: `${PLOT_HEIGHT}px`,
          position: 'relative',
          width: '100%',
        }}
        ref={containerRef}
      >
        <svg
          style={{ touchAction: 'pan-y', userSelect: 'none', display: 'block' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerCancel={handlePointerUp}
          onPointerUp={handlePointerUp}
          height={PLOT_HEIGHT}
          width={width}
          ref={svgRef}
        >
          {width > 0 && (
            <>
              <defs>
                <clipPath id={clipId}>
                  <rect width={historyWidth + 1} height={PLOT_HEIGHT} x={plotLeft} y={0} />
                </clipPath>
                <linearGradient id={`${clipId}-prediction`} x1="0" x2="1" y1="0" y2="0">
                  <stop stopColor={C.standard} stopOpacity={0.04} offset="0%" />
                  <stop stopColor={C.standard} stopOpacity={0.1} offset="100%" />
                </linearGradient>
              </defs>

              {/* Predictive zone background */}
              <rect
                fill={`url(#${clipId}-prediction)`}
                height={plotBottom - plotTop + 12}
                width={plotRight - todayX + 8}
                y={plotTop - 12}
                x={todayX}
              />

              {/* Historical zone hit area (zoom / pan cursor) */}
              <rect
                style={{ cursor: isZoomed ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
                height={plotBottom - plotTop}
                width={historyWidth}
                fill="transparent"
                x={plotLeft}
                y={plotTop}
              />

              {/* Y grid + labels */}
              {yAxis.ticks.map((tick) => (
                <g key={tick}>
                  <line
                    stroke={colors.borderColor}
                    y1={yValue(tick)}
                    y2={yValue(tick)}
                    strokeWidth={1}
                    x2={plotRight}
                    x1={plotLeft}
                  />
                  <text
                    {...axisTextProps}
                    dominantBaseline="middle"
                    x={plotLeft - 8}
                    textAnchor="end"
                    y={yValue(tick)}
                  >
                    {formatAxisCurrency(tick)}
                  </text>
                </g>
              ))}

              {/* X axis */}
              <line
                stroke={colors.textSecondary}
                y1={plotBottom}
                y2={plotBottom}
                x2={plotRight}
                x1={plotLeft}
              />
              {timeTicks.map((tick) => (
                <g key={tick.time}>
                  <line
                    stroke={colors.textSecondary}
                    x1={xTime(tick.time)}
                    x2={xTime(tick.time)}
                    y2={plotBottom + 4}
                    y1={plotBottom}
                  />
                  <text {...axisTextProps} x={xTime(tick.time)} y={plotBottom + 18} textAnchor="middle">
                    {tick.label}
                  </text>
                </g>
              ))}
              {predictionData.map((datum, index) => (
                <g key={datum.year}>
                  <line
                    stroke={colors.textSecondary}
                    x1={xPrediction(index)}
                    x2={xPrediction(index)}
                    y2={plotBottom + 4}
                    y1={plotBottom}
                  />
                  {(Number(datum.year) - todayYear) % 2 === 0 && (
                    <text {...axisTextProps} x={xPrediction(index)} y={plotBottom + 18} textAnchor="middle">
                      {datum.year}
                    </text>
                  )}
                </g>
              ))}

              {/* Zone labels */}
              <text
                x={plotLeft + historyWidth / 2}
                fill={colors.textSecondary}
                letterSpacing="0.08em"
                y={plotBottom - 12}
                textAnchor="middle"
                fontWeight={700}
                fontSize={10}
              >
                HISTORICAL · {spanLabel.toUpperCase()}
              </text>
              <text
                x={todayX + (plotRight - todayX) / 2}
                letterSpacing="0.08em"
                y={plotBottom - 12}
                textAnchor="middle"
                fill={C.standard}
                fontWeight={700}
                opacity={0.7}
                fontSize={10}
              >
                PREDICTIVE
              </text>

              {/* Today divider */}
              <line
                strokeDasharray="5 4"
                y1={plotTop - 12}
                strokeWidth={1.5}
                stroke={C.today}
                y2={plotBottom}
                x1={todayX}
                x2={todayX}
              />

              {/* Connected gaps (clipped to the historical zone) */}
              <g clipPath={`url(#${clipId})`}>
                {SALE_GROUPS.filter((g) => connectedGroups[g.key] && isGroupVisible(g.key)).map((group) => (
                  <path
                    d={toPath(
                      points
                        .filter((p) => p.group === group.key)
                        .map((p) => ({ y: yValue(p.sale.price), x: xTime(p.time) })),
                    )}
                    style={{ animation: 'connectDraw 0.8s ease-out', ...fade }}
                    strokeWidth={group.key === 'comparable' ? 1.5 : 2}
                    opacity={opacityFor(group.key)}
                    strokeLinejoin="round"
                    stroke={group.color}
                    strokeDasharray={1}
                    key={group.key}
                    pathLength={1}
                    fill="none"
                  />
                ))}
              </g>

              {/* Same artwork → current artwork animated links */}
              {sameArtworkPoints.map((point) => (
                <line
                  opacity={hoveredGroup && hoveredGroup !== point.group ? DIMMED_OPACITY : 0.9}
                  style={{ animation: 'sameArtworkFlow 0.8s linear infinite', ...fade }}
                  y1={yValue(point.sale.price)}
                  key={`link-${point.id}`}
                  x1={xTime(point.time)}
                  stroke={C.sameArtwork}
                  strokeDasharray="6 3"
                  strokeWidth={1.5}
                  x2={todayX}
                  y2={pinY}
                />
              ))}

              {/* Historical points */}
              {visiblePoints.map((point) => {
                const cx = xTime(point.time);
                const cy = yValue(point.sale.price);
                const color = SALE_COLOR[point.group];
                const isHovered = hovered?.kind === 'sale' && hovered.point.id === point.id;
                const radius = (isHovered ? dotSize * 1.5 : dotSize) / 2;
                return (
                  <g
                    onMouseEnter={() => !isDragging && setHovered({ kind: 'sale', x: cx, y: cy, point })}
                    style={{ cursor: 'pointer', ...fade }}
                    onMouseLeave={() => setHovered(null)}
                    opacity={opacityFor(point.group)}
                    key={point.id}
                  >
                    {hoveredGroup === point.group && (
                      <circle r={dotSize / 2 + 5} opacity={0.25} fill={color} cx={cx} cy={cy} />
                    )}
                    <circle strokeWidth={1.5} stroke="#FFFFFF" fill={color} r={radius} cx={cx} cy={cy} />
                    <circle r={Math.max(radius, 7)} fill="transparent" cx={cx} cy={cy} />
                  </g>
                );
              })}

              {/* Predictive dashed lines */}
              {predictionSeries.map((series) => (
                <g opacity={opacityFor(series.key)} key={series.key} style={fade}>
                  <path
                    strokeWidth={series.key === 'standard' ? 2 : 1.5}
                    d={toPath(series.coords)}
                    stroke={series.color}
                    strokeDasharray="5 4"
                    fill="none"
                  />
                  {series.coords
                    .filter((c) => !(c.index === 0 && isPinVisible))
                    .map((c) => {
                      const isHovered =
                        hovered?.kind === 'prediction' &&
                        hovered.group === series.key &&
                        hovered.year === c.year;
                      return (
                        <g
                          onMouseEnter={() =>
                            !isDragging &&
                            setHovered({
                              kind: 'prediction',
                              group: series.key,
                              value: c.value,
                              year: c.year,
                              x: c.x,
                              y: c.y,
                            })
                          }
                          onMouseLeave={() => setHovered(null)}
                          style={{ cursor: 'pointer' }}
                          key={c.year}
                        >
                          <circle
                            r={isHovered ? 6.5 : 4}
                            fill={series.color}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                            cx={c.x}
                            cy={c.y}
                          />
                          <circle fill="transparent" cx={c.x} cy={c.y} r={8} />
                        </g>
                      );
                    })}
                </g>
              ))}
            </>
          )}
        </svg>

        {width > 0 && (
          <>
            {/* Today badge */}
            <Box
              sx={{
                background: colors.cardBackground,
                border: `1px solid ${C.today}40`,
                padding: '2px 7px 2px 5px',
                top: `${plotTop - 24}px`,
                left: `${todayX + 6}px`,
                pointerEvents: 'none',
                position: 'absolute',
                whiteSpace: 'nowrap',
                alignItems: 'center',
                borderRadius: '99px',
                fontSize: '10px',
                fontWeight: 700,
                display: 'flex',
                color: C.today,
                gap: '3px',
              }}
            >
              <Box sx={{ fontSize: '9px', opacity: 0.7 }} component="span">
                ▼
              </Box>
              Today
            </Box>

            {/* Zoom controls, just left of the Today line */}
            <Box
              sx={{
                left: `${todayX - 38}px`,
                top: `${plotTop - 12}px`,
                flexDirection: 'column',
                position: 'absolute',
                display: 'flex',
                zIndex: 20,
                gap: '6px',
              }}
            >
              {[
                {
                  onClick: () => handleButtonZoom(1 / BUTTON_ZOOM_FACTOR),
                  icon: <MagnifyingGlassPlusIcon size={16} />,
                  disabled: isMaxZoom,
                  label: 'Zoom in',
                },
                {
                  onClick: () => handleButtonZoom(BUTTON_ZOOM_FACTOR),
                  icon: <MagnifyingGlassMinusIcon size={16} />,
                  disabled: !isZoomed,
                  label: 'Zoom out',
                },
                {
                  icon: <ArrowsOutSimpleIcon size={16} />,
                  onClick: () => setView(null),
                  disabled: !isZoomed,
                  label: 'Reset zoom',
                },
              ].map(({ disabled, onClick, label, icon }) => (
                <IconButton
                  sx={{
                    '&.Mui-disabled': {
                      borderColor: colors.borderColor,
                      color: colors.textSecondary,
                      opacity: 0.35,
                    },
                    '&:hover': { color: colors.textPrimary },
                    border: `1px solid ${colors.primary}`,
                    background: colors.cardBackground,
                    color: colors.textSecondary,
                    borderRadius: '6px',
                    height: '28px',
                    width: '28px',
                    padding: 0,
                  }}
                  disabled={disabled}
                  aria-label={label}
                  onClick={onClick}
                  title={label}
                  key={label}
                >
                  {icon}
                </IconButton>
              ))}
            </Box>

            {/* First-visit hint, hidden after the first zoom-in */}
            {isZoomHintVisible && (
              <Box
                sx={{
                  border: `1px solid ${colors.borderColor}`,
                  left: `${plotLeft + historyWidth / 2}px`,
                  background: colors.cardBackground,
                  transform: 'translateX(-50%)',
                  top: `${plotBottom - 72}px`,
                  color: colors.textPrimary,
                  pointerEvents: 'none',
                  position: 'absolute',
                  whiteSpace: 'nowrap',
                  borderRadius: '99px',
                  alignItems: 'center',
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  display: 'flex',
                  gap: '10px',
                  zIndex: 20,
                }}
              >
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }} component="span">
                  <MouseScrollIcon color={C.today} size={16} />
                  Scroll to zoom
                </Box>
                <Box
                  sx={{ background: colors.borderColor, alignSelf: 'stretch', width: '1px' }}
                  component="span"
                />
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }} component="span">
                  <HandIcon size={16} />
                  Drag to pan
                </Box>
              </Box>
            )}

            {/* Current artwork pin on the Today line */}
            {isPinVisible && currentArtwork && (
              <Box sx={{ opacity: hoveredGroup ? 0.3 : 1, transition: 'opacity 0.2s' }}>
                <ArtPin
                  selectedArtworkId={selectedArtworkId}
                  topPct={(pinY / PLOT_HEIGHT) * 100}
                  leftPct={(todayX / width) * 100}
                  artwork={currentArtwork}
                />
              </Box>
            )}

            {/* Tooltip */}
            {hovered && (
              <Box
                sx={{
                  ...(hovered.kind === 'sale'
                    ? tooltipPosition(hovered.x, hovered.y, SALE_TOOLTIP)
                    : tooltipPosition(hovered.x, hovered.y, PREDICTION_TOOLTIP)),
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  position: 'absolute',
                  zIndex: 30,
                }}
              >
                {hovered.kind === 'sale' ? (
                  <SaleTooltip color={SALE_COLOR[hovered.point.group]} sale={hovered.point.sale} />
                ) : (
                  <PredictionTooltip
                    color={PREDICTION_GROUPS.find((g) => g.key === hovered.group)?.color ?? C.standard}
                    label={PREDICTION_GROUPS.find((g) => g.key === hovered.group)?.label ?? ''}
                    value={hovered.value}
                    year={hovered.year}
                  />
                )}
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};
