import { Typography, Button, Box } from '@mui/material';

import type { LegendButton } from './constants';
import type { SeriesGroupKey } from './types';

import { HISTORICAL_LEGEND, PREDICTIVE_LEGEND } from './constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  onSelectGroup: (group: SeriesGroupKey) => void;
  availableGroups: Set<SeriesGroupKey>;
  selectedGroups: Set<SeriesGroupKey>;
  onShowAll: () => void;
};

const dotSx = (color: string, active: boolean) => ({
  transition: 'transform 0.3s',
  backgroundColor: color,
  borderRadius: '50%',
  height: '8px',
  flexShrink: 0,
  width: '8px',
  ...(active && {
    boxShadow: `0 0 0 3px color-mix(in srgb, ${color} 20%, transparent)`,
  }),
});

function LegendChip({
  baseBtnSx,
  disabled,
  onClick,
  active,
  btn,
}: {
  baseBtnSx: Record<string, unknown>;
  onClick: () => void;
  btn: LegendButton;
  disabled: boolean;
  active: boolean;
}) {
  return (
    <Button
      sx={{
        ...baseBtnSx,
        ...(active && {
          backgroundColor: `color-mix(in srgb, ${btn.color} 8%, white)`,
          borderColor: btn.color,
          color: '#111827',
        }),
        '&.Mui-disabled': { opacity: 0.4 },
      }}
      disabled={disabled}
      onClick={onClick}
      color="secondary"
      disableRipple
    >
      <Box sx={dotSx(btn.color, active)} component="span" />
      {btn.label}
    </Button>
  );
}

const GroupLabel = ({ children }: { children: string }) => (
  <Typography
    sx={{
      color: NewColors().textSecondary,
      fontSize: '10px',
      fontWeight: 600,
      pl: '2px',
    }}
  >
    {children}
  </Typography>
);

const Divider = () => (
  <Box sx={{ backgroundColor: NewColors().borderColor, alignSelf: 'stretch', width: '1px', mr: '12px' }} />
);

export const BottomPart = ({ availableGroups, selectedGroups, onSelectGroup, onShowAll }: Props) => {
  const { isMobile } = useArtyContext();

  const baseBtnSx = {
    '&:hover': { backgroundColor: '#f3f4f6', color: '#111827' },
    transition: 'background-color  0.3s,color 0.3s',
    border: `1px solid ${NewColors().borderColor}`,
    backgroundColor: NewColors().cardBackground,
    fontSize: isMobile ? '8px' : '10px',
    color: NewColors().textSecondary,
    fontWeight: isMobile ? 400 : 500,
    alignItems: 'center',
    borderRadius: '16px',
    padding: '2px 6px',
    display: 'flex',
    minWidth: 0,
    gap: '6px',
  };

  const isAll = selectedGroups.size === 0;

  return (
    <Box
      sx={{
        borderTop: `1px solid ${NewColors().borderColor}`,
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        padding: '12px',
        display: 'flex',
      }}
    >
      {/* All */}
      <Box
        sx={{
          pr: isMobile ? '8px' : '12px',
          justifyContent: 'center',
          flexDirection: 'column',
          display: 'flex',
          gap: '6px',
        }}
      >
        <Button
          sx={{
            ...baseBtnSx,
            mt: '22px',
            ...(isAll && {
              backgroundColor: 'color-mix(in srgb, #111827 8%, white)',
              borderColor: '#111827',
              color: '#111827',
            }),
          }}
          onClick={onShowAll}
          disableRipple
        >
          <Box sx={dotSx('#111827', isAll)} component="span" />
          All
        </Button>
      </Box>

      {!isMobile && <Divider />}

      {/* Historical */}
      <Box sx={{ pr: isMobile ? '8px' : '12px', flexDirection: 'column', display: 'flex', gap: '6px' }}>
        <GroupLabel>Historical</GroupLabel>
        <Box sx={{ flexWrap: 'wrap', display: 'flex', gap: '5px' }}>
          {HISTORICAL_LEGEND.map((btn) => (
            <LegendChip
              disabled={!availableGroups.has(btn.group)}
              onClick={() => onSelectGroup(btn.group)}
              active={selectedGroups.has(btn.group)}
              baseBtnSx={baseBtnSx}
              key={btn.group}
              btn={btn}
            />
          ))}
        </Box>
      </Box>

      {!isMobile && <Divider />}

      {/* Predictive */}
      <Box sx={{ pr: isMobile ? '8px' : '12px', flexDirection: 'column', display: 'flex', gap: '6px' }}>
        <GroupLabel>Predictive</GroupLabel>
        <Box sx={{ flexWrap: 'wrap', display: 'flex', gap: '5px' }}>
          {PREDICTIVE_LEGEND.map((btn) => (
            <LegendChip
              disabled={!availableGroups.has(btn.group)}
              onClick={() => onSelectGroup(btn.group)}
              active={selectedGroups.has(btn.group)}
              baseBtnSx={baseBtnSx}
              key={btn.group}
              btn={btn}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};
