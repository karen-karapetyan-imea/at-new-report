import { ArrowRightIcon, LockSimpleIcon } from '@phosphor-icons/react';
import { SetStateAction, Dispatch, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';

import { basicValuationOptions, proValuationOptions } from '../constants';
import { ProValuationUnlockModal } from './ProValuationUnlockModal';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { VIEWER } from '/src/constants';

type Props = {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  isBasicValuation?: boolean;
};

export const ProValuationSection = ({ isBasicValuation, setIsProcessing }: Props) => {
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
            p: isMobile ? '44px 12px 12px 12px' : '24px',
            backgroundColor: NewColors().primary + 20,
            justifyContent: 'center',
            flexDirection: 'column',
            position: 'relative',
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
            Advanced Market & Predictive Valuation
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Includes all Foundational sections plus advanced intelligence layer with deep market, comparative,
            and predictive analysis.
          </Typography>

          <Button
            startIcon={<ArrowRightIcon weight="bold" size={20} />}
            sx={{ fontSize: '20px', height: '48px', mt: '24px' }}
            disabled={currentWorkspaceUserRole === VIEWER}
            onClick={handleOpenModal}
            variant="contained"
          >
            Unlock For {isBasicValuation ? '285' : '250'} Credits
          </Button>

          {isBasicValuation ? (
            <Box sx={{ height: '27px', mt: '8px' }}></Box>
          ) : (
            <Typography
              sx={{
                textDecoration: 'line-through',
                textAlign: 'center',
                fontWeight: 400,
                fontSize: 18,
                mt: '8px',
              }}
              color={NewColors().primary}
              component={'span'}
            >
              285 Credits
            </Typography>
          )}

          <Box
            sx={{
              padding: isMobile ? '6px 12px' : '8px 16px',
              background: NewColors().primary,
              borderRadius: '0 16px',
              alignItems: 'center',
              position: 'absolute',
              display: 'flex',
              gap: '8px',
              right: '0',
              top: '0',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
                fontWeight: 500,
              }}
              color="white"
            >
              Best Value {!isBasicValuation && '– Save 35'}
            </Typography>
          </Box>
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
          {basicValuationOptions(NewColors().primary).map((option) => {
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
              </Box>
            );
          })}
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().alternativeColor}
          >
            Plus Advanced Sections:
          </Typography>
          {proValuationOptions(NewColors().primary).map((option) => {
            return (
              <Box sx={{ flexDirection: 'column', display: 'flex', mt: '8px' }} key={option.title}>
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
                  <Box
                    sx={{
                      background: NewColors().primary,
                      borderRadius: '12px',
                      padding: '2px 8px',
                      fontWeight: '600',
                      fontSize: '10px',
                      color: '#fff',
                    }}
                  >
                    PRO
                  </Box>
                  <LockSimpleIcon color={NewColors().textSecondary} size={16} />
                </Box>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 12,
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
          <ProValuationUnlockModal
            isBasicValuation={isBasicValuation}
            setIsProcessing={setIsProcessing}
            setOpenModal={setOpenModal}
          />
        }
        setOpenModal={setOpenModal}
        withOutCloseIcon
        open={openModal}
        width="624px"
      />
    </>
  );
};
