import { IconButton, Typography, Box } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { CaretLeftIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { AuthenticationPendingPayment } from './AuthenticationPendingPayment';
import { AuthenticationUnderReview } from './AuthenticationUnderReview';
import { AuthenticationApproved } from './AuthenticationApproved';
import { AuthenticationRejected } from './AuthenticationRejected';
import { SingleAuthenticationDataType } from './constants';

import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { getAuthentication } from '/src/services/authenticationsService';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

const SingleAuthentication = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [singleAuthenticationData, setSingleAuthenticationData] =
    useState<null | SingleAuthenticationDataType>(null);

  const { id } = useParams();

  const navigate = useNavigate();

  const handleGoToVerifications = () => {
    navigate('/authentications');
  };

  const getAuthenticationData = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getAuthentication(id as string);

      setSingleAuthenticationData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  const generateContent = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <AuthenticationApproved singleAuthenticationData={singleAuthenticationData} />;
      case 'PENDING_PAYMENT':
        return <AuthenticationPendingPayment singleAuthenticationData={singleAuthenticationData} />;
      case 'UNDER_REVIEW':
        return <AuthenticationUnderReview singleAuthenticationData={singleAuthenticationData} />;
      case 'REJECTED':
        return <AuthenticationRejected singleAuthenticationData={singleAuthenticationData} />;
      default:
        return null;
    }
  };

  useEffect(() => {
    getAuthenticationData();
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
              Back to Authentications
            </Typography>
          </Box>
          {singleAuthenticationData ? generateContent(singleAuthenticationData.status) : null}
        </Box>
      )}
    </>
  );
};

export default SingleAuthentication;
