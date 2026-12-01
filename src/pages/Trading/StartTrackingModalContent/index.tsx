import { SetStateAction, Dispatch } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { useModalContentContext } from './ModalContent/ModalContentContext';
import { ModalStepper } from './ModalStepper';
import { ModalContent } from './ModalContent';
import { ModalHeader } from './ModalHeader';
import { ModalFooter } from './ModalFooter';

import { isValidNameCheck, createTracking } from '/src/services/trackingService';
import { getCollectionsData } from '/src/services/collectionsService';
import { getAllArtworks } from '/src/services/artworksService';

type Props = {
  setOpenStartTrackingModal: Dispatch<SetStateAction<boolean>>;
  setReloadPage: Dispatch<SetStateAction<boolean>>;
};

export const StartTrackingModalContent = ({ setOpenStartTrackingModal, setReloadPage }: Props) => {
  const {
    selectedCollectionId,
    setCollectionsData,
    selectedArtworkId,
    setArtworksData,
    collectionsData,
    setInvalidName,
    trackingName,
    setIsLoading,
    trackingType,
    artworksData,
    setStep,
    step,
  } = useModalContentContext();

  const leftButtonAction = () => {
    if (step === 1) {
      setOpenStartTrackingModal(false);
      return;
    }

    setStep(step - 1);
  };

  const rightButtonAction = async () => {
    if (step === 1) {
      setIsLoading(true);
      try {
        const { data } = await isValidNameCheck(trackingName);
        if (data) {
          setIsLoading(false);
          setStep(step + 1);
          return;
        }
        setIsLoading(false);
        setInvalidName(true);
        return;
      } catch (error) {
        setIsLoading(false);
        console.error(error);
        toast.error('Fail');
      }
    }

    if (step === 2) {
      setIsLoading(true);
      if (trackingType === 'ARTWORK') {
        if (artworksData) {
          setIsLoading(false);
          setStep(step + 1);
          return;
        }
        try {
          const { data } = await getAllArtworks({
            is_valuated: 'true',
            pageSize: 150,
            page: 1,
          });
          setArtworksData(data);
          setIsLoading(false);
          setStep(step + 1);
          return;
        } catch (error) {
          setIsLoading(false);
          console.error(error);
          toast.error('Fail');
        }
      }
      if (trackingType === 'COLLECTION') {
        if (collectionsData) {
          setIsLoading(false);
          setStep(step + 1);
          return;
        }
        try {
          const { data } = await getCollectionsData();
          setCollectionsData(data);
          setIsLoading(false);
          setStep(step + 1);
          return;
        } catch (error) {
          setIsLoading(false);
          console.error(error);
          toast.error('Fail');
        }
      }
    }

    if (step === 3) {
      setStep(step + 1);
    }

    if (step === 4) {
      try {
        await createTracking({
          collectionId: selectedCollectionId,
          artworkId: selectedArtworkId,
          sessionName: trackingName,
          trackingType,
        });
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        console.error(error);
        toast.error('Fail');
      }
      setOpenStartTrackingModal(false);
      setReloadPage(true);
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <ModalHeader step={step} />
      <ModalStepper step={step} />
      <ModalContent />
      <ModalFooter rightButtonAction={rightButtonAction} leftButtonAction={leftButtonAction} />
    </Box>
  );
};
