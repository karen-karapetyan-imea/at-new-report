import { ImageSquareIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { SingleVerificationType } from '../../constants';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  verification: SingleVerificationType;
};

export const ArtworkCell = ({ verification }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <>
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          pl: '24px',
        }}
      >
        {verification?.artwork?.s3Url ? (
          <FadeInBackgroundImage
            sx={{
              backgroundColor: 'transparent',
              borderRadius: '4px',
              height: '62px',
              width: '62px',
            }}
            src={verification?.artwork?.s3Url}
          />
        ) : (
          <Box
            sx={{
              border: `1px solid ${NewColors().borderColor + 80}`,
              backgroundColor: NewColors().borderColor + 40,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '4px',
              display: 'flex',
              height: '62px',
              width: '62px',
            }}
          >
            <ImageSquareIcon color={NewColors().textSecondary} size={22} />
          </Box>
        )}
        <Box sx={{ flexDirection: 'column', display: 'flex', ml: '12px' }}>
          <Typography
            sx={{
              fontFamily: 'Libre Caslon Display',
              fontSize: isMobile ? 18 : 22,
              fontStyle: 'italic',
            }}
            component={'span'}
          >
            {verification?.artwork?.title}
            {verification?.artwork?.creationYear && (
              <Typography
                sx={{
                  fontFamily: 'Libre Caslon Display',
                  fontSize: isMobile ? 18 : 22,
                  fontStyle: 'normal',
                }}
                component={'span'}
              >
                {', '}
                {verification?.artwork?.creationYear}
              </Typography>
            )}
          </Typography>
          {!verification?.artwork?.medium &&
          !(
            verification?.artwork?.width &&
            verification?.artwork?.height &&
            verification?.artwork?.sizeUnit
          ) ? null : (
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              {verification?.artwork?.medium}
              {' · '}
              {verification?.artwork?.width &&
                verification?.artwork?.height &&
                verification?.artwork?.sizeUnit &&
                verification?.artwork?.width +
                  ' x ' +
                  verification?.artwork?.height +
                  ' ' +
                  (verification?.artwork?.depth ? ' x ' + verification?.artwork?.depth + ' ' : '') +
                  verification?.artwork?.sizeUnit?.toLowerCase()}
            </Typography>
          )}
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            {verification?.publicId || 'ID assigned when submitted'}
          </Typography>
        </Box>
      </Box>
    </>
  );
};
