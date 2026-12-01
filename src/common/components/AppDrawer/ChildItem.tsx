import { ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { ReactElement } from 'react';

import { gapTransition, getLabelSx, getIconSx } from './drawerStyles';
import styles from './app-drawer.module.scss';

type Props = {
  menuItem: { icon: ReactElement; route: string; name: string; id: string };
  index: number;
  open: boolean;
};

export const ChildItem = ({ menuItem, open }: Props) => {
  return (
    <NavLink
      className={({ isActive }) =>
        [styles.navItem, isActive ? styles.selectedNavItem : null].filter(Boolean).join(' ')
      }
      style={{ marginLeft: '40px' }}
      to={menuItem.route}
    >
      <ListItemButton
        sx={{
          justifyContent: open ? 'flex-start' : 'center',
          transition: gapTransition,
          gap: open ? '6px' : 0,
          minHeight: 38,
          px: 2.5,
        }}
      >
        <ListItemIcon sx={{ ...getIconSx(open) }}>{menuItem.icon}</ListItemIcon>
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
              fontSize: 12,
            }}
          >
            {menuItem.name}
          </Typography>
        </ListItemText>
      </ListItemButton>
    </NavLink>
  );
};
