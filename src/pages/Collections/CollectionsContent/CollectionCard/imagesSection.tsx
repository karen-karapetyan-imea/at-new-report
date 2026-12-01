import { FolderOpenIcon } from '@phosphor-icons/react';
import { Box } from '@mui/material';

import { CollectionItemType } from '../../constants';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { NewColors } from '/src/globalStyles/colors';

type Props = { collection: CollectionItemType };

export const ImagesSection = ({ collection }: Props) => {
  return (
    <>
      {!collection.artworks.length ? (
        <Box
          sx={{
            backgroundColor: NewColors().blockBackground,
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            height: '160px',
            width: '100%',
          }}
        >
          <FolderOpenIcon color={NewColors().textSecondary} size={60} />
        </Box>
      ) : (
        <Box
          sx={{
            justifyContent: 'space-between',
            position: 'relative',
            display: 'flex',
            height: '160px',
            width: '100%',
          }}
        >
          <FadeInBackgroundImage sx={{ height: '100%', width: '33%' }} src={collection.artworks[0].s3Url} />
          {collection.artworks[1] ? (
            <FadeInBackgroundImage sx={{ height: '100%', width: '33%' }} src={collection.artworks[1].s3Url} />
          ) : (
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
                height: '100%',
                width: '33%',
              }}
            >
              <FolderOpenIcon color={NewColors().textSecondary} size={60} />
            </Box>
          )}
          {collection.artworks[2] ? (
            <FadeInBackgroundImage sx={{ height: '100%', width: '33%' }} src={collection.artworks[2].s3Url} />
          ) : (
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
                height: '100%',
                width: '33%',
              }}
            >
              <FolderOpenIcon color={NewColors().textSecondary} size={60} />
            </Box>
          )}
        </Box>
      )}
    </>
  );
};
