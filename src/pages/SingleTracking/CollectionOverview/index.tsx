import { CircularProgress, useMediaQuery, Typography, useTheme, Button, Box } from '@mui/material';
import React, { useLayoutEffect, useEffect, useState, useRef } from 'react';
import { ImagesSquareIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { CollectionItemType } from '../../Collections/constants';
import { PieChartSection } from './PieChartSection';
import { ImagesSection } from './ImagesSection';
import { BlockSection } from './BlockSection';
import { Header } from './Header';

import { getSingleCollection, getCollectionsData } from '/src/services/collectionsService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  defaultCollectionId: string;
};

export const CollectionOverview = ({ defaultCollectionId }: Props) => {
  const [isLoadingCollectionOverview, setIsLoadingCollectionOverview] = useState(true);
  const [selectedCollectionId, setSelectedCollectionId] = useState(defaultCollectionId);
  const [singleCollection, setSingleCollection] = useState<CollectionItemType | null>(null);
  const [collectionOptions, setCollectionOptions] = useState<[] | { label: string; value: string }[]>([]);

  const blockRef = useRef<HTMLDivElement>(null);
  const [blockWidth, setBlockWidth] = useState<null | number>(null);

  const { isMobile } = useArtyContext();
  const theme = useTheme();

  const navigate = useNavigate();

  const handleGoToCollections = () => {
    navigate('/collections');
  };

  const getCollection = async () => {
    if (!selectedCollectionId) {
      return;
    }

    setIsLoadingCollectionOverview(true);
    try {
      const { data } = await getSingleCollection(selectedCollectionId);
      setSingleCollection(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingCollectionOverview(false);
    }
  };

  const getCollections = async () => {
    setIsLoadingCollectionOverview(true);
    const searchValue = '';
    try {
      const { data } = await getCollectionsData(searchValue);
      if (!defaultCollectionId) {
        setSelectedCollectionId(data.items[0]?.id);
      }
      setCollectionOptions(
        data.items.map((item: CollectionItemType) => {
          return { label: item.name, value: item.id };
        }),
      );
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingCollectionOverview(false);
    }
  };

  useDidUpdate(() => {
    getCollection();
  }, [selectedCollectionId]);

  useEffect(() => {
    getCollections();

    getCollection();
  }, []);

  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  useLayoutEffect(() => {
    if (!blockRef.current) {
      return;
    }

    const updateWidth = () => {
      if (blockRef.current) {
        setBlockWidth(blockRef.current.clientWidth);
      }
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(blockRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [isLoadingCollectionOverview, singleCollection]);

  return (
    <Box sx={{ width: isMobile || isTablet ? '100%' : '50%', ...BoxShadowStyles, overflow: 'hidden' }}>
      {isLoadingCollectionOverview ? (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            height: '514px',
            display: 'flex',
            width: '100%',
            gap: '6px',
          }}
        >
          <CircularProgress size={36} />
          <Typography color={NewColors().primary}>Loading Data</Typography>
        </Box>
      ) : collectionOptions.length ? (
        <Box
          sx={{
            padding: '12px',
            width: '100%',
          }}
        >
          <Header
            setSelectedCollectionId={setSelectedCollectionId}
            selectedCollectionId={selectedCollectionId}
            collectionOptions={collectionOptions}
          />
          <BlockSection singleCollection={singleCollection} blockRef={blockRef} />
          <PieChartSection singleCollection={singleCollection} />
          <ImagesSection singleCollection={singleCollection} blockWidth={blockWidth} />
        </Box>
      ) : (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            position: 'relative',
            alignItems: 'center',
            backgroundColor: '',
            paddingY: '24px',
            display: 'flex',
            height: '646px',
            width: '100%',
          }}
        >
          <ImagesSquareIcon color={NewColors().primary} size={32} />
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 500,
              fontSize: 16,
              mt: '12px',
            }}
            color="white"
          >
            No Collections Available
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 12,
              width: '55%',
            }}
            color={NewColors().textSecondary}
          >
            You need to create collections before you can track them. Create your first collection to organize
            and track multiple artworks together
          </Typography>
          <Button onClick={handleGoToCollections} variant="contained" sx={{ mt: '16px' }} size="small">
            Go to Collections
          </Button>
        </Box>
      )}
    </Box>
  );
};
