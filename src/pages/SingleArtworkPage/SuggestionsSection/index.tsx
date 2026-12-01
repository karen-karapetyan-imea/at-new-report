import { StarIcon } from '@phosphor-icons/react';
import { SetStateAction, Dispatch } from 'react';
import { Typography, Box } from '@mui/material';

import { ArtyTradersMarketplace } from './ArtyТradersMarketplace';
import { IsUnknownArtistBlock } from '../UI/IsUnknownArtistBlock';
import { SalesVerification } from './SalesVerification';
import { SectionHeader } from '../UI/SectionHeader';
import { UnlockValuation } from './UnlockValuation';
import { RequestAdvisory } from './RequestAdvisory';
import { ATPrivateSales } from './ATPrivateSales';
import { LiveTracking } from './LiveTracking';
import { ExpertReview } from './ExpertReview';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  trackingSessionId: string | undefined;
  isBasicValuation: boolean;
  isUnknownArtist: boolean;
};

export const SuggestionsSection = ({
  trackingSessionId,
  isBasicValuation,
  setIsProcessing,
  isUnknownArtist,
}: Props) => {
  const { isMobile } = useArtyContext();

  const { singleArtworkData } = useSingleArtworkContext();

  return (
    <Box
      sx={{
        width: '100%',
        ...BoxShadowStyles,
        flexDirection: 'column',
        overflow: 'hidden',
        display: 'flex',
      }}
    >
      <Box
        sx={{
          padding: isMobile ? '12px 12px 0 12px' : '24px 24px 0 24px',
          alignItems: 'center',
          display: 'flex',
          gap: '8px',
        }}
      >
        <StarIcon color={NewColors().warning} weight="fill" size={22} />
        <Typography
          sx={{
            fontWeight: 500,
          }}
          color={NewColors().textSecondary}
        >
          Smart Recommendations
        </Typography>
      </Box>
      <SectionHeader
        description="Smart recommendations to help you improve market readiness, strengthen credibility, and explore the next best actions for this artwork."
        title="ArtyTraders Suggestions"
      />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <Box
          sx={{ padding: isMobile ? '12px' : '24px', flexDirection: 'column', display: 'flex', gap: '16px' }}
        >
          {!trackingSessionId && <LiveTracking />}
          {isBasicValuation && (
            <UnlockValuation isBasicValuation={isBasicValuation} setIsProcessing={setIsProcessing} />
          )}
          {singleArtworkData.isOwnedByUser && <ArtyTradersMarketplace />}
          <SalesVerification />
          <ATPrivateSales />
          <ExpertReview />
          <RequestAdvisory />
        </Box>
      )}
    </Box>
  );
};
