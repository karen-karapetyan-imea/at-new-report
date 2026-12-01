import { SetStateAction, Dispatch } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { useModalContentContext } from './ModalContent/ModalContentContext';
import { getValidDocuments } from './constants';
import { ModalStepper } from './ModalStepper';
import { ModalContent } from './ModalContent';
import { ModalHeader } from './ModalHeader';
import { ModalFooter } from './ModalFooter';

import {
  uploadOwnershipDocument,
  getAllArtworks,
  startValuation,
  getAllArtists,
  saveImgFile,
} from '/src/services/artworksService';
import { getCountries } from '/src/services/onboardingService';

type Props = {
  setOpenStartValuationModal: Dispatch<SetStateAction<boolean>>;
  setReloadPage: Dispatch<SetStateAction<boolean>>;
};

export const StartValuationModalContent = ({ setOpenStartValuationModal, setReloadPage }: Props) => {
  const {
    setArtworksData,
    setArtistsData,
    valuationType,
    setIsLoading,
    artworksData,
    setCountries,
    artworkType,
    artistsData,
    step3Data,
    setStep,
    step,
  } = useModalContentContext();

  const leftButtonAction = () => {
    if (step === 1) {
      setOpenStartValuationModal(false);
      return;
    }

    setStep(step - 1);
  };

  const rightButtonAction = async () => {
    if (step === 1) {
      setStep(step + 1);
    }

    if (step === 2) {
      setIsLoading(true);
      if (artworkType === 'Existing') {
        if (artworksData) {
          setIsLoading(false);
          setStep(step + 1);
          return;
        }
        try {
          const { data } = await getAllArtworks({
            is_valuated: 'false',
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
      if (artworkType === 'New') {
        if (artistsData) {
          setIsLoading(false);
          setStep(step + 1);
          return;
        }
        try {
          const { data } = await getAllArtists({
            pageSize: 1000,
            page: 1,
          });
          const {
            data: { items },
          } = await getCountries();
          setCountries(items);

          setArtistsData(
            data.items.map((item: { name: string; id: string }) => {
              return { label: item.name, value: item.id };
            }),
          );
          setIsLoading(false);
          setStep(step + 1);
          return;
        } catch (error) {
          setIsLoading(false);
          console.error(error);
          toast.error('Fail');
        }
      }
      setStep(step + 1);
      return;
    }

    if (step === 3) {
      setStep(step + 1);
    }

    if (step === 4) {
      try {
        setIsLoading(true);
        await confirmAction();
        setIsLoading(false);
        setReloadPage(true);
        setOpenStartValuationModal(false);
      } catch (error) {
        setIsLoading(false);
        console.error(error);
        toast.error('Fail');
      }
    }
    return;
  };

  const handleUploadClick = async () => {
    const formData = new FormData();
    formData.append('title', step3Data.newArtwork.title);
    formData.append('artist_id', step3Data.newArtwork.artist);
    formData.append('main_image', step3Data.newArtwork.file);
    formData.append(
      'size',
      (step3Data.newArtwork.artworkHeight || 0) + ' X ' + (step3Data.newArtwork.artworkWidth || 0),
    );
    formData.append('size_unit', step3Data.newArtwork.unit);
    formData.append('year', `${step3Data.newArtwork?.year}`);
    formData.append('image_url', `${step3Data.newArtwork.imgURL}`);
    formData.append('artwork_location', step3Data.newArtwork.artworkLocation);
    formData.append('is_owned_by_user', step3Data.newArtwork.isOwnedByUser || 'false');
    formData.append('has_ownership_documents', step3Data.newArtwork.hasOwnership || 'false');
    try {
      const { data } = await saveImgFile(formData);
      if (step3Data.newArtwork.hasOwnership === 'true') {
        await Promise.all(
          getValidDocuments(step3Data.newArtwork.documents).map((item) => {
            const formData = new FormData();
            formData.append('file', item.file as File);
            formData.append('custom_document_type', item.custom_document_type);
            formData.append('document_type', item.document_type);

            return uploadOwnershipDocument({
              artworkId: data.id,
              payload: formData,
            });
          }),
        );
      }
      return data.id;
    } catch (error) {
      console.error(error);
    }
  };

  const confirmAction = async () => {
    const artworkId = artworkType === 'Existing' ? step3Data.existingArtwork.id : await handleUploadClick();

    await startValuation({ isBasic: valuationType === 'BASIC' ? true : false, id: artworkId as string });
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
