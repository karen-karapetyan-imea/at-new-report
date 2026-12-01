import { SetStateAction, Dispatch } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { useModalContentContext } from './ModalContent/ModalContentContext';
import { ModalStepper } from './ModalStepper';
import { ModalContent } from './ModalContent';
import { ModalHeader } from './ModalHeader';
import { ModalFooter } from './ModalFooter';

import { startAuthentication } from '/src/services/authenticationsService';

type Props = {
  setOpenNewAuthenticationModal: Dispatch<SetStateAction<boolean>>;
  setReloadPage: Dispatch<SetStateAction<boolean>>;
};

export const NewAuthenticationModalContent = ({ setOpenNewAuthenticationModal, setReloadPage }: Props) => {
  const { setIsLoading, step3Data, step1Data, step2Data, setStep, step } = useModalContentContext();

  const leftButtonAction = () => {
    if (step === 1) {
      setOpenNewAuthenticationModal(false);
      return;
    }

    setStep(step - 1);
  };

  const rightButtonAction = async () => {
    if (step === 1) {
      setStep(step + 1);
    }
    if (step === 2) {
      setStep(step + 1);
    }

    if (step === 3) {
      try {
        setIsLoading(true);
        const data = await handleStartAuthentication();
        if (step3Data?.service === 'AI_PRE_SCREEN') {
          window.location.href = data?.checkoutUrl as string;
          return;
        }
        setIsLoading(false);
        setStep(step + 1);
      } catch (error) {
        setIsLoading(false);
        console.error(error);
        toast.error('Fail');
      }
    }
    if (step === 4) {
      setReloadPage(true);
      setOpenNewAuthenticationModal(false);
    }
    return;
  };

  const handleStartAuthentication = async () => {
    const formData = new FormData();
    formData.append('artistName', step1Data.artistName);
    formData.append('artworkTitle', step1Data.artworkTitle);
    formData.append('medium', step1Data.medium);
    formData.append('year', step1Data.year);
    formData.append('purpose', step2Data.purpose);
    formData.append('service', step3Data.service);
    // @ts-ignore
    step1Data.images.forEach((image) => {
      formData.append('images', image.file);
    });
    try {
      const { data } = await startAuthentication(formData);
      return data;
    } catch (error) {
      console.error(error);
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
