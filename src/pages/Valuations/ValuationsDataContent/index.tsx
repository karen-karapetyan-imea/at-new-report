import { AnimatePresence } from 'motion/react';
import { Box } from '@mui/material';

import { CollectionsContentHeader } from './CollectionsContentHeader';
import { ValuationsDataType } from '../constants';
import { ValuationsCard } from './ValuationsCard';

import { AnimatedGridItem } from '/src/common/motion';

type Props = {
  valuationsData: ValuationsDataType;
};

export const ValuationsDataContent = ({ valuationsData }: Props) => {
  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        gap: '12px',
      }}
    >
      <CollectionsContentHeader valuationsData={valuationsData} />
      <Box
        sx={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          justifyContent: 'space-between',
          columnGap: '24px',
          display: 'grid',
          rowGap: '24px',
          width: '100%',
          gap: '16px',
          pb: '16px',
          mt: '6px',
        }}
      >
        <AnimatePresence mode="popLayout">
          {valuationsData.items.map((valuation, index) => {
            return (
              <AnimatedGridItem key={valuation.id} index={index}>
                <ValuationsCard valuation={valuation} />
              </AnimatedGridItem>
            );
          })}
        </AnimatePresence>
      </Box>
    </Box>
  );
};
