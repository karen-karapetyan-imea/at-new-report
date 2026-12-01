import { SetStateAction, Dispatch } from 'react';
import { AnimatePresence } from 'motion/react';
import { Box } from '@mui/material';

import { CollectionsContentHeader } from './CollectionsContentHeader';
import { CollectionsDataType } from '../constants';
import { CollectionCard } from './CollectionCard';

import { AnimatedGridItem } from '/src/common/motion';

type Props = {
  setReloadPage: Dispatch<SetStateAction<boolean>>;
  collectionsData: CollectionsDataType;
};

export const CollectionsContent = ({ collectionsData, setReloadPage }: Props) => {
  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        gap: '12px',
      }}
    >
      <CollectionsContentHeader collectionsData={collectionsData} />
      <Box
        sx={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
          columnGap: '24px',
          display: 'grid',
          rowGap: '16px',
          width: '100%',
          gap: '16px',
          pb: '16px',
          mt: '6px',
        }}
      >
        <AnimatePresence mode="popLayout">
          {collectionsData.items.map((collection, index) => {
            return (
              <AnimatedGridItem key={collection.id} index={index}>
                <CollectionCard setReloadPage={setReloadPage} collection={collection} />
              </AnimatedGridItem>
            );
          })}
        </AnimatePresence>
      </Box>
    </Box>
  );
};
