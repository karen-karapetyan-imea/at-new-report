import { Typography, Box } from '@mui/material';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { VerificationsContent } from './VerificationsContent';
import { NoVerifications } from './NoVerifications';
import { VerificationsDataType } from './constants';
import { TopPart } from './TopPart';

import { TableSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { getVerificationsData } from '/src/services/verificationService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const VerificationsPage = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [reloadPage, setReloadPage] = useState(false);
  const [verificationsData, setVerificationsData] = useState<null | VerificationsDataType>(null);

  const getVerifications = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getVerificationsData();
      setVerificationsData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getVerifications();
      setIsPageLoading(false);
    })();
  }, []);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      await getVerifications();
      setIsPageLoading(false);
      setReloadPage(false);
    })();
  }, [reloadPage]);

  return (
    <>
      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          height: '100%',
          width: '100%',
        }}
      >
        {isPageLoading ? (
          <TableSkeleton />
        ) : (
          <>
            <TopPart />
            <Typography
              sx={{
                fontFamily: 'Libre Caslon Display',
                fontWeight: 400,
                fontSize: 32,
                pl: '12px',
                mt: '12px',
              }}
            >
              Your verifications
            </Typography>
            {verificationsData?.items.length ? (
              <VerificationsContent verificationsData={verificationsData} />
            ) : (
              <NoVerifications />
            )}
          </>
        )}
      </Box>
    </>
  );
};

export default VerificationsPage;
