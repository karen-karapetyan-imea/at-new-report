import { LockSimpleIcon, EyeSlashIcon, LinkIcon } from '@phosphor-icons/react';
import { Typography, Checkbox, Switch, Box } from '@mui/material';
import { ReactNode, useEffect, useState, useRef } from 'react';
import DoneIcon from '@mui/icons-material/Done';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { patchReviewData } from '/src/services/verificationService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const ShowingTypeOptions = [
  {
    description: 'Keep it private. You can share it later.',
    icon: <LockSimpleIcon size={16} />,
    label: 'Only me',
    value: 'ONLY_ME',
  },
  {
    description: 'Share it by link or QR code with collectors and galleries.',
    label: 'Anyone with the link',
    icon: <LinkIcon size={16} />,
    value: 'ANYONE_WITH_LINK',
  },
];

type OptionsType = {
  description: string;
  icon: ReactNode;
  label: string;
  value: string;
};

type Props = {
  reviewData: {
    imageDisplayPermissionAcceptedAt: boolean | null;
    showArtworkImage: boolean;
    certVisibility: string;
    showSalePrice: boolean;
  };
  setShowArtworkImage: React.Dispatch<React.SetStateAction<boolean>>;
  setCertVisibility: React.Dispatch<React.SetStateAction<string>>;
  setShowSalePrice: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  showArtworkImage: boolean;
  certVisibility: string;
  showSalePrice: boolean;
};

export const WhatCertificateShows = ({
  setShowArtworkImage,
  setCertVisibility,
  showArtworkImage,
  setShowSalePrice,
  certVisibility,
  showSalePrice,
  setIsLoading,
  reviewData,
}: Props) => {
  const [imageDisplayPermissionAccepted, setImageDisplayPermissionAccepted] = useState(
    reviewData.imageDisplayPermissionAcceptedAt || false,
  );

  const { id } = useParams();
  const { isMobile } = useArtyContext();

  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout> | undefined>>({});

  const valuesRef = useRef({
    imageDisplayPermissionAccepted,
    showArtworkImage,
    certVisibility,
    showSalePrice,
  });

  useEffect(() => {
    valuesRef.current = {
      imageDisplayPermissionAccepted,
      showArtworkImage,
      certVisibility,
      showSalePrice,
    };
  }, [certVisibility, showArtworkImage, showSalePrice, imageDisplayPermissionAccepted]);

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((timer) => {
        if (timer) {
          clearTimeout(timer);
        }
      });
    };
  }, []);

  const updateCertificateShows = (
    changedState: 'certVisibility' | 'imageDisplayPermissionAccepted' | 'showArtworkImage' | 'showSalePrice',
  ) => {
    if (timersRef.current[changedState]) {
      clearTimeout(timersRef.current[changedState]);
    }

    timersRef.current[changedState] = setTimeout(async () => {
      try {
        setIsLoading(true);
        await patchReviewData({
          payload: {
            imageDisplayPermissionAccepted: valuesRef.current.imageDisplayPermissionAccepted,
            showArtworkImage: valuesRef.current.showArtworkImage,
            certVisibility: valuesRef.current.certVisibility,
            showSalePrice: valuesRef.current.showSalePrice,
          },
          verificationId: id as string,
        });
        setIsLoading(false);
        toast.success('Success');
      } catch (error) {
        console.error(error);
        toast.error('Fail');
      }
    }, 1500);
  };

  const handleChangeTrackingType = (value: string) => {
    setCertVisibility(value);
    valuesRef.current.certVisibility = value;
    updateCertificateShows('certVisibility');
  };

  const handleChangeShowArtworkImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.checked;

    setShowArtworkImage(value);
    setImageDisplayPermissionAccepted(false);

    valuesRef.current.showArtworkImage = value;
    valuesRef.current.imageDisplayPermissionAccepted = false;

    updateCertificateShows('showArtworkImage');
    updateCertificateShows('imageDisplayPermissionAccepted');
  };

  const handleChange = () => {
    const value = !imageDisplayPermissionAccepted;

    setImageDisplayPermissionAccepted(value);
    valuesRef.current.imageDisplayPermissionAccepted = value;

    updateCertificateShows('imageDisplayPermissionAccepted');
  };

  const handleKeepImagePrivate = () => {
    setShowArtworkImage(false);
    valuesRef.current.showArtworkImage = false;

    updateCertificateShows('showArtworkImage');
  };

  const handleChangeShowSalePrice = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.checked;

    setShowSalePrice(value);
    valuesRef.current.showSalePrice = value;

    updateCertificateShows('showSalePrice');
  };

  return (
    <Box>
      <Typography
        sx={{
          fontWeight: 500,
        }}
      >
        What your certificate shows
      </Typography>
      <Box
        sx={{
          backgroundColor: NewColors().cardBackground + 50,
          border: `1px solid #6b728038`,
          borderRadius: '16px',
          padding: '12px',
          mt: '16px',
        }}
      >
        <Typography>Who can open it</Typography>
        <Box
          sx={{
            borderBottom: `1px solid ${NewColors().borderColor}`,
            flexDirection: isMobile ? 'column' : 'row',
            display: 'flex',
            gap: '12px',
            mt: '12px',
            mb: '16px',
            pb: '16px',
          }}
        >
          {ShowingTypeOptions.map((option: OptionsType) => {
            const isChosen = certVisibility === option.value;
            return (
              <Box
                sx={{
                  '&:hover': {
                    boxShadow: `0px 0px 10px 0px ${NewColors().primary + 50}`,
                    border: `1px solid ${NewColors().primary}`,
                  },
                  backgroundColor: isChosen ? NewColors().primary + 20 : NewColors().mineBackground,
                  border: isChosen ? `1px solid ${NewColors().primary}` : `1px solid #6b728038`,
                  transition: 'box-shadow 0.3s,border 0.3s',
                  cursor: isChosen ? 'default' : 'pointer',
                  boxShadow: '0px 0px 10px 0px #6b728038',
                  height: isMobile ? '64px' : '78px',
                  width: isMobile ? '100%' : '50%',
                  borderRadius: '16px',
                  position: 'relative',
                  alignItems: 'center',
                  padding: '12px',
                  display: 'flex',
                  gap: '16px',
                }}
                onClick={() => {
                  handleChangeTrackingType(option.value);
                }}
                key={option.value}
              >
                <Box
                  sx={{
                    width: isMobile ? '100%' : 'calc(100% - 50px)',
                    flexDirection: 'column',
                    display: 'flex',
                  }}
                >
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                    <Box
                      sx={{
                        border: `1px solid ${isChosen ? NewColors().primary : NewColors().borderColor}`,
                        backgroundColor: isChosen ? NewColors().primary : 'transparent',
                        height: isMobile ? '18px' : '18px',
                        width: isMobile ? '18px' : '18px',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: '50%',
                        display: 'flex',
                      }}
                    >
                      {isChosen && <DoneIcon sx={{ fontSize: isMobile ? '14px' : '16px', color: 'white' }} />}
                    </Box>
                    {option.icon}
                    <Typography
                      sx={{
                        fontSize: isMobile ? 12 : 16,
                        userSelect: 'none',
                        fontWeight: 500,
                      }}
                    >
                      {option.label}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: isMobile ? 10 : 12,
                      userSelect: 'none',
                      fontWeight: 400,
                      pl: '26px',
                    }}
                    color={NewColors().textSecondary}
                  >
                    {option.description}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        <Box sx={{ display: 'flex', gap: '12px' }}>
          <Switch
            slotProps={{ input: { 'aria-label': 'controlled' } }}
            onChange={handleChangeShowArtworkImage}
            checked={showArtworkImage}
          />
          <Box>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 16,
                fontWeight: 500,
              }}
            >
              Show artwork image on my certificate and QR page
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
              }}
              color={NewColors().textSecondary}
            >
              If turned off, the image stays private to the review process. Showing it helps people recognise
              the artwork linked to this sale.
            </Typography>
            {showArtworkImage && (
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground + 50,
                  border: `1px solid #6b728038`,
                  borderRadius: '10px',
                  padding: '12px',
                  mt: '12px',
                }}
              >
                <Box
                  sx={{ alignItems: 'flex-start', cursor: 'pointer', display: 'flex', gap: '6px' }}
                  onClick={handleChange}
                >
                  <Checkbox checked={imageDisplayPermissionAccepted || false} />
                  <Typography
                    sx={{
                      fontSize: isMobile ? 12 : 14,
                      userSelect: 'none',
                      fontWeight: 400,
                    }}
                  >
                    I have the necessary rights or permission to allow ArtyTraders to display this image on
                    the sale certificate and its online page.
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                    fontWeight: 400,
                    mt: '12px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Using a photo someone else took, such as a gallery photographer? Check that you have their
                  permission first.
                </Typography>

                <Box
                  sx={{
                    color: NewColors().textSecondary,
                    alignItems: 'center',
                    display: 'flex',
                    gap: '6px',
                    mt: '12px',
                  }}
                >
                  <EyeSlashIcon color={NewColors().textSecondary} size={16} />

                  <Typography
                    sx={{
                      '&:hover': { color: 'white' },
                      transition: 'color 0.3s ease',
                      fontSize: isMobile ? 12 : 14,
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      color: 'inherit',
                      fontWeight: 500,
                    }}
                    onClick={handleKeepImagePrivate}
                    component={'span'}
                  >
                    Keep image private
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: `1px solid ${NewColors().borderColor}`,
            display: 'flex',
            gap: '12px',
            mt: '12px',
            pt: '12px',
          }}
        >
          <Switch
            slotProps={{ input: { 'aria-label': 'controlled' } }}
            onChange={handleChangeShowSalePrice}
            checked={showSalePrice}
          />
          <Box>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 16,
                fontWeight: 500,
              }}
            >
              Show the sale price
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
              }}
              color={NewColors().textSecondary}
            >
              If turned off, the certificate confirms the sale without showing the amount.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
