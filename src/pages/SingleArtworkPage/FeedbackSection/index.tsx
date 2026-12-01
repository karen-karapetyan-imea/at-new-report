import { Typography, Box } from '@mui/material';
import { useParams } from 'react-router-dom';

import { NumberSelector } from './NumberSelector';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { setFeedbackPost } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const FeedbackSection = () => {
  const { isMobile } = useArtyContext();
  const { valuationRating } = useSingleArtworkContext();

  const { id } = useParams();

  const setFeedback = async () => {
    try {
      await setFeedbackPost({ valuationId: id as string, rating: valuationRating });
    } catch (error) {
      console.error(error);
    }
  };

  useDidUpdate(() => {
    const timer = setTimeout(() => {
      setFeedback();
    }, 800);

    return () => {
      clearTimeout(timer);
    };
  }, [valuationRating]);

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground,
        padding: isMobile ? '12px' : '24px',
        ...BoxShadowStyles,
        flexDirection: 'column',
        alignItems: 'center',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontWeight: isMobile ? 600 : 700,
          fontSize: isMobile ? 18 : 22,
          textAlign: 'center',
        }}
      >
        Share Your Feedback
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          textAlign: 'center',
          fontWeight: 400,
          mt: '6px',
        }}
        color={NewColors().textSecondary}
      >
        Please rate your experience from 1 to 10
      </Typography>
      <NumberSelector />
      {/* <Box sx={{ height: '21px' }}>
        <Typography
          color={NewColors().alternativeColor}
          fontSize={isMobile ? 12 : 14}
          textAlign={'center'}
          fontWeight={400}
        >
          Your rating has been updated.
        </Typography>
      </Box> */}
      <Typography
        sx={{
          textAlign: 'center',
          fontWeight: 400,
          fontSize: 14,
          mt: '6px',
        }}
        color={NewColors().textSecondary}
      >
        We will be happy to support you next!
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 12 : 14,
          textAlign: 'center',
          fontWeight: 500,
          mt: '6px',
        }}
      >
        Best Regards,
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 12 : 14,
          textAlign: 'center',
          fontWeight: 500,
        }}
      >
        Arty Traders Manager
      </Typography>
    </Box>
  );
};
