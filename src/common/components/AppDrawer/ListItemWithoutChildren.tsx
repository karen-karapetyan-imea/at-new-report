import { ListItemButton, ListItemIcon, ListItemText, Typography, ListItem } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { ReactElement } from 'react';

import { gapTransition, getLabelSx, getIconSx } from './drawerStyles';
import { ActiveNavIndicator } from './ActiveNavIndicator';
import styles from './app-drawer.module.scss';

type Props = {
  menuItem: { icon: ReactElement; route: string; name: string; id: string };
  index?: number;
  open: boolean;
};

export const ListItemWithoutChildren = ({ menuItem, open }: Props) => {
  return (
    <ListItem sx={{ display: 'block' }} key={menuItem.id} disablePadding>
      <NavLink
        className={({ isActive }) =>
          [styles?.navItem, isActive ? styles?.selectedNavItem : null].filter(Boolean).join(' ')
        }
        to={menuItem.route}
      >
        {({ isActive }) => (
          <>
            {isActive && <ActiveNavIndicator />}
            <ListItemButton
              sx={{
                justifyContent: open ? 'flex-start' : 'center',
                '&:hover': { background: 'none' },
                padding: '10px !important',
                transition: gapTransition,
                gap: open ? '6px' : 0,
                height: '36px',
              }}
            >
              <ListItemIcon sx={{ ...getIconSx(open), scale: '1.2' }}>{menuItem.icon}</ListItemIcon>
              <ListItemText
                sx={{
                  ...getLabelSx(open),
                  color: 'inherit',
                  margin: '0',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  {menuItem.name}
                </Typography>
              </ListItemText>
            </ListItemButton>
          </>
        )}
      </NavLink>
    </ListItem>
  );
};
