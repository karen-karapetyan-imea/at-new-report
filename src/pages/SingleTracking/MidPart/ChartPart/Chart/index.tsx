import { useCallback, useState, useMemo } from 'react';
import { useTheme, Box } from '@mui/material';
import { parseISO } from 'date-fns';

import type { SeriesGroupKey, SaleGroupKey, ChartDatum, SalePoint, Sale } from './types';

import { PREDICTION_GROUPS, SALE_GROUPS, hashToUnit } from './constants';
import { MiddlePart } from './MiddlePart';
import { BottomPart } from './BottomPart';
import { TopPart } from './TopPart';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  selectedArtworkId: string;
  data: ChartDatum[];
};

// Sales without a date are spread over their year at a stable pseudo-random
// position, never later than today.
function getSaleTime(sale: Sale, year: string, id: string, todayTime: number) {
  if (sale.date) return Math.min(parseISO(sale.date).getTime(), todayTime);
  const yearStart = new Date(Number(year), 0, 1).getTime();
  const yearEnd = Math.min(new Date(Number(year) + 1, 0, 1).getTime(), todayTime);
  return yearStart + hashToUnit(`${id}-${sale.name}-${sale.price}`) * (yearEnd - yearStart);
}

function buildSalePoints(data: ChartDatum[], todayTime: number): SalePoint[] {
  return data
    .flatMap((datum) =>
      SALE_GROUPS.flatMap(({ field, key }) =>
        (datum[field] ?? []).map((sale, index) => {
          const id = `${key}-${datum.year}-${index}`;
          return { time: getSaleTime(sale, datum.year, id, todayTime), group: key, sale, id };
        }),
      ),
    )
    .filter((point) => !Number.isNaN(point.time))
    .sort((a, b) => a.time - b.time);
}

export const Chart = ({ selectedArtworkId, data }: Props) => {
  // Subscribing to the theme re-renders the chart on light/dark switch, so NewColors() picks the new mode.

  useTheme();
  const colors = NewColors();

  const [todayTime] = useState(() => Date.now());
  const [connectedGroups, setConnectedGroups] = useState<Record<SaleGroupKey, boolean>>({
    comparable: false,
    auction: false,
    private: false,
  });
  const [selectedGroups, setSelectedGroups] = useState<Set<SeriesGroupKey>>(new Set());

  const points = useMemo(() => buildSalePoints(data, todayTime), [data, todayTime]);

  // The datum holding the current artwork splits history from predictions.
  const todayIndex = useMemo(() => {
    const byArtwork = data.findIndex((d) => d.currentOwnerArtwork);
    if (byArtwork !== -1) return byArtwork;
    return data.findIndex((d) => d.year === String(new Date(todayTime).getFullYear()));
  }, [data, todayTime]);

  const todayDatum = todayIndex === -1 ? undefined : data[todayIndex];
  const predictionData = useMemo(() => (todayIndex === -1 ? [] : data.slice(todayIndex)), [data, todayIndex]);

  // Which legend groups actually have data — used to disable empty filters / connect buttons.
  const availableGroups = useMemo(() => {
    const set = new Set<SeriesGroupKey>(points.map((p) => p.group));
    PREDICTION_GROUPS.forEach((g) => {
      if (predictionData.some((d) => typeof d[g.field] === 'number')) set.add(g.key);
    });
    return set;
  }, [points, predictionData]);

  const isGroupVisible = useCallback(
    (group: SeriesGroupKey) => selectedGroups.size === 0 || selectedGroups.has(group),
    [selectedGroups],
  );

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handleSelectGroup = useCallback((group: SeriesGroupKey) => {
    setSelectedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  }, []);

  const handleShowAll = useCallback(() => setSelectedGroups(new Set()), []);

  const handleToggleConnect = useCallback(
    (group: SaleGroupKey) => setConnectedGroups((prev) => ({ ...prev, [group]: !prev[group] })),
    [],
  );

  return (
    <Box
      sx={{
        // The SVG is transparent, so this background follows the light/dark theme.
        backgroundColor: colors.mineBackground,
        overflow: 'hidden',
        maxWidth: '1200px',
        width: '100%',
        ...BoxShadowStyles,
      }}
    >
      <TopPart
        onToggleConnect={handleToggleConnect}
        connectedGroups={connectedGroups}
        availableGroups={availableGroups}
      />

      <MiddlePart
        selectedArtworkId={selectedArtworkId}
        connectedGroups={connectedGroups}
        isGroupVisible={isGroupVisible}
        predictionData={predictionData}
        todayDatum={todayDatum}
        todayTime={todayTime}
        points={points}
      />

      <BottomPart
        onSelectGroup={handleSelectGroup}
        availableGroups={availableGroups}
        selectedGroups={selectedGroups}
        onShowAll={handleShowAll}
      />
    </Box>
  );
};
