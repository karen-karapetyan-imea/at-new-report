import { UserCircleIcon, UsersThreeIcon, SignOutIcon, UserIcon } from '@phosphor-icons/react';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
import { Typography, MenuItem, Skeleton, Divider, Menu } from '@mui/material';
import { MouseEvent, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { Box } from '@mui/system';

import { LoadingAvatar } from '../LoadingAvatar';

import { useOrganizationContext, WorkspaceDataTYpe } from '/src/Contexts/OrganizationContext';
import { PaletteMode, STORAGE_KEY } from '/src/Contexts/ThemeContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { NewColors } from '/src/globalStyles/colors';
import { logOut } from '/src/services/authService';

type Props = { isLayoutLoading?: boolean; isMobile?: boolean };

export const ProfileDropdown = ({ isLayoutLoading, isMobile }: Props) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');
  const { workspacesData, userInfo } = useOrganizationContext();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [reload, setReload] = useState(false);
  const open = Boolean(anchorEl);

  const handleLogout = async () => {
    if (!token) {
      return;
    }
    try {
      await logOut({ refreshToken: refreshToken as string });
      const savedTheme = localStorage.getItem(STORAGE_KEY) as null | PaletteMode;
      localStorage.clear();
      localStorage.setItem(STORAGE_KEY, savedTheme as string);
      navigate('/login');
    } catch (error) {
      console.error(error);
      toast.error('Please Try Again');
    }
  };

  const handleProfileClick = () => {
    handleClose();
    navigate('/profile');
  };

  const handleTeamAccessClick = () => {
    handleClose();
    navigate('/team-access');
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChangeWorkspace = (workspaceId: number) => {
    localStorage.setItem('workspaceId', String(workspaceId));
    handleClose();
    setReload(true);
    navigate('/dashboard');
  };

  const localStorageWorkspaceId = localStorage.getItem('workspaceId');

  const currentWorkspace = workspacesData?.find((workspace: WorkspaceDataTYpe) => {
    return String(workspace.id) === localStorageWorkspaceId!;
  });

  useDidUpdate(() => {
    if (!reload) {
      return;
    }
    setTimeout(() => {
      window.location.reload();
    }, 400);
  }, [reload]);

  return (
    <>
      {isLayoutLoading ? (
        <Skeleton sx={{ borderRadius: '16px' }} variant="rounded" animation="wave" width={220} height={33} />
      ) : (
        <Box
          sx={{
            '&:hover': { backgroundColor: NewColors().cardBackground },
            backgroundColor: NewColors().cardBackground + 50,
            transition: 'background-color 0.18s ease',
            borderRadius: '16px',
            alignItems: 'center',
            padding: '0px 6px',
            cursor: 'pointer',
            display: 'flex',
            height: '36px',
            gap: '8px',
          }}
          onClick={handleClick}
        >
          <LoadingAvatar src={currentWorkspace?.logoS3Url} size={24}>
            <UserIcon size={18} />
          </LoadingAvatar>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {currentWorkspace?.name}{' '}
            {userInfo?.onboarding.identityType !== 'Other' && (
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
                component={'span'}
              >
                {currentWorkspace?.identityType}
              </Typography>
            )}
          </Typography>
          <KeyboardArrowDownOutlinedIcon
            sx={{
              transform: open ? 'rotate(180deg)' : '',
              transition: 'transform 0.25s ease',
              color: NewColors().textSecondary,
            }}
          />
        </Box>
      )}

      <Menu
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        onClose={handleClose}
        onClick={handleClose}
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
      >
        {workspacesData?.map((workspace: WorkspaceDataTYpe) => {
          const currentWorkspace = String(workspace.id) === localStorageWorkspaceId!;
          return (
            <MenuItem
              sx={{
                '&:hover': { backgroundColor: currentWorkspace ? NewColors().primary + 50 : '' },
                backgroundColor: currentWorkspace ? NewColors().primary + 50 : '',
                cursor: currentWorkspace ? 'default' : '',
                alignItems: 'center',
                display: 'flex',
                gap: '6px',
              }}
              onClick={() => {
                if (currentWorkspace) {
                  return;
                }
                handleChangeWorkspace(workspace.id);
              }}
              key={workspace.id}
            >
              <LoadingAvatar src={workspace.logoS3Url} size={20}>
                <UserIcon size={16} />
              </LoadingAvatar>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                component={'span'}
              >
                {workspace.name}
              </Typography>
            </MenuItem>
          );
        })}

        {!isMobile && <Divider sx={{ borderColor: NewColors().textSecondary }} variant="middle" />}
        {!isMobile && (
          <MenuItem sx={{ alignItems: 'center', display: 'flex', gap: '6px' }} onClick={handleProfileClick}>
            <UserCircleIcon color={NewColors().alternativeColor} size={16} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().alternativeColor}
            >
              Account Settings
            </Typography>
          </MenuItem>
        )}
        {!isMobile && (
          <MenuItem
            sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
            onClick={handleTeamAccessClick}
          >
            <UsersThreeIcon color={NewColors().primary} size={16} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().primary}
            >
              Team & Access
            </Typography>
          </MenuItem>
        )}
        {!isMobile && (
          <MenuItem sx={{ alignItems: 'center', display: 'flex', gap: '6px' }} onClick={handleLogout}>
            <SignOutIcon color={NewColors().invalid} size={16} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().invalid}
            >
              Logout
            </Typography>
          </MenuItem>
        )}
      </Menu>
    </>
  );
};
