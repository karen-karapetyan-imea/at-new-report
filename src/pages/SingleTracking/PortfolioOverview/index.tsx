import { CircularProgress, useMediaQuery, Typography, useTheme, Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { PieChartSection } from './PieChartSection';
import { BottomSection } from './BottomSection';
import { BlockSection } from './BlockSection';

import { getPortfolio } from '/src/services/trackingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { enterSx } from '/src/common/motion';

export const PortfolioOverview = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [portfolioData, setPortfolioData] = useState(null);

  const { isMobile } = useArtyContext();
  const theme = useTheme();

  const getPortfolioData = async () => {
    setIsLoading(true);
    try {
      const { data } = await getPortfolio();
      setPortfolioData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    getPortfolioData();
  }, []);

  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <Box
      sx={{
        width: isMobile || isTablet ? '100%' : '50%',
        ...BoxShadowStyles,
        ...enterSx('fadeUp'),
        overflow: 'hidden',
        padding: '12px',
      }}
    >
      {isLoading ? (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            display: 'flex',
            height: '100%',
            width: '100%',
            gap: '6px',
          }}
        >
          <CircularProgress size={36} />
          <Typography color={NewColors().primary}>Loading Data</Typography>
        </Box>
      ) : (
        <Box>
          <Box sx={{ alignItems: 'center', display: 'flex', height: '40px' }}>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 16,
              }}
            >
              Portfolio Overview
            </Typography>
          </Box>
          {/* @ts-ignore */}
          <BlockSection portfolioOverview={portfolioData?.portfolioOverview} />
          {/* @ts-ignore */}
          <PieChartSection assetAllocation={portfolioData?.assetAllocation} />
          <BottomSection
            // @ts-ignore
            itemsTracking={portfolioData?.portfolioOverview.itemsTracking}
            // @ts-ignore
            bestPerformer={portfolioData?.bestPerformer}
          />
        </Box>
      )}
    </Box>
  );
};
