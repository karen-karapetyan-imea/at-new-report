import { Typography, IconButton, MenuItem, Button, Menu, Box } from '@mui/material';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined';
import { SetStateAction, MouseEvent, Dispatch, useState } from 'react';
import { NotePencilIcon, TrashIcon } from '@phosphor-icons/react';
import { FolderOpenIcon, PlayIcon } from '@phosphor-icons/react';
import CircleIcon from '@mui/icons-material/Circle';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

import { WarningModalContent } from './WarningModalContent';
import { TrackingDataType } from '..';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { toggleSessionActive, deleteTracking } from '/src/services/trackingService';
import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { cardHoverSx, pulseSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { setReloadPage: Dispatch<SetStateAction<boolean>>; tracking: TrackingDataType };

export const TrackingCard = ({ setReloadPage, tracking }: Props) => {
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);

  const { userInfo } = useOrganizationContext();
  const { ImagePreviewDialog, openImage } = useImagePreview();

  const open = Boolean(anchorEl);

  const navigate = useNavigate();

  const handleGoToTrackingPage = () => {
    navigate(`/trading/tracking/${tracking.id}`);
  };

  const handleOpenMenu = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleOpenDeleteDialog = (event: MouseEvent) => {
    event.stopPropagation();
    handleCloseMenu();
    setIsOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsOpenDeleteDialog(false);
  };

  const handleDoAction = async () => {
    if (!tracking.isActive) {
      if (
        (tracking.trackingType === 'ARTWORK' && userInfo.subscription.artwork_left >= 1) ||
        (tracking.trackingType === 'COLLECTION' &&
          userInfo.subscription.artwork_left >= (tracking?.artworkImages?.length || 0))
      ) {
        setIsLoading(true);
        try {
          await toggleSessionActive(tracking.id);
          toast.success('Your session has been successfully updated');
          setReloadPage(true);
          return;
        } catch (error) {
          toast.error('Fail');
          console.error(error);
        } finally {
          setIsLoading(false);
          handleCloseMenu();
        }
      } else {
        handleCloseMenu();
        setOpenWarningModal(true);
        return;
      }
      return;
    }

    setIsLoading(true);
    try {
      await toggleSessionActive(tracking.id);
      toast.success('Your session has been successfully updated');
      setReloadPage(true);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSession = async (id: string) => {
    setIsLoading(true);
    try {
      await deleteTracking(id);
      toast.success('Your session has been successfully deleted');
      setReloadPage(true);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
    } finally {
      setIsLoading(false);
      handleCloseDeleteDialog();
    }
  };

  return (
    <>
      <Box
        sx={{
          ...BoxShadowStyles,
          ...cardHoverSx(),
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          overflow: 'hidden',
          display: 'flex',
          height: '100%',
          width: '100%',
        }}
      >
        <Box sx={{ position: 'relative', height: '200px', width: '100%' }}>
          <Box sx={{ position: 'absolute', right: '6px', top: '6px', zIndex: 1 }}>
            <IconButton
              sx={{
                '&:hover': {
                  backgroundColor: NewColors().primary + 20,
                  color: NewColors().primary,
                },
                backgroundColor: NewColors().cardBackground,
              }}
              onClick={handleOpenMenu}
              size="small"
            >
              <MoreVertOutlinedIcon sx={{ color: 'inherit', height: '20px', width: '20px' }} />
            </IconButton>
            <Menu onClose={handleCloseMenu} anchorEl={anchorEl} open={open}>
              <MenuItem sx={{ alignItems: 'center', display: 'flex', gap: '6px' }} onClick={handleDoAction}>
                <NotePencilIcon color={NewColors().alternativeColor} size={16} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().alternativeColor}
                >
                  {tracking.isActive ? 'Set as Inactive' : 'Set as Active'}
                </Typography>
              </MenuItem>

              <MenuItem
                sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
                onClick={handleOpenDeleteDialog}
              >
                <TrashIcon color={NewColors().invalid} size={16} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().invalid}
                >
                  Delete Session
                </Typography>
              </MenuItem>
            </Menu>
          </Box>

          <Box
            sx={{
              backgroundColor: NewColors().cardBackground,
              position: 'absolute',
              borderRadius: '8px',
              padding: '4px 8px',
              left: '8px',
              top: '8px',
              zIndex: 1,
            }}
          >
            <Typography
              color={tracking.trackingType === 'ARTWORK' ? NewColors().primary : NewColors().alternativeColor}
              sx={{
                fontWeight: 600,
                fontSize: 10,
              }}
            >
              {tracking.trackingType === 'ARTWORK' ? 'ARTWORK' : 'COLLECTION'}
            </Typography>
          </Box>

          <Box
            sx={{
              backgroundColor: NewColors().cardBackground,
              position: 'absolute',
              alignItems: 'center',
              borderRadius: '8px',
              padding: '4px 8px',
              display: 'flex',
              bottom: '8px',
              right: '8px',
              gap: '6px',
              zIndex: 1,
            }}
          >
            <Box
              sx={{
                ...(tracking.isActive ? pulseSx(NewColors().alternativeColor) : {}),
                borderRadius: '50%',
                display: 'flex',
              }}
            >
              <CircleIcon
                sx={{
                  color: tracking.isActive ? NewColors().alternativeColor : NewColors().invalid,
                  fontSize: '10px',
                }}
              />
            </Box>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 12,
              }}
              color={tracking.isActive ? NewColors().alternativeColor : NewColors().invalid}
            >
              {tracking.isActive ? 'Active' : 'Inactive'}
            </Typography>
          </Box>

          {tracking.trackingType === 'ARTWORK' ? (
            <FadeInBackgroundImage
              onClick={() => openImage(tracking.imageUrl, '')}
              sx={{ cursor: 'zoom-in', height: '100%' }}
              src={tracking.imageUrl}
            />
          ) : (
            <>
              {!tracking.artworkImages?.length ? (
                <Box
                  sx={{
                    backgroundColor: NewColors().blockBackground,
                    justifyContent: 'center',
                    alignItems: 'center',
                    display: 'flex',
                    height: '200px',
                    width: '100%',
                  }}
                >
                  <FolderOpenIcon color={NewColors().textSecondary} size={60} />
                </Box>
              ) : (
                <Box
                  sx={{
                    // backgroundColor: NewColors().blockBackground,
                    justifyContent: 'space-between',
                    display: 'flex',
                    height: '200px',
                    width: '100%',
                  }}
                >
                  <FadeInBackgroundImage
                    onClick={() => openImage(tracking.artworkImages[0].imageUrl, '')}
                    sx={{ cursor: 'zoom-in', height: '100%', width: '33%' }}
                    src={tracking.artworkImages[0].imageUrl}
                  />
                  {tracking.artworkImages[1] ? (
                    <FadeInBackgroundImage
                      onClick={() => openImage(tracking.artworkImages[1].imageUrl, '')}
                      sx={{ cursor: 'zoom-in', height: '100%', width: '33%' }}
                      src={tracking.artworkImages[1].imageUrl}
                    />
                  ) : (
                    <Box
                      sx={{
                        backgroundColor: NewColors().blockBackground,
                        justifyContent: 'center',
                        alignItems: 'center',
                        display: 'flex',
                        height: '100%',
                        width: '33%',
                      }}
                    >
                      <FolderOpenIcon color={NewColors().textSecondary} size={60} />
                    </Box>
                  )}
                  {tracking.artworkImages[2] ? (
                    <FadeInBackgroundImage
                      onClick={() => openImage(tracking.artworkImages[2].imageUrl, '')}
                      sx={{ cursor: 'zoom-in', height: '100%', width: '33%' }}
                      src={tracking.artworkImages[2].imageUrl}
                    />
                  ) : (
                    <Box
                      sx={{
                        backgroundColor: NewColors().blockBackground,
                        justifyContent: 'center',
                        alignItems: 'center',
                        display: 'flex',
                        height: '100%',
                        width: '33%',
                      }}
                    >
                      <FolderOpenIcon color={NewColors().textSecondary} size={60} />
                    </Box>
                  )}
                </Box>
              )}
            </>
          )}
        </Box>

        <Box
          sx={{
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Session Name
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            {tracking.sessionName}
          </Typography>

          <Button
            startIcon={<PlayIcon size={18} />}
            onClick={handleGoToTrackingPage}
            disabled={!tracking.isActive}
            variant="contained"
            sx={{ mt: '24px' }}
            size="small"
          >
            Open
          </Button>
        </Box>
        <Box
          sx={{
            borderTop: `1px solid ${NewColors().borderColor}`,
            backgroundColor: NewColors().mineBackground,
            padding: '8px 20px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Created {format(new Date(tracking.createdAt), 'MMMM dd, yyyy')}
          </Typography>
        </Box>
      </Box>
      <CommonDialog
        dialogContent={
          <Box
            sx={{
              color: 'white',
            }}
          >
            Are you sure you want to delete {tracking.sessionName} session?
          </Box>
        }
        confirmAction={() => {
          handleDeleteSession(tracking.id);
        }}
        confirmIcon={<DeleteOutlineOutlinedIcon />}
        handleCloseDialog={handleCloseDeleteDialog}
        isOpenDialog={isOpenDeleteDialog}
        isLoading={isLoading}
        buttonColor="error"
        confirmText="Yes"
        cancelText="No"
      />
      <CommonModal
        modalContent={
          <WarningModalContent
            artworksCount={
              tracking.trackingType === 'ARTWORK'
                ? 1
                : tracking.trackingType === 'COLLECTION'
                  ? tracking.artworkImages?.length
                  : 0
            }
            setOpenWarningModal={setOpenWarningModal}
          />
        }
        setOpenModal={setOpenWarningModal}
        open={openWarningModal}
        width="670px"
        padding="0"
      />
      {ImagePreviewDialog}
    </>
  );
};
