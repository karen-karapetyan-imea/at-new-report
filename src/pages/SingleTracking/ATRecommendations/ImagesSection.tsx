import { ImageSquareIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

import { RecommendationType } from '../constants';
import { ImageItem } from './ImageItem';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  imagesData: RecommendationType[] | undefined;
  selectedArtworkId: string;
};

export const ImagesSection = ({ selectedArtworkId, imagesData }: Props) => {
  const [isLoadingExternalArtworkData, setIsLoadingExternalArtworkData] = useState(false);
  const { isMobile } = useArtyContext();

  return (
    <>
      {imagesData?.length == 0 ? (
        <Box
          sx={[
            {
              backgroundColor: NewColors().cardBackground,
              flexDirection: 'column',
              alignItems: 'center',
              display: 'flex',
              padding: '12px',
              ...BoxShadowStyles,
              mt: isMobile ? '' : '8px',
              width: '100%',
            },
          ]}
        >
          <ImageSquareIcon color={NewColors().primary} size={40} />
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 18,
              fontWeight: 600,
              mt: '12px',
            }}
          >
            No Recommended artworks yet
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 16,
              mb: '24px',
            }}
            color={NewColors().textSecondary}
          >
            Add artworks to start organizing this collection
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            gridTemplateColumns: isMobile
              ? 'repeat(auto-fill, minmax(180px, 1fr))'
              : 'repeat(auto-fill, minmax(230px, 1fr))',
            justifyContent: 'space-between',
            columnGap: '12px',
            display: 'grid',
            rowGap: '12px',
            width: '100%',
            gap: '12px',
          }}
        >
          {imagesData?.map((artwork) => {
            return (
              <ImageItem
                setIsLoadingExternalArtworkData={setIsLoadingExternalArtworkData}
                isLoadingExternalArtworkData={isLoadingExternalArtworkData}
                selectedArtworkId={selectedArtworkId}
                artwork={artwork}
                key={uuidv4()}
              />
            );
          })}
        </Box>
      )}
    </>
  );
};
