import { ShieldCheckIcon, ArrowRightIcon, EnvelopeIcon, XCircleIcon, UserIcon } from '@phosphor-icons/react';
import { CircularProgress, Typography, Avatar, Button, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { useState } from 'react';

import { InvitationDataType } from './constants';

import { declineInvitation, acceptInvitation } from '/src/services/workspacesService';
import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { ProductLogoLightBig, ProductLogoDarkBig } from '/src/assets';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { stringCapitalize } from '/src/utils';

type Props = {
  setIsInvitationDecline: React.Dispatch<React.SetStateAction<boolean>>;
  setIsInvitationAccept: React.Dispatch<React.SetStateAction<boolean>>;
  invitationData: InvitationDataType | null;
};

export const InvitationInfoSection = ({
  setIsInvitationDecline,
  setIsInvitationAccept,
  invitationData,
}: Props) => {
  const [isLoadingAccept, setIsLoadingAccept] = useState(false);
  const [isLoadingDecline, setIsLoadingDecline] = useState(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);

  const { invitationId } = useParams();

  const { isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  const handleAcceptInvitation = async () => {
    setIsLoadingAccept(true);
    try {
      await acceptInvitation(invitationId as string);
      setIsLoadingAccept(false);
      setIsInvitationAccept(true);
    } catch (error) {
      setIsLoadingAccept(false);
      console.error(error);
      toast.error('Fail');
    }
  };

  const handleOpenDeclineInvitationDialog = () => {
    setIsOpenDeleteDialog(true);
  };

  const handleCloseDeclineInvitationDialog = () => {
    setIsOpenDeleteDialog(false);
  };

  const handleDeclineInvitation = async () => {
    setIsLoadingDecline(true);
    try {
      await declineInvitation(invitationId as string);
      setIsLoadingDecline(false);
      setIsInvitationDecline(true);
    } catch (error) {
      setIsLoadingDecline(false);

      console.error(error);
      toast.error('Fail');
    }
  };

  return (
    <>
      <Box
        sx={{
          justifyContent: 'center',
          flexDirection: 'column',
          alignItems: 'center',
          display: 'flex',
          height: '100%',
          width: '100%',
        }}
      >
        {colorMode === 'dark' ? (
          <Box sx={{ '& svg': { scale: '1.5' } }}>
            <ProductLogoDarkBig />
          </Box>
        ) : (
          <Box sx={{ '& svg': { scale: '1.5' } }}>
            <ProductLogoLightBig />
          </Box>
        )}
        <Typography
          sx={{
            width: isMobile ? 'calc(100% - 24px)' : '550px',
            fontSize: isMobile ? 22 : 32,
            textAlign: 'center',
            fontWeight: 600,
            mt: '16px',
          }}
        >
          You've been invited to join{' '}
          <Typography
            sx={{
              fontSize: isMobile ? 22 : 32,
              fontWeight: 600,
            }}
            color={NewColors().primary}
            component={'span'}
          >
            {invitationData?.workspaceName}
          </Typography>{' '}
          on ArtyTraders
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            mt: '6px',
          }}
          color={NewColors().textSecondary}
        >
          Review the details below before accepting or declining.
        </Typography>
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground,
            ...BoxShadowStyles,
            width: isMobile ? 'calc(100% - 24px)' : '650px',
            flexDirection: 'column',
            overflow: 'hidden',
            display: 'flex',
            mt: '16px',
          }}
        >
          <Box sx={{ padding: isMobile ? '12px' : '12px 24px', display: 'flex', gap: '8px' }}>
            <Avatar
              sx={{
                bgcolor: NewColors().primary,
                height: 64,
                width: 64,
              }}
              src={invitationData?.workspaceLogoS3Url}
            >
              {invitationData?.workspaceLogoS3Url ? null : <UserIcon size={48} />}
            </Avatar>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 12,
                  fontWeight: 400,
                }}
                color={NewColors().textSecondary}
              >
                Workspace
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 14 : 18,
                  fontWeight: 600,
                }}
              >
                {invitationData?.workspaceName}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              borderTop: `1px solid ${NewColors().borderColor}`,
              flexDirection: isMobile ? 'column' : 'row',
              padding: isMobile ? '12px' : '12px 24px',
              alignItems: isMobile ? '' : 'center',
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
              <UserIcon color={NewColors().primary} size={18} />
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                INVITED BY
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                textAlign: 'end',
                fontWeight: 500,
              }}
            >
              {invitationData?.inviterFullName}
            </Typography>
          </Box>

          <Box
            sx={{
              borderTop: `1px solid ${NewColors().borderColor}`,
              flexDirection: isMobile ? 'column' : 'row',
              padding: isMobile ? '12px' : '12px 24px',
              alignItems: isMobile ? '' : 'center',
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
              <EnvelopeIcon color={NewColors().primary} size={18} />
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                INVITED EMAIL
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                textAlign: 'end',
                fontWeight: 500,
              }}
            >
              {invitationData?.invitedEmail}
            </Typography>
          </Box>

          <Box
            sx={{
              borderTop: `1px solid ${NewColors().borderColor}`,
              flexDirection: isMobile ? 'column' : 'row',
              padding: isMobile ? '12px' : '12px 24px',
              alignItems: isMobile ? '' : 'center',
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ display: 'flex', gap: '8px' }}>
              <ShieldCheckIcon color={NewColors().primary} size={18} />
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                ASSIGNED ROLE
              </Typography>
            </Box>
            <Box
              sx={{
                width: isMobile ? '100%' : 'calc(100% - 140px)',
                flexDirection: 'column',
                alignItems: 'flex-end',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontSize: isMobile ? 14 : 16,
                  width: 'max-content',
                  textAlign: 'end',
                  fontWeight: 500,
                }}
              >
                {stringCapitalize(invitationData?.assignedRole as string)}
              </Typography>
              <Typography
                sx={{
                  textAlign: 'right',
                  fontWeight: 400,
                  width: '100%',
                  fontSize: 8,
                }}
                color={NewColors().textSecondary}
              >
                {invitationData?.assignedRole === 'administrator'
                  ? 'Description: Full account access, including billing, credits, and team management.'
                  : invitationData?.assignedRole === 'manager'
                    ? 'Description: Full operational access without billing or team-management permissions.'
                    : 'Description: Read-only access without editing, billing, team-management, or credit usage permissions.'}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              borderTop: `1px solid ${NewColors().borderColor}`,
              flexDirection: isMobile ? 'column' : 'row',
              padding: isMobile ? '12px' : '12px 24px',
              alignItems: isMobile ? '' : 'center',
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
              <ShieldCheckIcon color={NewColors().primary} size={18} />
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                INVITATION EXPIRES
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                textAlign: 'end',
                fontWeight: 500,
              }}
            >
              {/* @ts-ignore */}
              {format(new Date(invitationData?.expiresAt), 'MMM dd, yyyy')}
            </Typography>
          </Box>

          <Box
            sx={{
              borderTop: `1px solid ${NewColors().borderColor}`,
              backgroundColor: NewColors().blockBackground,
              flexDirection: isMobile ? 'column' : 'row',
              padding: isMobile ? '12px' : '12px 24px',
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
              gap: '16px',
            }}
          >
            <Button
              endIcon={
                isLoadingDecline ? <CircularProgress color="inherit" size={20} /> : <XCircleIcon size={18} />
              }
              disabled={isLoadingDecline || isLoadingAccept}
              onClick={handleOpenDeclineInvitationDialog}
              sx={{ width: isMobile ? '100%' : '50%' }}
              variant="contained"
              color="secondary"
              size="small"
            >
              Decline Invitation
            </Button>
            <Button
              endIcon={
                isLoadingAccept ? (
                  <CircularProgress color="inherit" size={20} />
                ) : (
                  <ArrowRightIcon size={18} />
                )
              }
              disabled={isLoadingDecline || isLoadingAccept}
              sx={{ width: isMobile ? '100%' : '50%' }}
              onClick={handleAcceptInvitation}
              variant="contained"
              size="small"
            >
              Accept Invitation
            </Button>
          </Box>
        </Box>
      </Box>
      <CommonDialog
        dialogContent={`You will not be added to ${invitationData?.workspaceName}.`}
        handleCloseDialog={handleCloseDeclineInvitationDialog}
        dialogTitle={'Decline this invitation?'}
        confirmIcon={<XCircleIcon size={18} />}
        confirmAction={handleDeclineInvitation}
        isOpenDialog={isOpenDeleteDialog}
        confirmText="Decline Invitation"
        isLoading={isLoadingDecline}
        cancelText="Keep Invitation"
        buttonColor="error"
      />
    </>
  );
};
