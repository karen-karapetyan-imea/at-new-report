import { CurrencyDollarIcon, ImageSquareIcon, ShieldCheckIcon, FolderOpenIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { PortfolioOverviewType } from './constants';

import { AnimatedNumber, cardHoverSx, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { portfolioOverview: PortfolioOverviewType };

export const BoxSection = ({ portfolioOverview }: Props) => {
  const { isMobile } = useArtyContext();

  const dataToArray = [
    {
      icon: <ImageSquareIcon size={isMobile ? 20 : 28} color="#ffffff" />,
      data: portfolioOverview.artworks,
      title: 'Total Artworks',
      color: '#009966',
    },
    {
      icon: <FolderOpenIcon size={isMobile ? 20 : 28} color="#ffffff" />,
      data: portfolioOverview.collections,
      title: 'Collections',
      color: '#0092B8',
    },
    {
      icon: <CurrencyDollarIcon size={isMobile ? 20 : 28} color="#ffffff" />,
      data: portfolioOverview.evaluatedArtworks,
      title: 'Evaluated',
      color: '#009689',
    },
    {
      icon: <ShieldCheckIcon size={isMobile ? 20 : 28} color="#ffffff" />,
      data: portfolioOverview.verifiedSales,
      title: 'Verified Sales',
      color: '#9810FA',
    },
  ];

  return (
    <Box
      sx={{
        ...enterSx('fadeUp', { delay: 0.05 }),
        padding: '12px',
        ...BoxShadowStyles,
        flexDirection: 'column',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 16,
        }}
      >
        Portfolio Overview
      </Typography>
      <Typography
        sx={{
          width: isMobile ? '320px' : '690px',
          fontSize: isMobile ? 12 : 14,
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        Your art collection at a glance
      </Typography>
      <Box
        sx={{
          justifyContent: isMobile ? 'space-between' : '',
          flexWrap: isMobile ? 'wrap' : '',
          display: 'flex',
          width: '100%',
          gap: '12px',
          mt: '12px',
        }}
      >
        {dataToArray.map((item, index) => {
          return (
            <Box
              sx={{
                width: isMobile ? '47%' : '25%',
                ...BoxShadowStyles,
                ...cardHoverSx(),
                ...enterSx('fadeUp', { delay: 0.1, index }),
                backgroundColor: NewColors().cardBackground,
                display: 'flex',
                padding: '8px',
                gap: '12px',
              }}
              key={item.title}
            >
              <Box
                sx={{
                  height: isMobile ? '34px' : '52px',
                  width: isMobile ? '34px' : '52px',
                  backgroundColor: item.color,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '10px',
                  display: 'flex',
                }}
              >
                {item.icon}
              </Box>
              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 12,
                    fontWeight: 400,
                  }}
                  color={NewColors().textSecondary}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: isMobile ? 14 : 22,
                    fontWeight: 600,
                  }}
                >
                  <AnimatedNumber value={Number(item.data)} />
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
