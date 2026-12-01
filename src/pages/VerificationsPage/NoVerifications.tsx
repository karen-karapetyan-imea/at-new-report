import { Typography, Button, Box } from '@mui/material';
import { PlusIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { NoVarificationImage } from '/src/assets';
import { enterSx } from '/src/common/motion';
import { VIEWER } from '/src/constants';

export const NoVerifications = () => {
  const { currentWorkspaceUserRole } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleOpenCreateNewVerificationPage = () => {
    navigate(`/verifications/verification/new`);
  };

  return (
    <Box sx={{ ...enterSx('fadeUp'), padding: '12px' }}>
      <Box
        sx={{
          border: `1px dashed ${NewColors().borderColor}`,
          padding: isMobile ? '12px' : '12px 12px 12px 0',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? '' : 'center',
          justifyContent: 'space-between',
          gap: isMobile ? '24px' : '',
          borderRadius: '16px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box
          sx={{
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? '' : 'center',
            gap: isMobile ? '12px' : '24px',
            display: 'flex',
          }}
        >
          <NoVarificationImage />
          <Box sx={{ maxWidth: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontFamily: 'Libre Caslon Display',
                fontWeight: 400,
                fontSize: 26,
              }}
            >
              Your first record starts with a sale.
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Once you send a sale for review, you can follow its progress here and find the certificate when
              it’s approved.
            </Typography>
          </Box>
        </Box>
        <Button
          startIcon={<PlusIcon weight="bold" size={16} />}
          disabled={currentWorkspaceUserRole === VIEWER}
          onClick={handleOpenCreateNewVerificationPage}
          variant="contained"
          size="large"
        >
          Verify a sale
        </Button>
      </Box>
    </Box>
  );
};
