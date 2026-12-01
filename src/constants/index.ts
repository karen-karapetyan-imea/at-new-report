import { ToastPosition, cssTransition, Theme } from 'react-toastify';

import { NewColors } from '../globalStyles/colors';

export * from './validationSchemas';
export * from './errors';

export const AuthHeaderHeight = '60px';

const ToastTransition = cssTransition({
  enter: 'Toastify--animate arty-toast-enter',
  exit: 'Toastify--animate arty-toast-exit',
  collapseDuration: 200,
});

export const toastConfigs = (colorMode: string) => {
  return {
    position: 'bottom-left' as ToastPosition,
    transition: ToastTransition,
    theme: colorMode as Theme,
    pauseOnFocusLoss: false,
    hideProgressBar: false,
    newestOnTop: false,
    closeOnClick: true,
    pauseOnHover: true,
    autoClose: 7000,
    draggable: true,
    rtl: false,
  };
};

export const BoxShadowStyles = {
  boxShadow: '0px 0px 10px 0px #6b728038',
  border: `1px solid #6b728038`,
  borderRadius: '16px',
};

export const AlternativeButtonStyles = {
  '&.Mui-disabled': {
    border: `1px solid ${NewColors().borderColor}`,
    backgroundColor: NewColors().borderColor,
    color: NewColors().borderColor,
  },
  '&:hover': {
    border: `1px solid ${NewColors().borderColor}`,
    backgroundColor: NewColors().primary,
    color: NewColors().textPrimary,
  },
  border: `1px solid ${NewColors().borderColor}`,
  backgroundColor: NewColors().borderColor,
  color: NewColors().primary,
};

export const AlternativeButtonWithBorderStyles = () => {
  return {
    '&:hover': {
      '& svg': {
        fill: NewColors().textPrimary,
        transition: 'all 0.3s',
      },
      border: `1px solid ${NewColors().borderColor}`,
      backgroundColor: NewColors().borderColor,
      color: NewColors().textPrimary,
      transition: 'all 0.3s',
    },
    '&.Mui-disabled': {
      border: `1px solid ${NewColors().borderColor}`,
      backgroundColor: NewColors().borderColor + 80,
      color: NewColors().textSecondary,
    },
    '& svg': {
      transition: 'all 0.3s',
    },
    border: `1px solid ${NewColors().borderColor}`,
    backgroundColor: NewColors().mineBackground,
    color: NewColors().textPrimary,
    transition: 'all 0.3s',
    height: '34.1px',
  };
};

export const FREE_PLAN = 'FREE';
export const BASIC_PLAN = 'BASIC';
export const PRO_PLAN = 'PRO';
export const ADVANCED_PLAN = 'ADVANCED';
export const ENTERPRISE_PLAN = 'ENTERPRISE';

export const OWNER = 'owner';
export const ADMINISTRATOR = 'administrator';
export const MANAGER = 'manager';
export const VIEWER = 'viewer';
