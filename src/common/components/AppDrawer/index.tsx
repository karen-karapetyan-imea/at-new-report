import { MoneyWavyIcon, SunDimIcon, MoonIcon, ListIcon } from '@phosphor-icons/react';
import { useMediaQuery, IconButton, Typography, Skeleton, Box } from '@mui/material';
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import { useLayoutEffect, ReactElement, useState, useRef, memo } from 'react';
import { useTheme, styled, Theme } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';

import { ListItemWithoutChildren } from './ListItemWithoutChildren';
import { ProfileDropdown } from '../UI-Components/ProfileDropdown';
import { ListItemWithChildren } from './ListItemWithChildren';
import { ProPlanDrawerMenu } from './constants';
import { getLogoFadeSx } from './drawerStyles';
import { MobileNavbar } from './MobileNavbar';

import { prefersReducedMotion, AnimatedNumber, DURATION, cssEase, enterSx, EASE } from '/src/common/motion';
import { ProductLogoLightBig, ProductLogoDarkBig, ProductLogoLight, ProductLogoDark } from '/src/assets';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';
import { MANAGER, VIEWER } from '/src/constants';

const drawerWidth = 200;
const drawerMinWidth = 49;

type Props = {
  isLayoutLoading: boolean;
};

const openedMixin = (theme: Theme): any => ({
  transition: theme.transitions.create('width', {
    duration: theme.transitions.duration.standard,
    easing: theme.transitions.easing.easeInOut,
  }),
  overflowX: 'hidden',
  width: drawerWidth,
});

const closedMixin = (theme: any): any => ({
  transition: theme.transitions.create('width', {
    duration: theme.transitions.duration.standard,
    easing: theme.transitions.easing.easeInOut,
  }),
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(6)} + 1px)`,
  },
  width: `calc(${theme.spacing(7)} + 1px)`,
  overflowX: 'hidden',
});

const DrawerHeader = styled('div')(({ theme, open }: any): any => ({
  justifyContent: open ? 'space-between' : 'center',
  padding: theme.spacing(0, 1.1),
  alignItems: 'center',
  display: 'flex',
  ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

export type DrawerMenuItemType = {
  children?: {
    icon: ReactElement;
    route: string;
    name: string;
    id: string;
  }[];
  icon: ReactElement;
  route: string;
  name: string;
  id: string;
};

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop: any) => prop !== 'open',
})<AppBarProps>(({ theme, open }: any) => ({
  transition: theme.transitions.create(['width', 'margin'], {
    duration: theme.transitions.duration.standard,
    easing: theme.transitions.easing.easeInOut,
  }),
  zIndex: theme.zIndex.drawer + 1,
  ...(open
    ? {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: drawerWidth,
      }
    : {
        width: `calc(100% - ${drawerMinWidth}px)`,
      }),
}));

// Only the fixed paper animates its width. The root reserves the space for `main` and jumps to its
// new width in a single step (at the end of opening, at the start of closing), so the page is laid
// out once instead of on every frame. `slidePage` covers the distance in between.
const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop: any) => prop !== 'open',
})(({ theme, open }: any) => ({
  boxSizing: 'border-box',
  whiteSpace: 'nowrap',
  width: drawerWidth,
  flexShrink: 0,
  ...(open && {
    ...openedMixin(theme),
    transition: `width 0s ${theme.transitions.duration.standard}ms`,
    '& .MuiDrawer-paper': openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme),
    transition: 'none',
  }),
}));

/** Moves the page along with the drawer on the compositor, so no frame needs layout or paint. */
const slidePage = (open: boolean) => {
  const main = document.querySelector('main');
  const page = main?.firstElementChild;
  if (!main || !page || prefersReducedMotion()) {
    return;
  }

  const offset = `translateX(${drawerWidth - drawerMinWidth}px)`;
  const restoreOverflow = () => main.style.removeProperty('overflow-x');

  // The page sticks out of `main` while it slides, and that must not flash a scrollbar.
  main.style.overflowX = 'hidden';

  const slide = page.animate(
    { transform: open ? ['none', offset] : [offset, 'none'] },
    { duration: DURATION.drawer * 1000, easing: cssEase(EASE.inOut) },
  );
  slide.onfinish = restoreOverflow;

  return () => {
    slide.cancel();
    restoreOverflow();
  };
};

export const AppDrawer = memo(({ isLayoutLoading }: Props) => {
  const [open, setOpen] = useState(localStorage.getItem('isDrawerOpen') === '1' || false);
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole, userInfo } = useOrganizationContext();
  const { toggleColorModeSmoothly, colorMode } = useThemeContext();
  const theme = useTheme();
  const previousOpenRef = useRef(open);

  // Layout effect: the slide must start in the same frame as the root's width change.
  useLayoutEffect(() => {
    if (previousOpenRef.current === open) {
      return;
    }

    previousOpenRef.current = open;

    return slidePage(open);
  }, [open]);

  const handleDrawerToggle = () => {
    setOpen(!open);
    localStorage.setItem('isDrawerOpen', !open ? '1' : '0');
  };

  const handleChangeTheme = () => {
    toggleColorModeSmoothly();
  };

  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <>
      <AppBar
        sx={{
          width:
            isMobile || isTablet
              ? '100%'
              : open
                ? `calc(100% - ${drawerWidth}px)`
                : `calc(100% - ${drawerMinWidth}px)`,
          marginLeft: isMobile || isTablet ? 0 : open ? drawerWidth : 0,
          backdropFilter: 'blur(3px)',
          background: 'transparent',
          boxShadow: 'none',
        }}
        position="fixed"
        open={open}
      >
        <Toolbar
          sx={{
            padding: isMobile ? '0px 16px 0 12px !important' : '0px 18px 0px 4px !important',
            justifyContent: 'space-between',
            background: 'transparent',
            alignItems: 'center',
            display: 'flex',
            height: '48px',
            border: 'none',
            gap: '12px',
          }}
          variant="dense"
        >
          {isMobile || isTablet ? (
            <MobileNavbar handleChangeTheme={handleChangeTheme} />
          ) : (
            <>
              <IconButton
                sx={{
                  color: NewColors().textSecondary,
                }}
                onClick={handleDrawerToggle}
                size="small"
              >
                {open ? (
                  <ListIcon color={NewColors().textSecondary} size={22} />
                ) : (
                  <ListIcon color={NewColors().textSecondary} size={22} />
                )}
              </IconButton>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                {(userInfo?.totalPortfolioValue || userInfo?.totalPortfolioValue === 0) && (
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 12,
                      }}
                      color={NewColors().textSecondary}
                    >
                      Portfolio
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 12,
                      }}
                      color={NewColors().alternativeColor}
                    >
                      $<AnimatedNumber value={Number(userInfo.totalPortfolioValue)} animateOnMount={false} />
                    </Typography>
                  </Box>
                )}
                {(userInfo?.credits || userInfo?.credits === 0) && (
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                    <MoneyWavyIcon color={NewColors().primary} size={20} />
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 12,
                      }}
                      color={NewColors().primary}
                    >
                      <AnimatedNumber value={Number(userInfo.credits)} animateOnMount={false} />
                    </Typography>
                  </Box>
                )}
                <IconButton
                  sx={{
                    color: NewColors().textSecondary,
                  }}
                  onClick={handleChangeTheme}
                  size="small"
                >
                  <Box sx={{ ...enterSx('scaleIn'), display: 'flex' }} key={colorMode}>
                    {colorMode === 'dark' ? (
                      <SunDimIcon color={NewColors().textSecondary} size={24} />
                    ) : (
                      <MoonIcon color={NewColors().textSecondary} size={24} />
                    )}
                  </Box>
                </IconButton>
                <ProfileDropdown isLayoutLoading={isLayoutLoading} />
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>
      {!isMobile && !isTablet && (
        <Drawer
          sx={{
            '&>div': {
              borderRight: `1px solid ${NewColors().dividerColor + 80}`,
              backgroundColor: NewColors().mineBackground,
            },
          }}
          variant="permanent"
          open={open}
        >
          {/* @ts-ignore*/}
          <DrawerHeader sx={{ minHeight: '68px !important', position: 'relative' }} open={open}>
            <Box
              sx={{
                transform: 'translateY(-50%)',
                position: 'absolute',
                marginTop: '-2px',
                left: '8.8px',
                top: '50%',
                ...getLogoFadeSx(!open),
              }}
            >
              {colorMode === 'dark' ? <ProductLogoDarkBig /> : <ProductLogoLightBig />}
            </Box>
            <Box
              sx={{
                transform: 'translate(-50%, -50%)',
                '& svg': { scale: '1.7' },
                position: 'absolute',
                marginTop: '-6px',
                left: '50%',
                top: '50%',
                ...getLogoFadeSx(open),
              }}
            >
              {colorMode === 'dark' ? <ProductLogoDark /> : <ProductLogoLight />}
            </Box>
          </DrawerHeader>
          <Box>
            <Box sx={{ ...ScrollBarStylesGenerator('calc(100vh - 220px)'), paddingRight: '0px' }}>
              <List sx={{ flexDirection: 'column', display: 'flex', gap: '12px', pt: '0px' }}>
                {ProPlanDrawerMenu.map((menuItem: DrawerMenuItemType, index) => {
                  if (
                    (currentWorkspaceUserRole === MANAGER || currentWorkspaceUserRole === VIEWER) &&
                    menuItem.name === 'Payment'
                  ) {
                    return null;
                  }
                  if (isLayoutLoading) {
                    return (
                      <Skeleton
                        sx={{ borderRadius: '10px', marginBottom: '4px', marginLeft: '8px' }}
                        width={open ? 180 : 33}
                        variant="rounded"
                        animation="wave"
                        key={index}
                        height={33}
                      />
                    );
                  }
                  if (menuItem.children) {
                    return (
                      <ListItemWithChildren
                        menuItem={menuItem}
                        key={menuItem.id}
                        setOpen={setOpen}
                        index={index}
                        open={open}
                      />
                    );
                  }
                  return (
                    <ListItemWithoutChildren
                      menuItem={menuItem}
                      key={menuItem.id}
                      index={index}
                      open={open}
                    />
                  );
                })}
              </List>
            </Box>
          </Box>
        </Drawer>
      )}
    </>
  );
});
