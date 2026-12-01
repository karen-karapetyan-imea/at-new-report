import { ArrowRightIcon, PulseIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { DoneTextItem } from './DoneTextItem';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { isValidNameCheck, createTracking } from '/src/services/trackingService';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

const Texts = [
  'Valuation change tracking',
  'Price change tracking',
  'Private-market liquidity indicators',
  'Market sentiment & engagement signals',
];

export const LiveTracking = () => {
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { isMobile } = useArtyContext();

  const { singleArtworkData } = useSingleArtworkContext();

  const navigate = useNavigate();

  const handleOpenDialog = () => {
    setIsOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setIsOpenDialog(false);
  };

  const handleCreateLiveTracking = async () => {
    setIsLoading(true);
    try {
      const title = 'Tracking-' + singleArtworkData.title;
      let index = 0;

      while (true) {
        const currentTitle = index === 0 ? title : `${title}${index}`;

        const { data } = await isValidNameCheck(currentTitle);

        if (data) {
          await createTracking({
            artworkId: singleArtworkData.id,
            sessionName: currentTitle,
            trackingType: 'ARTWORK',
            collectionId: '',
          });
          setIsLoading(false);
          navigate('/trading');
          break;
        }

        index++;
      }
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      toast.error('Please Try Again');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          ...BoxShadowStyles,
        }}
      >
        <SuggestionsSectionsHeader
          icon={<PulseIcon color={NewColors().alternativeColor} size={22} />}
          color={NewColors().alternativeColor}
          description="STRONGLY RECOMMENDED"
          title="Live Tracking Dashboard"
        />
        <Typography
          sx={{
            textAlign: isMobile ? 'center' : 'left',
            fontSize: isMobile ? 12 : 16,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Activate real-time monitoring for this artwork inside the ArtyTraders Tracking dashboard to support
          informed holding, pricing, and resale timing.
        </Typography>
        <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px', mt: '16px' }}>
          {Texts.map((text) => {
            return <DoneTextItem text={text} key={text} />;
          })}
        </Box>
        <Typography
          sx={{
            borderLeft: `2px solid ${NewColors().alternativeColor}`,
            backgroundColor: NewColors().alternativeColor + 10,
            fontSize: isMobile ? 12 : 14,
            width: 'max-content',
            fontWeight: 400,
            mt: '16px',
            pl: '24px',
            pr: '12px',
          }}
          color={NewColors().textSecondary}
        >
          Supports medium- to long-term holding strategies and data-driven exit decisions.
        </Typography>

        <Button
          sx={{ width: isMobile ? '100%' : 'max-content', mt: '16px' }}
          endIcon={<ArrowRightIcon weight="bold" size={16} />}
          onClick={handleOpenDialog}
          variant="contained"
          color="success"
          size="small"
        >
          Try Now
        </Button>
      </Box>
      <CommonDialog
        confirmIcon={<ArrowRightIcon weight="bold" size={16} />}
        dialogContent={<Box>Start Live Tracking?</Box>}
        confirmAction={handleCreateLiveTracking}
        handleCloseDialog={handleCloseDialog}
        isOpenDialog={isOpenDialog}
        isLoading={isLoading}
        buttonColor="primary"
        confirmText="Yes"
        cancelText="No"
      />
    </>
  );
};
