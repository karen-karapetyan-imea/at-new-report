import { Button, Box } from '@mui/material';

import type { SeriesGroupKey, SaleGroupKey } from './types';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  connectedGroups: Record<SaleGroupKey, boolean>;
  onToggleConnect: (group: SaleGroupKey) => void;
  availableGroups: Set<SeriesGroupKey>;
};

const BUTTONS: {
  color: 'primary' | 'secondary' | 'success';
  connectLabel: string;
  mobileLabel: string;
  group: SaleGroupKey;
  noun: string;
}[] = [
  {
    connectLabel: 'Connect auction gaps',
    mobileLabel: 'Auction',
    noun: 'auction gaps',
    color: 'primary',
    group: 'auction',
  },
  {
    connectLabel: 'Connect comparable',
    mobileLabel: 'Comparable',
    group: 'comparable',
    noun: 'comparable',
    color: 'success',
  },
  {
    connectLabel: 'Connect private gaps',
    mobileLabel: 'Private',
    noun: 'private gaps',
    color: 'secondary',
    group: 'private',
  },
];

export const TopPart = ({ connectedGroups, availableGroups, onToggleConnect }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        alignItems: 'center',
        padding: '12px',
        display: 'flex',
        gap: '8px',
      }}
    >
      {BUTTONS.map(({ connectLabel, mobileLabel, group, color, noun }) => {
        const isConnected = connectedGroups[group];
        return (
          <Button
            variant={isConnected ? 'outlined' : 'contained'}
            sx={{ borderRadius: '8px', height: '28px' }}
            disabled={!availableGroups.has(group)}
            onClick={() => onToggleConnect(group)}
            color={color}
            size="small"
            key={group}
          >
            {isMobile ? mobileLabel : isConnected ? `Disconnect ${noun}` : connectLabel}
          </Button>
        );
      })}
    </Box>
  );
};
