import { useSearchParams, useParams } from 'react-router-dom';
import { useMediaQuery, useTheme, Box } from '@mui/material';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { TrackingSessionRightSideDataType, TrackingSessionTopDataType, ArtNewsResponse } from './constants';
import { ValuationSStatusEnum, ArtworkType } from '../Artworks/constants';
import { CollectionItemType } from '../Collections/constants';
import { CollectionOverview } from './CollectionOverview';
import { PortfolioOverview } from './PortfolioOverview';
import { ATRecommendations } from './ATRecommendations';
import { ArtNewsTicker } from './ArtNewsTicker';
import { Acquisition } from './Acquisition';
import { ChatSection } from './ChatSection';
import { RightSide } from './RightSide';
import { LeftSide } from './LeftSide';
import { MidPart } from './MidPart';

import { getTrackingSessionData, getSingleTrackingData, getArtNews } from '/src/services/trackingService';
import { revealChildrenSx, RevealGroup, DURATION, enterSx } from '/src/common/motion';
import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { getSingleCollection } from '/src/services/collectionsService';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const SingleTracking = () => {
  const [reloadPage, setReloadPage] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isLoadingTrackingSession, setIsLoadingTrackingSession] = useState(false);
  const [singleCollection, setSingleCollection] = useState<CollectionItemType | null>(null);
  const [selectedArtworkId, setSelectedArtworkId] = useState('');
  const [defaultCollectionId, setDefaultCollectionId] = useState('');
  const [conversationId, setConversationId] = useState<null | number>(null);
  const [isArtworkTrack, setIsArtworkTrack] = useState(false);
  const [trackingSessionRightSideData, setTrackingSessionRightSideData] =
    useState<null | TrackingSessionRightSideDataType>(null);
  const [trackingSessionTopData, setTrackingSessionTopData] = useState<null | TrackingSessionTopDataType>(
    null,
  );
  const [trackingSessionCenterData, setTrackingSessionCenterData] =
    useState<null | TrackingSessionTopDataType>(null);
  const [artNews, setArtNews] = useState<ArtNewsResponse>({ refreshedAt: null, articles: [] });
  const [isLoadingArtNews, setIsLoadingArtNews] = useState(true);

  const { toggleColorMode, colorMode } = useThemeContext();
  const { isMobile } = useArtyContext();
  const theme = useTheme();

  const [searchParams] = useSearchParams();

  const artworkId = searchParams.get('artworkId');

  const { id } = useParams();

  const getCollection = async (id: string) => {
    try {
      const { data } = await getSingleCollection(id as string);
      setSingleCollection(data);
      return data;
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  const getTrackingSession = async (trackingSessionId: string, artworkId: string) => {
    setIsLoadingTrackingSession(true);
    try {
      const { data } = await getTrackingSessionData({ trackingSessionId, artworkId });
      setTrackingSessionCenterData({ ...data.tradingData.center_panel, imageUrl: data.imageUrl });
      setTrackingSessionTopData(data.tradingData.top_panel);
      setTrackingSessionRightSideData(data.tradingData.right_panel);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingTrackingSession(false);
    }
  };

  const fetchArtNews = async () => {
    setIsLoadingArtNews(true);
    try {
      const { data } = await getArtNews();
      setArtNews(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setArtNews({ refreshedAt: null, articles: [] });
    } finally {
      setIsLoadingArtNews(false);
    }
  };

  const getSingleTracking = async () => {
    try {
      const { data } = await getSingleTrackingData(id as string);
      setConversationId(data.conversationId);
      if (data.trackingType === 'COLLECTION') {
        const collectionData = await getCollection(data.collectionId);
        setDefaultCollectionId(data.collectionId);
        if (artworkId) {
          setSelectedArtworkId(artworkId);
          return;
        }
        const firstApprovedArtwork = collectionData.artworks.find((artwork: ArtworkType) => {
          return artwork.valuationStatus === ValuationSStatusEnum.APPROVED;
        });
        if (firstApprovedArtwork) {
          setSelectedArtworkId(firstApprovedArtwork.id);
          return;
        }
        return;
      }

      if (data.trackingType === 'ARTWORK') {
        setIsArtworkTrack(true);
        if (artworkId) {
          setSelectedArtworkId(artworkId);
          return;
        }
        setSelectedArtworkId(data.artworkId);
        return;
      }
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  useEffect(() => {
    if (colorMode === 'light') {
      toggleColorMode();
    }
    setIsPageLoading(true);
    getSingleTracking();
    fetchArtNews();
  }, []);

  useDidUpdate(() => {
    if (!reloadPage) {
      return;
    }
    setIsPageLoading(true);
    getSingleTracking();
    setReloadPage(false);
  }, [reloadPage]);

  useDidUpdate(() => {
    if (!selectedArtworkId) {
      return;
    }
    getTrackingSession(id!, selectedArtworkId);
    setIsPageLoading(false);
  }, [selectedArtworkId]);

  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <>
      {isPageLoading ? (
        <LayoutLoader />
      ) : (
        <Box
          sx={{
            ...enterSx('fadeUp'),
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
            width: '100%',
            gap: '12px',
          }}
        >
          {(isLoadingArtNews || artNews.articles.length > 0) && (
            <ArtNewsTicker isLoading={isLoadingArtNews} articles={artNews.articles} />
          )}
          {isTablet && !isMobile ? (
            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
                width: '100%',
                gap: '8px',
              }}
            >
              <Box sx={{ display: 'flex', width: '100%', gap: '8px' }}>
                {!isArtworkTrack && (
                  <Box sx={{ ...enterSx('slideRight', { duration: DURATION.pop }), width: '50%' }}>
                    <LeftSide
                      isLoadingTrackingSession={isLoadingTrackingSession}
                      setSelectedArtworkId={setSelectedArtworkId}
                      selectedArtworkId={selectedArtworkId}
                      singleCollection={singleCollection}
                      setReloadPage={setReloadPage}
                    />
                  </Box>
                )}
                <Box
                  sx={{
                    ...enterSx('slideLeft', { duration: DURATION.pop, delay: 0.08 }),
                    width: isArtworkTrack ? '100%' : '50%',
                  }}
                >
                  <RightSide
                    institutionalResearch={trackingSessionCenterData?.institutionalResearch}
                    trackingSessionRightSideData={trackingSessionRightSideData}
                    isLoadingTrackingSession={isLoadingTrackingSession}
                  />
                </Box>
              </Box>
              <Box sx={{ ...enterSx('fadeUp', { duration: DURATION.pop, delay: 0.16 }), width: '100%' }}>
                <MidPart
                  // @ts-ignore
                  trackingSessionCenterData={trackingSessionCenterData}
                  isLoadingTrackingSession={isLoadingTrackingSession}
                  trackingSessionTopData={trackingSessionTopData}
                  selectedArtworkId={selectedArtworkId}
                  singleCollection={singleCollection}
                  isArtworkTrack={isArtworkTrack}
                />
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                display: 'flex',
                width: '100%',
                gap: '8px',
              }}
            >
              {!isArtworkTrack && (
                <Box
                  sx={{
                    ...enterSx('slideRight', { duration: DURATION.pop }),
                    width: isMobile ? '100%' : '20%',
                  }}
                >
                  <LeftSide
                    isLoadingTrackingSession={isLoadingTrackingSession}
                    setSelectedArtworkId={setSelectedArtworkId}
                    selectedArtworkId={selectedArtworkId}
                    singleCollection={singleCollection}
                    setReloadPage={setReloadPage}
                  />
                </Box>
              )}
              <Box
                sx={{
                  ...enterSx('fadeUp', { duration: DURATION.pop, delay: 0.08 }),
                  width: isMobile ? '100%' : isArtworkTrack ? '78%' : '58%',
                }}
              >
                <MidPart
                  // @ts-ignore
                  trackingSessionCenterData={trackingSessionCenterData}
                  isLoadingTrackingSession={isLoadingTrackingSession}
                  trackingSessionTopData={trackingSessionTopData}
                  selectedArtworkId={selectedArtworkId}
                  singleCollection={singleCollection}
                  isArtworkTrack={isArtworkTrack}
                />
              </Box>
              <Box
                sx={{
                  ...enterSx('slideLeft', { duration: DURATION.pop, delay: 0.16 }),
                  width: isMobile ? '100%' : '22%',
                }}
              >
                <RightSide
                  institutionalResearch={trackingSessionCenterData?.institutionalResearch}
                  trackingSessionRightSideData={trackingSessionRightSideData}
                  isLoadingTrackingSession={isLoadingTrackingSession}
                />
              </Box>
            </Box>
          )}
          <RevealGroup
            sx={{
              ...revealChildrenSx(),
              flexDirection: isMobile || isTablet ? 'column' : 'row',
              display: 'flex',
              width: '100%',
              gap: '12px',
            }}
          >
            <CollectionOverview defaultCollectionId={defaultCollectionId} />
            <PortfolioOverview />
          </RevealGroup>
          <RevealGroup sx={revealChildrenSx()}>
            <Acquisition
              // @ts-ignore
              trackingSessionCenterData={trackingSessionCenterData}
              selectedArtworkId={selectedArtworkId}
            />
          </RevealGroup>
          <RevealGroup sx={revealChildrenSx()}>
            <ATRecommendations selectedArtworkId={selectedArtworkId} />
          </RevealGroup>
          <ChatSection setConversationId={setConversationId} conversationId={conversationId} />
        </Box>
      )}
    </>
  );
};

export default SingleTracking;
