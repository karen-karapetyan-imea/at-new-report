import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { ModalContentContextProvider } from './StartValuationModalContent/ModalContent/ModalContentContext';
import { StartValuationModalContent } from './StartValuationModalContent';
import { ValuationsDataContent } from './ValuationsDataContent';
import { ValuationsDataType } from './constants';
import { NoValuations } from './NoValuations';
import { Header } from './Header';

import { CardGridSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getAllApprovedValuations } from '/src/services/artworksService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const Valuations = () => {
  const [openStartValuationModal, setOpenStartValuationModal] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [reloadPage, setReloadPage] = useState(false);
  const [valuationsData, setValuationsData] = useState<null | ValuationsDataType>(null);

  const getValuations = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getAllApprovedValuations();
      setValuationsData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getValuations();
      setIsPageLoading(false);
    })();
  }, []);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      await getValuations();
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
        {isPageLoading && !valuationsData ? (
          <CardGridSkeleton />
        ) : (
          <Box sx={{ flexDirection: 'column', display: 'flex', height: '100%', width: '100%' }}>
            <Header setOpenStartValuationModal={setOpenStartValuationModal} />
            {valuationsData?.items.length ? (
              <ValuationsDataContent valuationsData={valuationsData} />
            ) : (
              <NoValuations setOpenStartValuationModal={setOpenStartValuationModal} />
            )}
          </Box>
        )}
      </Box>
      <CommonModal
        modalContent={
          <ModalContentContextProvider>
            <StartValuationModalContent
              setOpenStartValuationModal={setOpenStartValuationModal}
              setReloadPage={setReloadPage}
            />
          </ModalContentContextProvider>
        }
        setOpenModal={setOpenStartValuationModal}
        open={openStartValuationModal}
        width="750px"
        padding="0px"
      />
    </>
  );
};

export default Valuations;
