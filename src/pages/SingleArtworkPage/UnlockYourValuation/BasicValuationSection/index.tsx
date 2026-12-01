import { ArrowRightIcon, LockSimpleIcon } from '@phosphor-icons/react';
import { SetStateAction, Dispatch, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';

import { BasicValuationUnlockModal } from './BasicValuationUnlockModal';
import { basicValuationOptions } from '../constants';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { VIEWER } from '/src/constants';

type Props = {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  isBasicValuation?: boolean;
};

export const BasicValuationSection = ({ isBasicValuation, setIsProcessing }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  return (
    <>
      <Box
        sx={{
          boxShadow: '0px 0px 10px 0px #6b728038',
          width: isMobile ? '100%' : '50%',
          border: `1px solid #6b728038`,
          flexDirection: 'column',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'flex',
        }}
      >
        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 20,
            p: isMobile ? '12px' : '24px',
            justifyContent: 'center',
            flexDirection: 'column',
            display: 'flex',
            width: '100%',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 18 : 22,
              fontWeight: 600,
            }}
          >
            Foundational Valuation Report
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
              height: '42px',
            }}
            color={NewColors().textSecondary}
          >
            Foundational identification, narrative, and primary valuation baseline.
          </Typography>
          {isBasicValuation ? (
            <Button
              startIcon={<ArrowRightIcon weight="bold" size={20} />}
              sx={{ fontSize: '20px', height: '48px', mt: '24px' }}
              variant="contained"
              color="success"
              disabled
            >
              Unlocked
            </Button>
          ) : (
            <Button
              startIcon={<ArrowRightIcon weight="bold" size={20} />}
              sx={{ fontSize: '20px', height: '48px', mt: '24px' }}
              disabled={currentWorkspaceUserRole === VIEWER}
              onClick={handleOpenModal}
              variant="contained"
              color="success"
            >
              Unlock For 85 Credits
            </Button>
          )}
          <Box sx={{ height: '27px', mt: '8px' }}></Box>
        </Box>
        <Box
          sx={{
            p: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            display: 'flex',
            width: '100%',
            gap: '16px',
          }}
        >
          {basicValuationOptions(NewColors().alternativeColor).map((option) => {
            return (
              <Box sx={{ flexDirection: 'column', display: 'flex' }} key={option.title}>
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px', mb: '6px' }}>
                  {option.icon}
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    {option.title}
                  </Typography>
                  <LockSimpleIcon color={NewColors().textSecondary} size={16} />
                </Box>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  {option.description}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
      <CommonModal
        modalContent={
          <BasicValuationUnlockModal setIsProcessing={setIsProcessing} setOpenModal={setOpenModal} />
        }
        setOpenModal={setOpenModal}
        withOutCloseIcon
        open={openModal}
        width="624px"
      />
    </>
  );
};
