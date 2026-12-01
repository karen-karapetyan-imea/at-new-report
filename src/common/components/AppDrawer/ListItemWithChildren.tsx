import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  ListItem,
  Collapse,
  List,
  Box,
} from '@mui/material';
import { SetStateAction, ReactElement, useEffect, Dispatch, useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { useLocation } from 'react-router-dom';

import { getLabelSx, getIconSx } from './drawerStyles';
import styles from './app-drawer.module.scss';
import { ChildItem } from './ChildItem';

import { NewColors } from '/src/globalStyles/colors';

interface Children {
  icon: ReactElement;
  route: string;
  name: string;
  id: string;
}

type Props = {
  menuItem: {
    children?: Children[];
    icon: ReactElement;
    route: string;
    name: string;
    id: string;
  };
  setOpen: Dispatch<SetStateAction<boolean>>;
  index: number;
  open: boolean;
};

export const ListItemWithChildren = ({ menuItem, setOpen, open }: Props) => {
  const [collapseOpen, setCollapseOpen] = useState(false);
  const { pathname } = useLocation();

  const handleClick = () => {
    if (!open) {
      setOpen(true);
    }
    setCollapseOpen(!collapseOpen);
  };

  useEffect(() => {
    if (open) {
      if (pathname.includes(menuItem.route)) {
        setCollapseOpen(true);
      }
      return;
    }
    setCollapseOpen(false);
  }, [open]);

  return (
    <ListItem sx={{ display: 'block' }} key={menuItem.id} disablePadding>
      <Box
        className={`${styles?.collapseItemParent} ${
          !collapseOpen && pathname.includes(menuItem.route) && styles?.selectedNavItem
        }`}
      >
        <ListItemButton
          sx={{
            justifyContent: open ? 'flex-start' : 'center',
            padding: '10px 12px !important',
            transition: 'all 0.3s',
            gap: open ? '6px' : 0,
          }}
          onClick={handleClick}
        >
          <ListItemIcon sx={{ ...getIconSx(open) }}>{menuItem.icon}</ListItemIcon>
          <ListItemText
            sx={{
              ...getLabelSx(open),
              '& span': {
                justifyContent: 'space-between',
                alignItems: 'center',
                display: 'flex',
              },
              color: 'inherit',
              width: '100%',
              margin: '0',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 16,
              }}
              color={NewColors().textSecondary}
            >
              {menuItem.name}
            </Typography>
            {collapseOpen ? <ExpandLess sx={{ ml: 2 }} /> : <ExpandMore sx={{ ml: 2 }} />}
          </ListItemText>
        </ListItemButton>
      </Box>
      <Collapse in={collapseOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {menuItem.children?.map((child, index) => (
            <ChildItem menuItem={child} key={child.id} index={index} open={open} />
          ))}
        </List>
      </Collapse>
    </ListItem>
  );
};
