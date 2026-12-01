import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { PortfolioSection } from './PortfolioSection';
import { DashboardSlider } from './DashboardSlider';
import { TradingSection } from './TradingSection';
import { DashboardDataType } from './constants';
import { BoxSection } from './BoxSection';

import { DashboardSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { getDashboard } from '/src/services/googleService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx } from '/src/common/motion';

const Dashboard = () => {
  const { isMobile } = useArtyContext();

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardDataType | null>(null);

  const getDashboardData = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getDashboard();
      setDashboardData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getDashboardData();
      setIsPageLoading(false);
    })();
  }, []);

  return (
    <>
      <Box
        sx={{
          width: '100%',
        }}
      >
        {isPageLoading ? (
          <DashboardSkeleton />
        ) : (
          <Box
            sx={{
              flexDirection: 'column',
              display: 'flex',
              padding: '12px',
              width: '100%',
              gap: '12px',
            }}
          >
            <Box sx={enterSx('fadeIn')}>
              <DashboardSlider />
            </Box>
            <BoxSection portfolioOverview={dashboardData!.portfolioOverview} />
            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                display: 'flex',
                width: '100%',
                gap: '12px',
              }}
            >
              <PortfolioSection
                isEmpty={!dashboardData?.portfolioOverview.evaluatedArtworks}
                portfolioValue={dashboardData!.portfolioValue}
              />
              <TradingSection
                planName={dashboardData!.activeSubscription?.planName}
                isActive={dashboardData!.activeSubscription?.isActive}
              />
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
};

export default Dashboard;
