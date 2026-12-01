import { UserCircleIcon, UsersThreeIcon, SignOutIcon, SunDimIcon, MoonIcon } from '@phosphor-icons/react';
import { IconButton, Typography, Divider, Drawer, List, Box } from '@mui/material';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { ProfileDropdown } from '../../UI-Components/ProfileDropdown';
import { LoadingAvatar } from '../../UI-Components/LoadingAvatar';
import { NavbarListItem } from './NavbarListItem';
import { ProPlanDrawerMenu } from '../constants';
import { DrawerMenuItemType } from '..';

import { useThemeContext, PaletteMode, STORAGE_KEY } from '/src/Contexts/ThemeContext';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { ProductLogoLightBig, ProductLogoDarkBig } from '/src/assets';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';
import { logOut } from '/src/services/authService';

type Props = { handleChangeTheme: () => void };

export const MobileNavbar = ({ handleChangeTheme }: Props) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { userInfo } = useOrganizationContext();
  const { colorMode } = useThemeContext();

  const handleOpenSidebar = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseSidebar = () => {
    setIsDrawerOpen(false);
  };

  const handleProfileClick = () => {
    navigate('/profile');
    handleCloseSidebar();
  };

  const handleTeamAccessClick = () => {
    navigate('/team-access');
    handleCloseSidebar();
  };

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

  return (
    <>
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', width: '100%' }}>
        {colorMode === 'dark' ? <ProductLogoDarkBig /> : <ProductLogoLightBig />}
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
          <IconButton
            sx={{
              color: NewColors().textSecondary,
              height: '42px',
              width: '42px',
            }}
            onClick={handleChangeTheme}
            size="small"
          >
            {colorMode === 'dark' ? (
              <SunDimIcon color={NewColors().textSecondary} size={24} />
            ) : (
              <MoonIcon color={NewColors().textSecondary} size={24} />
            )}
          </IconButton>
          <IconButton
            sx={{
              color: NewColors().textSecondary,
              height: '25px',
              width: '25px',
            }}
            onClick={handleOpenSidebar}
            size="small"
          >
            <MenuIcon sx={{ height: '24px', width: '24px' }} />
          </IconButton>
        </Box>
      </Box>
      <Drawer
        sx={{
          '&>div': {
            borderLeft: `1px solid ${NewColors().dividerColor}`,
            backgroundColor: NewColors().mineBackground,
          },
          '& .MuiDrawer-paper': {
            boxShadow: '0px 0px 10px 0px #6b728038',
            minWidth: '320px',
          },

          position: 'relative',
          zIndex: '1202',
        }}
        open={isDrawerOpen}
        anchor={'right'}
        elevation={0}
      >
        <IconButton
          sx={{
            color: NewColors().textSecondary,
            position: 'absolute',
            height: '25px',
            width: '25px',
            zIndex: 1203,
            left: '8px',
            top: '8px',
          }}
          onClick={handleCloseSidebar}
        >
          <CloseOutlinedIcon sx={{ height: '24px', width: '24px' }} />
        </IconButton>
        <Box sx={{ paddingTop: '42px', color: 'white', width: '100%' }}>
          <Box
            sx={{
              padding: '0 12px 12px 12px',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
              gap: '16px',
            }}
          >
            <LoadingAvatar
              sx={{ color: NewColors().cardBackground, fontSize: '18px' }}
              src={userInfo?.onboarding.avatarUrl}
              size={64}
            >
              <PersonIcon sx={{ fontSize: '42px' }} />
            </LoadingAvatar>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {userInfo?.onboarding.companyName}
              </Typography>
              {userInfo?.onboarding.identityType !== 'Other' && (
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                  component={'span'}
                >
                  {userInfo?.onboarding.identityType}
                </Typography>
              )}
            </Box>
          </Box>
          <Divider sx={{ borderColor: NewColors().dividerColor }} variant="middle" />
          <Box sx={{ ...ScrollBarStylesGenerator('calc(100vh - 380px)'), paddingRight: '0px' }}>
            <List sx={{ flexDirection: 'column', display: 'flex' }}>
              {ProPlanDrawerMenu.map((menuItem: DrawerMenuItemType, index) => {
                return (
                  <NavbarListItem
                    handleCloseSidebar={handleCloseSidebar}
                    menuItem={menuItem}
                    key={menuItem.id}
                    index={index}
                  />
                );
              })}
            </List>
          </Box>

          <Divider sx={{ borderColor: NewColors().dividerColor }} variant="middle" />

          <Box sx={{ flexDirection: 'column', padding: '12px 24px', display: 'flex', gap: '8px' }}>
            <ProfileDropdown isMobile={true} />
            <Box
              sx={{
                color: NewColors().alternativeColor,
                alignItems: 'center',
                display: 'flex',
                gap: '6px',
                mt: '6px',
              }}
              onClick={handleProfileClick}
            >
              <UserCircleIcon color={NewColors().alternativeColor} size={18} />
              <Typography
                sx={{
                  color: 'inherit',
                  fontWeight: 400,
                  fontSize: 16,
                }}
              >
                Account Settings
              </Typography>
            </Box>

            <Box
              sx={{
                color: NewColors().primary,
                alignItems: 'center',
                display: 'flex',
                gap: '6px',
                mt: '6px',
              }}
              onClick={handleTeamAccessClick}
            >
              <UsersThreeIcon color={NewColors().primary} size={18} />
              <Typography
                sx={{
                  color: 'inherit',
                  fontWeight: 400,
                  fontSize: 16,
                }}
              >
                Team & Access
              </Typography>
            </Box>

            <Box
              sx={{
                color: NewColors().invalid,
                alignItems: 'center',
                display: 'flex',
                gap: '6px',
                mt: '6px',
              }}
              onClick={handleLogout}
            >
              <SignOutIcon color={NewColors().invalid} size={18} />
              <Typography
                sx={{
                  color: 'inherit',
                  fontWeight: 400,
                  fontSize: 16,
                }}
              >
                Log Out
              </Typography>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};
