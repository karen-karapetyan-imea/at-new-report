import { ListItemButton, ListItemIcon, Typography, ListItem } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { ReactElement } from 'react';

import styles from './navbar.module.scss';

import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

type Props = {
  menuItem: { icon: ReactElement; route: string; name: string; id: string };
  handleCloseSidebar: () => void;
  index?: number;
};

export const NavbarListItem = ({ handleCloseSidebar, index = 0, menuItem }: Props) => {
  return (
    <ListItem sx={{ ...enterSx('fadeUp', { delay: 0.1, index }), display: 'block' }} disablePadding>
      <NavLink
        className={({ isActive }) =>
          [styles?.navItem, isActive ? styles?.selectedNavItem : null].filter(Boolean).join(' ')
        }
        onClick={handleCloseSidebar}
        to={menuItem.route}
      >
        <ListItemButton
          sx={{
            padding: '8px !important',
            width: '56px !important',
            alignItems: 'center',
            height: '56px',
            gap: '6px',
          }}
        >
          <ListItemIcon
            sx={{
              justifyContent: 'center',
              width: '32px',
              scale: '1.2',
              minWidth: 0,
            }}
          >
            {menuItem.icon}
          </ListItemIcon>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            {menuItem.name}
          </Typography>
        </ListItemButton>
      </NavLink>
    </ListItem>
  );
};
