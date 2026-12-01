import { PaletteMode } from '@mui/material';

import { STORAGE_KEY } from '../Contexts/ThemeContext';

export const darkColorScheme = {
  alternativeColor: '#11B886',
  blockBackground: '#374151',
  mineBackground: '#0F1520',
  cardBackground: '#1F2937',
  textSecondary: '#9CA3AF',
  dividerColor: '#374151',
  textPrimary: '#FFFFFF',
  borderColor: '#374151',
  secondary: '#6B7280',
  primary: '#F59E0B',
  invalid: '#EF4770',
  warning: '#febf06',
};

export const lightColorScheme = {
  alternativeColor: '#11B886',
  blockBackground: '#eaeaea',
  mineBackground: '#FDFDFF',
  cardBackground: '#FFFFFF',
  textSecondary: '#6B7280',
  dividerColor: '#E5E7EB',
  textPrimary: '#111827',
  borderColor: '#d0d0d0',
  secondary: '#6B7280',
  primary: '#F59E0B',
  invalid: '#EF4770',
  warning: '#febf06',
};

export const NewColors = () => {
  const mode = localStorage.getItem(STORAGE_KEY) as null | PaletteMode;
  return mode === 'dark' ? darkColorScheme : lightColorScheme;
};
