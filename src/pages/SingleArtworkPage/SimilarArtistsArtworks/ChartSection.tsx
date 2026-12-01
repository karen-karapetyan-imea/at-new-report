import { Typography, Box } from '@mui/material';
import { ScatterChart } from '@mui/x-charts';

import { CustomTooltip } from './CustomTooltip';
import { ChartBox } from '../UI/ChartBox';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export type ArtworkDataType = {
  match_percentage: number;
  s3_image_url: string;
  artist_name: string;
  sizeSquare: number;
  source: string;
  medium: string;
  title: string;
  price: string;
  size: string;
  year: string;
};

export const ChartSection = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const data =
    singleArtworkValuationData?.similarArtistArtworks?.artworks?.map((item: ArtworkDataType) => ({
      artistName: item.artist_name,
      match: item.match_percentage,
      sizeSquare: item.sizeSquare,
      image: item.s3_image_url,
      id: item.s3_image_url,
      title: item.title,
      price: item.price,
      size: item.size,
      y: item.price,
      x: item.year,
    })) || [];

  const series = [
    {
      highlightScope: { highlight: 'item', fade: 'global' },
      labelMarkType: <Box> slo</Box>,
      markerSize: 8,
      data,
    },
  ];

  const chartSetting = {
    yAxis: [
      {
        valueFormatter: (v: number) => `${v}`,
        label: 'Price',
      },
    ],
    xAxis: [
      {
        valueFormatter: (v: number) => `${v}`,
        label: 'Year',
      },
    ],
  };

  return (
    <Box
      sx={{
        width: isMobile ? 'calc(100% - 24px)' : 'calc(100% - 48px)',
        ...BoxShadowStyles,
        padding: isMobile ? '8px' : '16px 16px 16px 0px',
        mt: isMobile ? '12px' : '24px',
        ml: isMobile ? '12px' : '24px',
        gap: isMobile ? '0' : '16px',
        flexDirection: 'column',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontSize: isMobile ? 16 : 18,
          fontWeight: 600,
          pl: '16px',
        }}
        color={NewColors().alternativeColor}
      >
        Price Distribution Map
      </Typography>

      <ChartBox height={300}>
        <Box sx={{ '& div': { marginLeft: isMobile ? '-16px' : '' }, width: '100%', height: 300 }}>
          {data.length ? (
            <ScatterChart
              colors={[NewColors().alternativeColor]}
              {...chartSetting}
              slots={{
                tooltip: CustomTooltip,
              }}
              tooltip={{
                trigger: 'item',
              }}
              grid={{ horizontal: true, vertical: true }}
              // @ts-ignore
              series={series}
              height={300}
            />
          ) : (
            <>no Data</>
          )}
        </Box>
      </ChartBox>
    </Box>
  );
};
