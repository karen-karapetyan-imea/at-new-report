import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { PreviouslyDeclinedInvitation } from './PreviouslyDeclinedInvitation';
import { AlreadyAcceptedInvitation } from './AlreadyAcceptedInvitation';
import { InvitationInfoSection } from './InvitationInfoSection';
import { InvitationDecline } from './InvitationDecline';
import { ExpiredInvitation } from './ExpiredInvitation';
import { InvitationInvalid } from './InvitationInvalid';
import { InvitationRevoked } from './InvitationRevoked';
import { NewUserInvitation } from './NewUserInvitation';
import { InvitationAccept } from './InvitationAccept';
import { InvitationDataType } from './constants';

import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { invitationDataGet } from '/src/services/workspacesService';

const InvitationPage = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isInvitationAccept, setIsInvitationAccept] = useState(false);
  const [isInvitationDecline, setIsInvitationDecline] = useState(false);
  const [invitationData, setInvitationData] = useState<InvitationDataType | null>(null);

  const { invitationId } = useParams();

  const getInvitationData = async () => {
    try {
      const { data } = await invitationDataGet(invitationId as string);
      setInvitationData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    getInvitationData();
  }, []);

  return (
    <Box
      sx={{
        height: '100vh',
        width: '100%',
      }}
    >
      {isPageLoading ? (
        <LayoutLoader height="0px" />
      ) : !invitationData?.isRegistered ? (
        <NewUserInvitation invitationData={invitationData} />
      ) : isInvitationAccept ? (
        <InvitationAccept invitationData={invitationData} />
      ) : isInvitationDecline ? (
        <InvitationDecline invitationData={invitationData} />
      ) : invitationData?.status === 'Accepted' ? (
        <AlreadyAcceptedInvitation invitationData={invitationData} />
      ) : invitationData?.status === 'Expired' ? (
        <ExpiredInvitation invitationData={invitationData} />
      ) : invitationData?.status === 'Declined' ? (
        <PreviouslyDeclinedInvitation invitationData={invitationData} />
      ) : invitationData?.status === 'Invalid' ? (
        <InvitationInvalid />
      ) : invitationData?.status === 'Revoked' ? (
        <InvitationRevoked invitationData={invitationData} />
      ) : (
        <InvitationInfoSection
          setIsInvitationDecline={setIsInvitationDecline}
          setIsInvitationAccept={setIsInvitationAccept}
          invitationData={invitationData}
        />
      )}
    </Box>
  );
};

export default InvitationPage;
