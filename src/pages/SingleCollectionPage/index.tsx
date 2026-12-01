import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { CollectionItemType } from '../Collections/constants';
import { ContentHeader } from './ContentHeader';
import { Content } from './Content';
import { Header } from './Header';

import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { getSingleCollection } from '/src/services/collectionsService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const SingleCollectionPage = () => {
  const [reloadPage, setReloadPage] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [singleCollection, setSingleCollection] = useState<CollectionItemType | null>(null);

  const { id } = useParams();

  const getCollection = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getSingleCollection(id as string);
      setSingleCollection(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    getCollection();
  }, []);

  useDidUpdate(() => {
    if (!reloadPage) {
      return;
    }
    getCollection();
    setReloadPage(false);
  }, [reloadPage]);

  return (
    <>
      {isPageLoading && !singleCollection ? (
        <LayoutLoader />
      ) : (
        <Box sx={{ flexDirection: 'column', display: 'flex', height: '100%', width: '100%' }}>
          <Header setSingleCollection={setSingleCollection} singleCollection={singleCollection} />
          <Box
            sx={{
              flexDirection: 'column',
              display: 'flex',
            }}
          >
            <ContentHeader singleCollection={singleCollection} />
            <Content singleCollection={singleCollection} setReloadPage={setReloadPage} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default SingleCollectionPage;
