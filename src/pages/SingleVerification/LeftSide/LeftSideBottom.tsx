import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { ArrowRightIcon, CaretLeftIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

import {
  uploadVerificationDocuments,
  uploadVerificationPhotos,
  patchAboutArtworkData,
  createVerification,
  submitVerification,
  patchReviewData,
  patchSaleData,
} from '/src/services/verificationService';
import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const LeftSideBottom = () => {
  const [isLoading, setIsLoading] = useState(false);

  const { isMobile } = useArtyContext();

  const {
    setSubmitVerificationData,
    setStep1Errors,
    setStep2Errors,
    setStep3Errors,
    setStep4Errors,
    setActiveStep,
    activeStep,
    canConfirm,
    step1Data,
    step2Data,
    step3Data,
    step4Data,
  } = useSingleVerificationContext();

  const navigate = useNavigate();

  const handleGoToVerifications = () => {
    navigate('/verifications');
  };

  const handleGoToNextStep = async () => {
    if (activeStep === 1) {
      const aboutArtwork = step1Data?.aboutArtwork;
      const images = step1Data?.images;
      const newErrors: any = {};

      if (!images || images.length === 0) {
        newErrors.images = 'Please upload at least one artwork photo';
      }

      const requiredFields = ['title', 'artistName', 'creationYear', 'medium', 'height', 'width', 'sizeUnit'];
      requiredFields.forEach((field) => {
        if (!aboutArtwork?.[field]) {
          newErrors[field] = 'Required';
        }
      });

      if (Object.keys(newErrors).length > 0) {
        setStep1Errors(newErrors);
        return;
      }

      setStep1Errors({});
      setActiveStep(activeStep + 1);
      return;
    }

    if (activeStep === 2) {
      const newErrors: any = {};

      const topPartRequiredFields = [
        'saleChannel',
        'price',
        'currency',
        'saleDate',
        'paidInFull',
        'paymentMethod',
      ];
      topPartRequiredFields.forEach((field) => {
        if (!step2Data?.[field]) {
          newErrors[field] = 'Required';
        }
      });

      if (step2Data?.saleChannel === 'DIRECT') {
        if (!step2Data?.aboutBuyer?.buyerFullName) {
          newErrors.buyerFullName = 'Required';
        }
        if (!step2Data?.aboutBuyer?.buyerCountry) {
          newErrors.buyerCountry = 'Required';
        }
        if (!step2Data?.aboutBuyer?.buyerEmail && !step2Data?.aboutBuyer?.buyerPhone) {
          newErrors.buyerEmailOrBuyerPhone = 'Required';
        }
      } else if (step2Data?.saleChannel === 'GALLERY_OR_MARKETPLACE') {
        if (!step2Data?.aboutGallery?.galleryName) {
          newErrors.galleryName = 'Required';
        }
        if (!step2Data?.aboutGallery?.galleryCountry) {
          newErrors.galleryCountry = 'Required';
        }
      }

      if (Object.keys(newErrors).length > 0) {
        setStep2Errors(newErrors);
        return;
      }

      setStep2Errors({});
      setActiveStep(activeStep + 1);
      return;
    }

    if (activeStep === 3) {
      const newErrors: any = {};

      const hasSaleRecordFile = step3Data?.saleRecord?.file;
      const hasPaymentRecordFile = step3Data?.paymentRecord?.file;

      if (!hasSaleRecordFile && !hasPaymentRecordFile) {
        newErrors.saleRecordOrPaymentRecord = 'Required';
      }

      if (hasSaleRecordFile && !step3Data?.saleRecord?.saleDocumentType) {
        newErrors.saleDocumentType = 'Required';
      }

      if (hasPaymentRecordFile && !step3Data?.paymentRecord?.paymentDocumentType) {
        newErrors.paymentDocumentType = 'Required';
      }

      if (Object.keys(newErrors).length > 0) {
        setStep3Errors(newErrors);
        return;
      }

      setStep3Errors({});
      setActiveStep(activeStep + 1);
      return;
    }
    if (!canConfirm) {
      setStep4Errors({ canConfirm: 'Required' });
      return;
    }

    try {
      setIsLoading(true);

      const { data } = await createVerification();

      await patchAboutArtworkData({
        payload: { ...step1Data?.aboutArtwork, ...step1Data?.artworkIdentification },
        verificationId: data.id,
      });

      const formData = new FormData();
      formData.append('main', step1Data?.images[0]?.file);
      formData.append('mainS3', '');
      // @ts-ignore
      // step1Data.images.forEach((image) => {
      //   formData.append('imagesToDelete', image.file);
      // });
      step1Data?.images.forEach((image) => {
        formData.append('photos', image.file);
      });
      // step1Data.images.forEach((image) => {
      //   formData.append('photosS3', image.file);
      // });

      await uploadVerificationPhotos({ verificationId: data.id, payload: formData });

      await patchSaleData({
        payload: { ...step2Data, ...step2Data?.aboutBuyer, ...step2Data?.aboutGallery },
        verificationId: data.id,
      });

      const formDocumentsData = new FormData();
      formDocumentsData.append('saleRecord', step3Data?.saleRecord?.file || '');
      formDocumentsData.append('saleDocumentType', step3Data?.saleRecord?.saleDocumentType || '');
      // formDocumentsData.append('saleRecordS3', step3Data?.saleRecord?.saleDocumentType);

      formDocumentsData.append('paymentRecord', step3Data?.paymentRecord?.file || '');
      formDocumentsData.append('paymentDocumentType', step3Data?.paymentRecord?.paymentDocumentType || '');
      // formDocumentsData.append('paymentRecordS3', step3Data?.paymentRecord?.paymentDocumentType);
      if (step3Data?.other) {
        step3Data?.other.forEach((file: File) => {
          formDocumentsData.append('other', file);
        });
      }
      // formDocumentsData.append('documentsToDelete', '');
      formDocumentsData.append('supportingNote', step3Data?.supportingNote || '');

      await uploadVerificationDocuments({ payload: formDocumentsData, verificationId: data.id });

      await patchReviewData({
        verificationId: data.id,
        payload: step4Data,
      });
      const { data: verificationData } = await submitVerification(data.id);
      setSubmitVerificationData(verificationData);

      setIsLoading(false);
      setActiveStep(activeStep + 1);
      return;
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      toast.error('Fail');
    }
  };

  const handleBack = () => {
    if (isLoading) {
      return;
    }

    if (activeStep === 1) {
      handleGoToVerifications();
      return;
    }
    setActiveStep(activeStep - 1);
  };

  return (
    <Box
      sx={{
        borderTop: `1px solid ${NewColors().borderColor}`,
        justifyContent: 'space-between',
        pr: isMobile ? '8px' : '',
        display: 'flex',
        width: '100%',
        pt: '12px',
      }}
    >
      <Box
        sx={{
          '&:hover': { backgroundColor: NewColors().cardBackground },
          transition: 'background-color 0.3s ease',
          padding: '4px 12px 4px 8px',
          width: 'max-content',
          alignItems: 'center',
          borderRadius: '8px',
          cursor: 'pointer',
          display: 'flex',
          gap: '4px',
        }}
        onClick={handleBack}
      >
        <CaretLeftIcon color={NewColors().textSecondary} size={18} />

        <Typography
          sx={{
            fontSize: 16,
          }}
          color={NewColors().textSecondary}
          component={'span'}
        >
          {activeStep === 1 ? 'Close' : 'Back'}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: '12px' }}>
        {/* <Button
          // onClick={handleClose}
          // disabled={isLoading}
          startIcon={<FloppyDiskIcon weight="bold" size={16} />}
          variant="contained"
          color="secondary"
          size="small"
        >
          Save draft
        </Button> */}
        <Button
          endIcon={
            isLoading ? (
              <CircularProgress color="inherit" size={18} />
            ) : (
              <ArrowRightIcon weight="bold" size={16} />
            )
          }
          disabled={isLoading || step2Data?.paidInFull === 'false'}
          onClick={handleGoToNextStep}
          variant="contained"
          size="small"
        >
          Continue
        </Button>
      </Box>
    </Box>
  );
};
