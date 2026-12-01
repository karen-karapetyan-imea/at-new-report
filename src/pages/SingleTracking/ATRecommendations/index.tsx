import { CircularProgress, Typography, IconButton, Box } from '@mui/material';
import { ArrowClockwiseIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { RecommendationsDataType } from '../constants';
import { ImagesSection } from './ImagesSection';

import { getRecommendations } from '/src/services/trackingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { selectedArtworkId: string };

export const ATRecommendations = ({ selectedArtworkId }: Props) => {
  const [isLoadingArtworkData, setIsLoadingArtworkData] = useState(true);
  const [refreshRecommendations, setRefreshRecommendations] = useState(false);
  const [recommendations, setRecommendations] = useState<null | RecommendationsDataType>(null);

  const { isMobile } = useArtyContext();

  const getRecommendationsData = async () => {
    setIsLoadingArtworkData(true);
    try {
      const { data } = await getRecommendations({
        refresh: refreshRecommendations,
        artworkId: selectedArtworkId,
      });
      setRecommendations(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingArtworkData(false);
    }
  };

  const handleRefreshRecommendations = () => {
    setRefreshRecommendations(true);
  };

  useDidUpdate(() => {
    (async () => {
      if (refreshRecommendations) {
        getRecommendationsData();
        setRefreshRecommendations(false);
      }
    })();
  }, [refreshRecommendations]);

  useEffect(() => {
    getRecommendationsData();
  }, [selectedArtworkId]);

  return (
    <>
      <Box sx={{ width: '100%', ...BoxShadowStyles, overflow: 'hidden' }}>
        {isLoadingArtworkData ? (
          <Box
            sx={{
              justifyContent: 'center',
              flexDirection: 'column',
              alignItems: 'center',
              height: '514px',
              display: 'flex',
              width: '100%',
              gap: '6px',
            }}
          >
            <CircularProgress size={36} />
            <Typography color={NewColors().primary}>Loading Data</Typography>
          </Box>
        ) : (
          <Box
            sx={{
              padding: '12px',
              width: '100%',
            }}
          >
            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                display: 'flex',
                width: '100%',
                gap: '8px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 16,
                }}
              >
                AT Recommendations
              </Typography>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
                <Box
                  sx={{
                    backgroundColor: NewColors().alternativeColor + 20,
                    borderRadius: '10px',
                    padding: '2px 8px',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 14,
                    }}
                    color={NewColors().alternativeColor}
                  >
                    {recommendations?.bestMatchCount} Best Matches
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  {recommendations?.count} artworks
                </Typography>
                <IconButton
                  sx={{
                    color: NewColors().textSecondary,
                  }}
                  onClick={handleRefreshRecommendations}
                  size="small"
                >
                  <ArrowClockwiseIcon size={22} />
                </IconButton>
              </Box>
            </Box>
            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
                mt: '16px',
              }}
            >
              <ImagesSection selectedArtworkId={selectedArtworkId} imagesData={recommendations?.items} />
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
};
