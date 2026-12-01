import { ImageSquareIcon } from '@phosphor-icons/react';
import CircleIcon from '@mui/icons-material/Circle';
import { Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { CollectionItemType } from '../../Collections/constants';
import { ValuationSStatusEnum } from '../../Artworks/constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  singleCollection: CollectionItemType | null;
  blockWidth: null | number;
};

export const ImagesSection = ({ singleCollection, blockWidth }: Props) => {
  const { isMobile } = useArtyContext();

  const generateContent = (valuationStatus: string) => {
    switch (valuationStatus) {
      case ValuationSStatusEnum.PENDING:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().textSecondary + 20,
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().textSecondary, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Not Evaluated
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.IN_PROGRESS:
      case ValuationSStatusEnum.COMPLETED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().primary + 20,
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().primary}
            >
              Processing
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.APPROVED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().alternativeColor + 20,
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().alternativeColor}
            >
              Evaluated
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.FAILED:
      case ValuationSStatusEnum.REJECTED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().invalid + 20,
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().invalid, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().invalid}
            >
              Rejected
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  const navigate = useNavigate();

  const handleGoToArtworkPage = (artworkId: string) => {
    navigate(`/artworks/artwork/${artworkId}`);
  };

  return (
    <Box>
      {singleCollection?.artworks.length == 0 ? (
        <Box
          sx={[
            {
              backgroundColor: NewColors().cardBackground,
              flexDirection: 'column',
              alignItems: 'center',
              display: 'flex',
              padding: '12px',
              ...BoxShadowStyles,
              mt: isMobile ? '' : '12px',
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
            No artworks yet
          </Typography>
        </Box>
      ) : (
        <Box sx={{ overflowX: 'auto', width: '100%' }}>
          <Box
            sx={{
              width: 'max-content',
              paddingTop: '12px',
              display: 'flex',
              gap: '12px',
              pb: '6px',
            }}
          >
            {singleCollection?.artworks.map((artwork) => {
              return (
                <Box
                  sx={{
                    backgroundColor: NewColors().cardBackground,
                    flexDirection: 'column',
                    height: 'max-content',
                    cursor: 'pointer',
                    display: 'flex',
                    ...BoxShadowStyles,
                    // @ts-ignore
                    width: isMobile ? '150px' : blockWidth,
                    overflow: 'hidden',
                  }}
                  onClick={() => {
                    handleGoToArtworkPage(artwork.id);
                  }}
                  key={artwork.id}
                >
                  <Box
                    sx={{
                      backgroundColor: NewColors().blockBackground,
                      backgroundImage: `url("${artwork.s3Url}")`,
                      height: isMobile ? '120px' : '162px',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: 'contain',
                      position: 'relative',
                      width: '100%',
                    }}
                  ></Box>
                  <Box sx={{ padding: '12px' }}>
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 400 : 500,
                        fontSize: isMobile ? 12 : 16,
                        height: '36px',
                      }}
                    >
                      {artwork.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 10 : 12,
                        fontWeight: 400,
                        mt: '4px',
                        mb: '8px',
                      }}
                      color={NewColors().textSecondary}
                    >
                      {artwork.artist.name}
                    </Typography>
                    {generateContent(artwork.valuationStatus)}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
};
