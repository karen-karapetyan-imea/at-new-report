import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { CreateCollectionModalContent } from './CreateCollectionModalContent';
import { CollectionsContent } from './CollectionsContent';
import { CollectionsDataType } from './constants';
import { NoCollections } from './NoCollections';
import { Header } from './Header';

import { CardGridSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getCollectionsData } from '/src/services/collectionsService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const Collections = () => {
  const [openCreateCollectionModal, setOpenCreateCollectionModal] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [reloadPage, setReloadPage] = useState(false);
  const [collectionsData, setCollectionsData] = useState<CollectionsDataType | null>(null);

  const getCollections = async () => {
    setIsPageLoading(true);
    const searchValue = '';
    try {
      const { data } = await getCollectionsData(searchValue);
      setCollectionsData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getCollections();
      setIsPageLoading(false);
    })();
  }, []);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      await getCollections();
      setIsPageLoading(false);
      setReloadPage(false);
    })();
  }, [reloadPage]);

  return (
    <>
      <Box
        sx={{
          height: '100%',
          width: '100%',
        }}
      >
        {isPageLoading && !collectionsData ? (
          <CardGridSkeleton minCardWidth={330} imageHeight={160} count={6} />
        ) : (
          <Box sx={{ flexDirection: 'column', display: 'flex', height: '100%', width: '100%' }}>
            <Header setOpenCreateCollectionModal={setOpenCreateCollectionModal} />
            {collectionsData?.items.length ? (
              <CollectionsContent collectionsData={collectionsData} setReloadPage={setReloadPage} />
            ) : (
              <NoCollections setOpenCreateCollectionModal={setOpenCreateCollectionModal} />
            )}
          </Box>
        )}
      </Box>
      <CommonModal
        modalContent={
          <CreateCollectionModalContent
            setOpenCreateCollectionModal={setOpenCreateCollectionModal}
            setReloadPage={setReloadPage}
          />
        }
        setOpenModal={setOpenCreateCollectionModal}
        open={openCreateCollectionModal}
        width="588px"
        padding="0px"
      />
    </>
  );
};

export default Collections;
