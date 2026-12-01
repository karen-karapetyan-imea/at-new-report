import { IconButton, Typography, Box } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { CaretLeftIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import type { SingleVerificationType } from '../VerificationsPage/constants';

import { VerifiedPage } from './VerifiedPage/index.tsx';
import { UnderReviewPage } from './UnderReviewPage';
import { RejectedPage } from './RejectedPage';
import { PaymentPage } from './PaymentPage';
import { ReplayPage } from './ReplayPage';

import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { getTransaction } from '/src/services/verificationService';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

const SingleTransaction = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [singleTransactionData, setSingleTransactionData] = useState<null | SingleVerificationType>(null);

  const { id } = useParams();

  const navigate = useNavigate();

  const handleGoToVerifications = () => {
    navigate('/verifications');
  };

  const getTransactionData = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getTransaction(id as string);
      setSingleTransactionData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  const generateContent = (status: string | undefined) => {
    switch (status) {
      case 'VERIFIED':
        return <VerifiedPage verification={singleTransactionData} />;
      case 'PAYMENT_REQUIRED':
        return <PaymentPage verification={singleTransactionData} />;
      case 'NEEDS_ATTENTION':
        return <ReplayPage verification={singleTransactionData} />;
      case 'REJECTED':
        return <RejectedPage verification={singleTransactionData} />;
      case 'UNDER_REVIEW':
        return <UnderReviewPage verification={singleTransactionData} />;
      default:
        return null;
    }
  };

  useEffect(() => {
    getTransactionData();
  }, []);

  return (
    <>
      {isPageLoading ? (
        <LayoutLoader />
      ) : (
        <Box
          sx={{
            ...enterSx('fadeUp'),
            padding: '12px',
            height: '100%',
            width: '100%',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
            <IconButton
              sx={{
                color: NewColors().textSecondary,
              }}
              onClick={handleGoToVerifications}
              size="small"
            >
              <CaretLeftIcon size={22} />
            </IconButton>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Back to Verifications
            </Typography>
          </Box>
          {generateContent(singleTransactionData?.status)}
        </Box>
      )}
    </>
  );
};

export default SingleTransaction;
