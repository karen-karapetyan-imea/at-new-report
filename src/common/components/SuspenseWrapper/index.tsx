import { CircularProgress, Box } from '@mui/material';
import { ReactElement, Suspense } from 'react';

// import { useOrganizationContext } from '/src/globalContexts';
import { NewColors } from '/src/globalStyles/colors';

interface SuspenseWrapperProps {
  checkSubscription?: boolean;
  wrapperForLayout?: boolean;
  children: ReactElement;
}

const SuspenseWrapper = ({ wrapperForLayout = false, children }: SuspenseWrapperProps) => {
  const wrapperStyles = {
    height: wrapperForLayout ? 'calc(100vh - 80px)' : '100vh',
    backgroundColor: NewColors().mineBackground,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: '100%',
    display: 'flex',
  };

  return (
    <Suspense
      fallback={
        <Box sx={wrapperStyles}>
          <CircularProgress sx={{ color: NewColors().primary }} size={30} />
        </Box>
      }
    >
      {children}
    </Suspense>
  );
};

const LazyComponent = ({ Component }: { Component: React.LazyExoticComponent<React.ComponentType> }) => {
  return (
    <SuspenseWrapper>
      <Component />
    </SuspenseWrapper>
  );
};

export default LazyComponent;
