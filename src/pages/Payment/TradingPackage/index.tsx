import { Typography, Box } from '@mui/material';

import { TradingPackageOptionsType } from '../constants';
import { PackageOption } from './PackageOption';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { tradingPackageOptions: null | TradingPackageOptionsType[] };

export const TradingPackage = ({ tradingPackageOptions }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box sx={{ width: 'calc(100% - 24px)', flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 14 : 18,
          }}
        >
          Trading Floor Package
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 12,
          }}
          color={NewColors().textSecondary}
        >
          Select a Subscription Package to Start Tracking Your Artworks and Complete this Session Creation
        </Typography>
      </Box>
      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          display: 'flex',
          width: '100%',
          gap: '12px',
          mt: '12px',
        }}
      >
        {tradingPackageOptions?.map((option, index) => {
          return <PackageOption key={option.id} option={option} index={index} />;
        })}
      </Box>
    </Box>
  );
};
