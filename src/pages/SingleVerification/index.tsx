import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Box } from '@mui/material';

import { VerificationSent } from './VerificationSent';
import { RightSide } from './RightSide';
import { LeftSide } from './LeftSide';
import { Header } from './Header';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
// import { getAllArtists } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles } from '/src/constants';

const SingleVerification = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);

  const { isMobile } = useArtyContext();
  const { activeStep } = useSingleVerificationContext();

  const { id } = useParams();

  // const {  } = useSingleVerificationContext();
  // console.log(singleArtworkData);

  const getSingleVerificationData = async () => {
    // setIsPageLoading(true);
    try {
      // const { data } = await getSingleCollection(id as string);
      // setSingleCollection(data);
    } catch (error) {
      console.error(error);
      // toast.error('Fail');
    } finally {
      // setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      if (!id || id === 'new') {
        setIsPageLoading(false);
        return;
      }
      getSingleVerificationData();
    })();
  }, []);

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        height: '100%',
        width: '100%',
      }}
    >
      {isPageLoading ? (
        <LayoutLoader />
      ) : activeStep === 5 ? (
        <VerificationSent />
      ) : (
        <>
          <Header />
          <Box
            sx={{
              height: isMobile ? 'calc(100% - 104px)' : 'calc(100% - 78px)',
              padding: isMobile ? '12px 4px 12px 12px' : '12px',
              flexDirection: isMobile ? 'column' : 'row',
              display: 'flex',
              width: '100%',
              gap: '12px',
            }}
          >
            <Box
              sx={{
                width: isMobile ? '100%' : '75%',
                ...(isMobile ? {} : BoxShadowStyles),
                p: isMobile ? '0px' : '12px 8px 12px 12px',
                height: isMobile ? '100%' : '100%',
              }}
            >
              <LeftSide />
            </Box>
            {!isMobile && (
              <Box sx={{ width: isMobile ? '100%' : '25%' }}>
                <RightSide />
              </Box>
            )}
          </Box>
        </>
      )}
    </Box>
  );
};

export default SingleVerification;
