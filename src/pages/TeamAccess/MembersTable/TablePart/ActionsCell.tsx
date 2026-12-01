import { ArrowClockwiseIcon, PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react';
import { IconButton, Typography, MenuItem, Tooltip, Menu, Box } from '@mui/material';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { MouseEvent, useState } from 'react';
import { toast } from 'react-toastify';

import { EditMemberModalContent } from './EditMemberModalContent';
import { TeamMemberType } from '../../constants';

import { resendInvitation, deleteMembers } from '/src/services/workspacesService';
import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { OWNER } from '/src/constants';

type Props = {
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  member: TeamMemberType;
};

export const ActionsCell = ({ setReloadPage, member }: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const { hoveredArtworkId } = useArtyContext();
  const { colorMode } = useThemeContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteMember = async () => {
    setIsLoading(true);
    try {
      await deleteMembers(member.status === 'Pending' ? member.invitationId : member.memberId);
      toast.success('Member has been successfully deleted');
      setIsLoading(false);
      setReloadPage(true);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
      setIsLoading(false);
    }
  };

  const handleResendInvitation = async () => {
    handleClose();
    setIsLoading(true);
    try {
      await resendInvitation(member.invitationId);
      toast.success('Invitation has been successfully resent');
      setIsLoading(false);
      handleClose();
      setReloadPage(true);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
      setIsLoading(false);
    }
  };

  const handleOpenDeleteDialog = () => {
    handleClose();
    setIsOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsOpenDeleteDialog(false);
  };

  const handleOpenEditModal = () => {
    handleClose();
    setOpenModal(true);
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor:
            hoveredArtworkId === member.memberId
              ? colorMode === 'dark'
                ? '#2e2f2f46'
                : '#F1F5F9'
              : colorMode === 'dark'
                ? NewColors().cardBackground
                : '',
          borderBottom: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          height: '70px',
          width: '100%',
        }}
      >
        <IconButton
          sx={{
            '&:hover': {
              backgroundColor: NewColors().borderColor + 50,
              color: NewColors().primary,
            },
          }}
          onClick={handleClick}
          size="small"
        >
          <MoreVertIcon sx={{ height: '24px', width: '24px' }} />
        </IconButton>
        <Menu
          slotProps={{
            list: {
              'aria-labelledby': 'basic-button',
            },
          }}
          onClose={handleClose}
          anchorEl={anchorEl}
          id="basic-menu"
          open={open}
        >
          <Box>
            <Tooltip title={currentWorkspaceUserRole !== OWNER ? 'Only Owner can edit permissions' : ''}>
              <span>
                <MenuItem
                  sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
                  disabled={currentWorkspaceUserRole !== OWNER}
                  onClick={handleOpenEditModal}
                >
                  <PencilSimpleIcon color={NewColors().primary} size={16} />
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 14,
                    }}
                    color={NewColors().primary}
                  >
                    Edit permissions
                  </Typography>
                </MenuItem>
              </span>
            </Tooltip>
            <Tooltip title={currentWorkspaceUserRole !== OWNER ? 'Only Owner can remove member' : ''}>
              <span>
                <MenuItem
                  sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
                  disabled={currentWorkspaceUserRole !== OWNER}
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
                    Remove Member
                  </Typography>
                </MenuItem>
              </span>
            </Tooltip>

            {member.status !== 'Accepted' && member.status !== 'Pending' && (
              <Tooltip title={currentWorkspaceUserRole !== OWNER ? 'Only Owner can resend invitation' : ''}>
                <span>
                  <MenuItem
                    sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
                    disabled={currentWorkspaceUserRole !== OWNER}
                    onClick={handleResendInvitation}
                  >
                    <ArrowClockwiseIcon color={NewColors().alternativeColor} size={16} />
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 14,
                      }}
                      color={NewColors().alternativeColor}
                    >
                      Resend invitation
                    </Typography>
                  </MenuItem>
                </span>
              </Tooltip>
            )}
          </Box>
        </Menu>
      </Box>
      <CommonDialog
        dialogContent={<Box>Are you sure you want to delete {member.email} member?</Box>}
        confirmIcon={<DeleteOutlineOutlinedIcon />}
        handleCloseDialog={handleCloseDeleteDialog}
        confirmAction={handleDeleteMember}
        isOpenDialog={isOpenDeleteDialog}
        isLoading={isLoading}
        buttonColor="error"
        confirmText="Yes"
        cancelText="No"
      />
      <CommonModal
        modalContent={
          <EditMemberModalContent setReloadPage={setReloadPage} setOpenModal={setOpenModal} member={member} />
        }
        setOpenModal={setOpenModal}
        open={openModal}
        width="1000px"
        padding="0px"
      />
    </>
  );
};
