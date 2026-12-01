import { Skeleton, Box } from '@mui/material';

import { BoxShadowStyles } from '/src/constants';
import { enterSx } from '/src/common/motion';

const rangeOf = (count: number) => Array.from({ length: count }, (_, index) => index);

// Exactly one screen tall, so extra placeholder rows are cut off instead of scrolling the page.
const skeletonRootSx = {
  ...enterSx('fadeIn', { delay: 0.12 }),
  height: 'calc(100vh - 48px)',
  flexDirection: 'column',
  overflow: 'hidden',
  padding: '12px',
  display: 'flex',
  width: '100%',
  gap: '12px',
};

const PageHeaderSkeleton = () => (
  <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
    <Skeleton sx={{ borderRadius: '8px' }} variant="rounded" height={28} width={180} />
    <Skeleton sx={{ borderRadius: '10px' }} variant="rounded" height={32} width={130} />
  </Box>
);

type CardGridSkeletonProps = {
  minCardWidth?: number;
  imageHeight?: number;
  count?: number;
};

export const CardGridSkeleton = ({
  minCardWidth = 280,
  imageHeight = 200,
  count = 8,
}: CardGridSkeletonProps) => (
  <Box sx={skeletonRootSx}>
    <PageHeaderSkeleton />
    <Box
      sx={{
        gridTemplateColumns: `repeat(auto-fill, minmax(${minCardWidth}px, 1fr))`,
        display: 'grid',
        width: '100%',
        gap: '16px',
      }}
    >
      {rangeOf(count).map((index) => (
        <Box sx={{ ...BoxShadowStyles, overflow: 'hidden' }} key={index}>
          <Skeleton variant="rectangular" height={imageHeight} />
          <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex', gap: '8px' }}>
            <Skeleton variant="text" height={20} width="60%" />
            <Skeleton variant="text" height={16} width="40%" />
            <Skeleton sx={{ borderRadius: '10px' }} variant="rounded" height={30} />
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export const TableSkeleton = ({ rowCount = 6 }: { rowCount?: number }) => (
  <Box sx={skeletonRootSx}>
    <PageHeaderSkeleton />
    <Box sx={{ ...BoxShadowStyles, overflow: 'hidden' }}>
      <Skeleton variant="rectangular" height={40} />
      {rangeOf(rowCount).map((index) => (
        <Box sx={{ alignItems: 'center', padding: '8px 12px', display: 'flex', gap: '12px' }} key={index}>
          <Skeleton sx={{ flexShrink: 0 }} variant="rounded" height={54} width={54} />
          <Skeleton variant="text" height={18} width="30%" />
          <Skeleton variant="text" height={18} width="20%" />
          <Skeleton sx={{ borderRadius: '10px', ml: 'auto' }} variant="rounded" height={26} width={110} />
        </Box>
      ))}
    </Box>
  </Box>
);

export const ArtworkReportSkeleton = () => (
  <Box sx={skeletonRootSx}>
    <PageHeaderSkeleton />
    {[320, 360].map((height) => (
      <Box sx={{ flexWrap: 'wrap', display: 'flex', gap: '16px' }} key={height}>
        {rangeOf(2).map((index) => (
          <Skeleton
            sx={{ borderRadius: '16px', flex: '1 1 300px' }}
            variant="rounded"
            height={height}
            key={index}
          />
        ))}
      </Box>
    ))}
  </Box>
);

export const DashboardSkeleton = () => (
  <Box sx={skeletonRootSx}>
    <Skeleton sx={{ borderRadius: '16px' }} variant="rounded" height={190} />
    <Box
      sx={{
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        display: 'grid',
        gap: '12px',
      }}
    >
      {rangeOf(4).map((index) => (
        <Skeleton sx={{ borderRadius: '16px' }} variant="rounded" key={index} height={70} />
      ))}
    </Box>
    <Box sx={{ flexWrap: 'wrap', display: 'flex', gap: '12px' }}>
      {rangeOf(2).map((index) => (
        <Skeleton
          sx={{ borderRadius: '16px', flex: '1 1 300px' }}
          variant="rounded"
          height={320}
          key={index}
        />
      ))}
    </Box>
  </Box>
);
