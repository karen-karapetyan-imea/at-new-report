import { XCircleIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { SimilarArtworksCurrentArtist } from './SimilarArtworksCurrentArtist';
import { SimilarArtistsArtworks } from './SimilarArtistsArtworks';
import { UnlockYourValuation } from './UnlockYourValuation';
import { ArtworkInfoSection } from './ArtworkInfoSection';
import { ArticlesInterviews } from './ArticlesInterviews';
import { MarketIntelligence } from './MarketIntelligence';
import { ArtistArtworkIndex } from './ArtistArtworkIndex';
import { SuggestionsSection } from './SuggestionsSection';
import { ExhibitionHistory } from './ExhibitionHistory';
import { PricePrediction } from './PricePrediction';
import { FeedbackSection } from './FeedbackSection';
import { ArtworkSection } from './ArtworkSection';
import { ArtistOverview } from './ArtistOverview';
import { MarketChannels } from './MarketChannels';
import { SignalsSummary } from './SignalsSummary';
import { SupportSection } from './SupportSection';
import { ValuationBrief } from './ValuationBrief';
import { ScrollReveal } from './UI/ScrollReveal';
import { SocialNetwork } from './SocialNetwork';
import { PriceSection } from './PriceSection';
import { LiveTracking } from './LiveTracking';
import { Acquisition } from './Acquisition';
import { Header } from './Header';

import { singleArtworkValuationGet, singleArtworkGet } from '/src/services/artworksService';
import { ArtworkReportSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { enterSx } from '/src/common/motion';

const SingleArtworkPage = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [hasValuation, setHasValuation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [canValuate, setCanValuate] = useState(false);
  const [isBasicValuation, setIsBasicValuation] = useState(false);
  const [valuationRejected, setValuationRejected] = useState(false);
  const [isUnknownArtist, setIsUnknownArtist] = useState(false);
  const [trackingSessionData, setTrackingSessionData] = useState<{ isActive: boolean; id: string } | null>(
    null,
  );
  const [valuationRejectionMessage, setValuationRejectionMessage] = useState('');

  const { setSingleArtworkValuationData, setSingleArtworkData, setValuationRating, singleArtworkData } =
    useSingleArtworkContext();

  const { isMobile } = useArtyContext();
  const showBrief = !isUnknownArtist && !isBasicValuation;

  const { id } = useParams();

  const getSingleArtwork = async () => {
    try {
      const { data } = await singleArtworkGet(id as string);
      setIsUnknownArtist(data.artist.isUnknown);

      if (data.isBasic) {
        setIsBasicValuation(true);
      }

      if (data.valuationStatus === 'PENDING') {
        setCanValuate(true);
      }
      if (
        data.valuationStatus !== 'PENDING' &&
        data.valuationStatus !== 'APPROVED' &&
        data.valuationStatus !== 'FAILED' &&
        data.valuationStatus !== 'REJECTED'
      ) {
        setIsProcessing(true);
      }
      setSingleArtworkData(data);
      if (data.valuationStatus === 'APPROVED' || data.valuationStatus === 'REJECTED') {
        setHasValuation(true);
        const { data: valuation } = await singleArtworkValuationGet(id as string);

        if (data.valuationStatus === 'REJECTED') {
          setValuationRejected(true);
          setValuationRejectionMessage(valuation.message);
          return;
        }

        setValuationRating(valuation.rating);
        setSingleArtworkValuationData(valuation.valuationData);
        setTrackingSessionData(valuation.trackingSessionData);
      }
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    getSingleArtwork();
  }, []);

  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      {isPageLoading ? (
        <ArtworkReportSkeleton />
      ) : (
        <Box
          sx={{
            ...enterSx('fadeUp'),
            gap: isMobile ? '12px' : '16px',
            flexDirection: 'column',
            padding: '12px',
            display: 'flex',
            width: '100%',
          }}
        >
          <Header />
          {/* the brief shows the work, its facts and the price itself */}
          {!(showBrief && hasValuation && !valuationRejected) && <ArtworkSection />}
          {canValuate && !isProcessing && <UnlockYourValuation setIsProcessing={setIsProcessing} />}
          {isProcessing && (
            <Box sx={{ width: '100%' }}>
              <iframe
                title="Description of the embedded content"
                src="https://art-intel-forge.lovable.app"
                height="1200"
                width="100%"
              >
                Your browser does not support iframes.
              </iframe>
            </Box>
          )}

          {valuationRejected && (
            <>
              <Box
                sx={{
                  ...BoxShadowStyles,
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '12px',
                  display: 'flex',
                  width: '100%',
                  mt: '8px',
                }}
              >
                <Box
                  sx={{
                    backgroundColor: NewColors().invalid,
                    height: isMobile ? '40px' : '70px',
                    width: isMobile ? '40px' : '70px',
                    mb: isMobile ? '8px' : '16px',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '50%',
                    display: 'flex',
                  }}
                >
                  <XCircleIcon size={isMobile ? 24 : 44} color="white" />
                </Box>
                <Typography
                  sx={{
                    fontSize: isMobile ? 18 : 30,
                    fontWeight: 700,
                  }}
                >
                  Valuation Request Rejected
                </Typography>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 16,
                    fontWeight: 400,
                  }}
                  color={NewColors().invalid}
                >
                  Your valuation was not approved
                </Typography>
              </Box>

              <Box
                sx={{
                  width: '100%',
                  ...BoxShadowStyles,
                  flexDirection: 'column',
                  padding: '12px',
                  display: 'flex',
                }}
              >
                <Typography
                  sx={{
                    fontSize: isMobile ? 14 : 18,
                    fontWeight: 600,
                  }}
                >
                  Reason for Rejection
                </Typography>
                <Typography
                  sx={{
                    fontSize: isMobile ? 12 : 14,
                    fontWeight: 400,
                    mt: '8px',
                  }}
                  color={NewColors().textSecondary}
                >
                  {valuationRejectionMessage}
                </Typography>
              </Box>
            </>
          )}
          {hasValuation && !valuationRejected && (
            <>
              {/* full valuations of known artists: the redesigned brief and full valuation (ValuationBrief);
                  other valuations keep the original sections */}
              {showBrief ? (
                <ValuationBrief tracking={trackingSessionData} />
              ) : (
                <>
              <ScrollReveal>
                <Box
                  sx={{
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '12px' : '16px',
                    display: 'flex',
                    width: '100%',
                  }}
                >
                  <PriceSection isUnknownArtist={isUnknownArtist} />
                  <LiveTracking trackingSessionData={trackingSessionData} isUnknownArtist={isUnknownArtist} />
                </Box>
              </ScrollReveal>
              <ScrollReveal>
                <ArtworkInfoSection />
              </ScrollReveal>

              <ScrollReveal>
                <ArtistOverview isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>
              <ScrollReveal>
                <ExhibitionHistory isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>
              <ScrollReveal>
                <ArticlesInterviews isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>
              <ScrollReveal>
                <MarketChannels isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>
              <ScrollReveal>
                <SocialNetwork isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>
              <ScrollReveal>
                <SimilarArtworksCurrentArtist isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>
              <ScrollReveal>
                <MarketIntelligence isUnknownArtist={isUnknownArtist} />
              </ScrollReveal>

              {!isBasicValuation && (
                <>
                  <ScrollReveal>
                    <PricePrediction isUnknownArtist={isUnknownArtist} />
                  </ScrollReveal>
                  <ScrollReveal>
                    <ArtistArtworkIndex isUnknownArtist={isUnknownArtist} />
                  </ScrollReveal>
                  <ScrollReveal>
                    <SimilarArtistsArtworks isUnknownArtist={isUnknownArtist} />
                  </ScrollReveal>
                  <ScrollReveal>
                    <SignalsSummary isUnknownArtist={isUnknownArtist} />
                  </ScrollReveal>
                </>
              )}
                </>
              )}
              {/* the brief ends with its own "What you can do next" group (ValuationBrief/full/NextSteps) */}
              {!isProcessing && !showBrief && (
                <>
                  {!isBasicValuation && !isUnknownArtist && (
                    <ScrollReveal>
                      <Acquisition selectedArtworkId={singleArtworkData?.id} />
                    </ScrollReveal>
                  )}
                  <ScrollReveal>
                    <SuggestionsSection
                      trackingSessionId={trackingSessionData?.id}
                      isBasicValuation={isBasicValuation}
                      setIsProcessing={setIsProcessing}
                      isUnknownArtist={isUnknownArtist}
                    />
                  </ScrollReveal>
                  <ScrollReveal>
                    <SupportSection />
                  </ScrollReveal>
                  <ScrollReveal>
                    <FeedbackSection />
                  </ScrollReveal>
                </>
              )}
              {isBasicValuation && !isProcessing && (
                <ScrollReveal>
                  <UnlockYourValuation
                    isBasicValuation={isBasicValuation}
                    setIsProcessing={setIsProcessing}
                  />
                </ScrollReveal>
              )}
            </>
          )}
        </Box>
      )}
    </Box>
  );
};

export default SingleArtworkPage;
