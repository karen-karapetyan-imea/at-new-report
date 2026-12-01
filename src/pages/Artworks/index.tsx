import { useEffect, useState, useRef } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { NoArtworksPage } from './NoArtworksPage';
import { UploadArtWork } from './UploadArtWork';
import { ArtworksTable } from './ArtworksTable';
import { PageHeader } from './PageHeader';

import { TableSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getAllArtworks } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const Artworks = () => {
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [reloadPage, setReloadPage] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [page, setPage] = useState(1);

  const { setArtworksData, artworksData } = useArtyContext();

  const tableBodyRef = useRef(null);

  const getArtworks = async (currentPage = 1) => {
    // @ts-ignore
    const rowCount = Math.floor((tableBodyRef.current?.clientHeight - 141) / 70);

    if (currentPage === 0) {
      return;
    }
    try {
      setIsTableLoading(true);
      const { data } = await getAllArtworks({
        pageSize: rowCount,
        page: currentPage,
      });
      setArtworksData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsTableLoading(false);
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    getArtworks(page);
  }, [page]);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      getArtworks(page);
      setReloadPage(false);
    })();
  }, [reloadPage]);

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', height: '100%', width: '100%' }} ref={tableBodyRef}>
      {isPageLoading ? (
        <TableSkeleton />
      ) : (
        <>
          <PageHeader setOpenModal={setOpenModal} />
          <Box
            sx={{
              height: 'calc(100% - 57px)',
              flexDirection: 'column',
              padding: '0 12px',
              display: 'flex',
              width: '100%',
            }}
          >
            {(!artworksData || !artworksData.items.length) && !isTableLoading ? (
              <NoArtworksPage setOpenModal={setOpenModal} />
            ) : (
              <ArtworksTable isTableLoading={isTableLoading} setPage={setPage} page={page} />
            )}
          </Box>
        </>
      )}
      <CommonModal
        modalContent={<UploadArtWork setReloadPage={setReloadPage} setOpenModal={setOpenModal} />}
        setOpenModal={setOpenModal}
        open={openModal}
        width="1000px"
        padding="0px"
      />
    </Box>
  );
};

export default Artworks;
