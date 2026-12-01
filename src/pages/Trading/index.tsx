import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { ModalContentContextProvider } from './StartTrackingModalContent/ModalContent/ModalContentContext';
import { StartTrackingModalContent } from './StartTrackingModalContent';
import { AllTrackingsHeader } from './AllTrackings/AllTrackingsHeader';
import { AllTrackings } from './AllTrackings';
import { NoTrackings } from './NoTrackings';

import { CardGridSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getTrackingsData } from '/src/services/trackingService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

export type TrackingDataType = {
  artworkImages: { imageUrl: string }[];
  trackingType: string;
  sessionName: string;
  createdAt: string;
  isActive: boolean;
  imageUrl: string;
  id: string;
};

const Trading = () => {
  const [reloadPage, setReloadPage] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [openStartTrackingModal, setOpenStartTrackingModal] = useState(false);
  const [trackingsData, setTrackingsData] = useState<[] | TrackingDataType[]>([]);

  const getTrackings = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getTrackingsData();
      setTrackingsData(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getTrackings();
      setIsPageLoading(false);
    })();
  }, []);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      await getTrackings();
      setIsPageLoading(false);
      setReloadPage(false);
    })();
  }, [reloadPage]);

  return (
    <>
      <Box sx={{ height: '100%', width: '100%' }}>
        {isPageLoading && !trackingsData.length ? (
          <CardGridSkeleton count={6} />
        ) : (
          <>
            <AllTrackingsHeader setOpenStartTrackingModal={setOpenStartTrackingModal} />
            {trackingsData.length ? (
              <AllTrackings trackingsData={trackingsData} setReloadPage={setReloadPage} />
            ) : (
              <NoTrackings setOpenStartTrackingModal={setOpenStartTrackingModal} />
            )}
          </>
        )}
      </Box>
      <CommonModal
        modalContent={
          <ModalContentContextProvider>
            <StartTrackingModalContent
              setOpenStartTrackingModal={setOpenStartTrackingModal}
              setReloadPage={setReloadPage}
            />
          </ModalContentContextProvider>
        }
        setOpenModal={setOpenStartTrackingModal}
        open={openStartTrackingModal}
        width="896px"
        padding="0"
      />
    </>
  );
};

export default Trading;
