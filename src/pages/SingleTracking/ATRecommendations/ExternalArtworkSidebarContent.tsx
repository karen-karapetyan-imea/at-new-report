import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { ShoppingBagIcon, LockSimpleIcon } from '@phosphor-icons/react';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { ExternalArtworkDataType } from '../constants';

import { startValuation, addArtistPost, getAllArtists, saveImgFile } from '/src/services/artworksService';
import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { ScrollBarStylesGenerator, formatNumber } from '/src/utils';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { externalArtworkData: ExternalArtworkDataType; toggleDrawer: () => void };

export const ExternalArtworkSidebarContent = ({ externalArtworkData, toggleDrawer }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenDialog, setIsOpenDialog] = useState(false);

  const navigate = useNavigate();

  const { userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  const handleOpenRequestToBuy = () => {
    window.open(externalArtworkData.requestToBuy, '_blank', 'noreferrer');
    toggleDrawer();
  };

  const handleUnlockFullValuation = async () => {
    setIsLoading(true);
    try {
      const {
        data: { items },
      } = await getAllArtists({
        searchValue: externalArtworkData.artistName,
        pageSize: 1000,
        page: 1,
      });
      let imageId;

      if (items[0]) {
        if (items[0].id) {
          const formData = new FormData();
          formData.append('title', externalArtworkData.artworkTitle);
          formData.append('artist_id', items[0].id);
          formData.append('size', `${externalArtworkData.height || 0} X ${externalArtworkData.width || 0}`);
          formData.append('size_unit', externalArtworkData.sizeUnit.toUpperCase());
          formData.append('year', `${externalArtworkData.artworkCreatedYear}`);
          formData.append('image_url', `${externalArtworkData.artworkImageUrl}`);
          formData.append('artwork_location', 'Armenia');
          formData.append('is_owned_by_user', `${false}`);
          formData.append('has_ownership_documents', `${false}`);
          const { data } = await saveImgFile(formData);
          imageId = data.id;
        } else {
          const {
            data: { id },
          } = await addArtistPost({
            birthYear: items[0].birthYear,
            country: items[0].country,
            name: items[0].name,
            bio: items[0].bio,
          });
          const formData = new FormData();
          formData.append('title', externalArtworkData.artworkTitle);
          formData.append('artist_id', id);
          formData.append('size', `${externalArtworkData.height || 0} X ${externalArtworkData.width || 0}`);
          formData.append('size_unit', externalArtworkData.sizeUnit.toUpperCase());
          formData.append('year', `${externalArtworkData.artworkCreatedYear}`);
          formData.append('image_url', `${externalArtworkData.artworkImageUrl}`);
          formData.append('artwork_location', 'Armenia');
          formData.append('is_owned_by_user', `${false}`);
          formData.append('has_ownership_documents', `${false}`);
          const { data } = await saveImgFile(formData);
          imageId = data.id;
        }
      } else {
        const {
          data: { id },
        } = await addArtistPost({
          name: externalArtworkData.artistName,
        });
        const formData = new FormData();
        formData.append('title', externalArtworkData.artworkTitle);
        formData.append('artist_id', id);
        formData.append('size', `${externalArtworkData.height || 0} X ${externalArtworkData.width || 0}`);
        formData.append('size_unit', externalArtworkData.sizeUnit.toUpperCase());
        formData.append('year', `${externalArtworkData.artworkCreatedYear}`);
        formData.append('image_url', `${externalArtworkData.artworkImageUrl}`);
        formData.append('artwork_location', 'Armenia');
        formData.append('is_owned_by_user', `${false}`);
        formData.append('has_ownership_documents', `${false}`);
        const { data } = await saveImgFile(formData);
        imageId = data.id;
      }

      await startValuation({ id: imageId as string, isBasic: false });
      handleCloseDialog();
      toggleDrawer();
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setIsOpenDialog(false);
  };

  const handleOpenDialog = () => {
    setIsOpenDialog(true);
  };

  const handleGoToPayment = () => {
    navigate('/payment');
  };

  return (
    <>
      <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px', width: '100%' }}>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          {externalArtworkData.artworkTitle}
        </Typography>
        <Typography
          sx={{
            borderBottom: `1px solid ${NewColors().borderColor}`,
            fontWeight: 400,
            fontSize: 14,
            pb: '12px',
          }}
          color={NewColors().textSecondary}
        >
          {externalArtworkData.artistName}
          {externalArtworkData.artworkCreatedYear ? `. ${externalArtworkData.artworkCreatedYear}` : ''}
        </Typography>

        <Box
          sx={{
            ...ScrollBarStylesGenerator(`calc(100vh - ${isMobile ? '204px' : '140px'})`, '', '4px'),
            mt: '12px',
            pb: '12px',
          }}
        >
          <Box
            sx={{
              flexDirection: 'column',
              height: 'max-content',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box
              sx={{
                backgroundImage: `url("${externalArtworkData.artworkImageUrl}")`,
                backgroundColor: NewColors().blockBackground,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: 'contain',
                position: 'relative',
                borderRadius: '16px',
                height: '240px',
                width: '100%',
              }}
            >
              {externalArtworkData.score > 75 && (
                <Box
                  sx={{
                    backgroundColor: NewColors().alternativeColor,
                    position: 'absolute',
                    borderRadius: '8px',
                    padding: '2px 8px',
                    right: '4px',
                    top: '4px',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: 10,
                    }}
                  >
                    {externalArtworkData.score}% Match Score
                  </Typography>
                </Box>
              )}
            </Box>
            <Box
              sx={{
                flexDirection: 'column',
                padding: '12px',
                display: 'flex',
                width: '100%',
                mt: '12px',
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                Current Value
              </Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 24,
                }}
                color={NewColors().alternativeColor}
              >
                {formatNumber(externalArtworkData.regularPrice)} {externalArtworkData.currency}
              </Typography>
            </Box>

            <Box
              sx={{
                flexDirection: 'column',
                padding: '12px',
                display: 'flex',
                width: '100%',
                gap: '12px',
                mt: '12px',
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
              }}
            >
              <Box sx={{ justifyContent: 'space-between', display: 'flex', width: '100%' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Medium
                </Typography>

                <Box
                  sx={{
                    justifyContent: 'flex-end',
                    flexWrap: 'wrap',
                    display: 'flex',
                    width: '200px',
                    gap: '6px',
                  }}
                >
                  {externalArtworkData.medium.map((style) => {
                    return (
                      <Box
                        sx={{
                          background: NewColors().primary + 20,
                          width: 'max-content',
                          borderRadius: '8px',
                          padding: '4px 8px',
                        }}
                        key={style}
                      >
                        <Typography
                          sx={{
                            fontWeight: 400,
                            fontSize: 12,
                          }}
                          color={NewColors().primary}
                        >
                          {style}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
              <Box sx={{ justifyContent: 'space-between', display: 'flex', width: '100%' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Size
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 18,
                  }}
                >
                  {externalArtworkData.sizeDisplay || '-'}
                </Typography>
              </Box>
              <Box sx={{ justifyContent: 'space-between', display: 'flex', width: '100%' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Year Created
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 18,
                  }}
                >
                  {externalArtworkData.artworkCreatedYear || '-'}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                boxShadow: `0px 0px 10px 0px ${NewColors().primary + 20}`,
                border: `1px solid ${NewColors().primary + 20}`,
                backgroundColor: NewColors().primary + 20,
                flexDirection: 'column',
                borderRadius: '16px',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                width: '100%',
                gap: '12px',
                mt: '12px',
              }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().primary + 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '50%',
                  display: 'flex',
                  height: '40px',
                  width: '40px',
                }}
              >
                <LockSimpleIcon color={NewColors().primary} weight="bold" size={22} />
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 18,
                }}
              >
                Unlock the Full Story
              </Typography>
              <Typography
                sx={{
                  textAlign: 'center',
                  fontWeight: 400,
                  width: '100%',
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                Get comprehensive valuation insights including provenance analysis, market comparable,
                condition reports, and a 10-year price forecast.
              </Typography>

              <Button
                endIcon={
                  isLoading ? (
                    <CircularProgress color="inherit" size={18} />
                  ) : (
                    <LockSimpleIcon weight="bold" size={16} />
                  )
                }
                onClick={handleOpenDialog}
                disabled={isLoading}
                variant="contained"
                sx={{ mt: '12px' }}
                fullWidth
              >
                Unlock Full Valuation
              </Button>
            </Box>
          </Box>
        </Box>
        <Button
          endIcon={<ShoppingBagIcon weight="bold" size={16} />}
          onClick={handleOpenRequestToBuy}
          disabled={isLoading}
          variant="contained"
          sx={{ mt: '12px' }}
          color="success"
          fullWidth
        >
          Request To Buy
        </Button>
      </Box>
      <CommonDialog
        dialogContent={
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
              <Box
                sx={{
                  backgroundColor: NewColors().primary + 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '50%',
                  display: 'flex',
                  height: '40px',
                  width: '40px',
                }}
              >
                <LockSimpleIcon color={NewColors().primary} weight="bold" size={22} />
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 18,
                }}
              >
                Unlock Full Valuation
              </Typography>
            </Box>

            <Box
              sx={{
                flexDirection: 'column',
                padding: '12px',
                display: 'flex',
                width: '350px',
                gap: '12px',
                mt: '12px',
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
              }}
            >
              <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 16,
                  }}
                  color={NewColors().textSecondary}
                >
                  Cost
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 20,
                  }}
                >
                  250 Credits
                </Typography>
              </Box>
              <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 16,
                  }}
                  color={NewColors().textSecondary}
                >
                  Balance
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 20,
                  }}
                  color={NewColors().alternativeColor}
                >
                  {userInfo.credits} Credits
                </Typography>
              </Box>
            </Box>
            {userInfo.credits < 250 && (
              <Typography
                sx={{
                  fontSize: 12,
                  mt: '4px',
                }}
                color={NewColors().primary}
              >
                You don't have sufficient credits{' '}
                <Typography
                  sx={{
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: 12,
                  }}
                  color={NewColors().primary}
                  onClick={handleGoToPayment}
                  component={'span'}
                >
                  Buy Credits
                </Typography>
              </Typography>
            )}
          </Box>
        }
        confirmAction={handleUnlockFullValuation}
        confirmIcon={<TimelineOutlinedIcon />}
        handleCloseDialog={handleCloseDialog}
        disabled={userInfo.credits < 250}
        isOpenDialog={isOpenDialog}
        confirmText="Continue"
        isLoading={isLoading}
        buttonColor="primary"
        cancelText="Cancel"
      />
    </>
  );
};
