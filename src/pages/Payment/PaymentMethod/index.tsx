import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { SetStateAction, Dispatch, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';
import { CreditCardIcon } from '@phosphor-icons/react';
import { Elements } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

import { PaymentMethodType } from '../constants';
import AttachCardForm from './AttachCardForm';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { removeCard } from '/src/services/paymentService';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { getStripe } from '/src/utils';

type Props = {
  setPaymentMethod: Dispatch<SetStateAction<null | PaymentMethodType>>;
  paymentMethod: null | PaymentMethodType;
};

export const PaymentMethod = ({ setPaymentMethod, paymentMethod }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenDialog, setIsOpenDialog] = useState(false);

  const { isMobile } = useArtyContext();

  const handleRemoveCard = async () => {
    setIsLoading(true);
    try {
      await removeCard(paymentMethod!.id);
      toast.success('Success');
      setPaymentMethod(null);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
    } finally {
      setIsLoading(false);
      setIsOpenDialog(false);
    }
  };

  const handleOpenDialog = () => {
    setIsOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setIsOpenDialog(false);
  };

  const handleOpenCardModal = () => {
    setOpenModal(true);
  };

  return (
    <>
      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box sx={{ width: 'calc(100% - 24px)', flexDirection: 'column', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
          >
            Payment Method
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
            }}
            color={NewColors().textSecondary}
          >
            Credit Card Management
          </Typography>
        </Box>

        <Box
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: '12px',
            display: 'flex',
            width: '100%',
            mt: '12px',
          }}
        >
          <Box sx={{ gap: isMobile ? '6px' : '12px', alignItems: 'center', display: 'flex' }}>
            <Box
              sx={{
                backgroundColor: NewColors().borderColor,
                height: isMobile ? '36px' : '48px',
                width: isMobile ? '36px' : '48px',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '50%',
                display: 'flex',
              }}
            >
              <CreditCardIcon color={NewColors().textSecondary} size={isMobile ? 18 : 20} weight="bold" />
            </Box>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 16,
                fontWeight: 500,
              }}
              color={NewColors().textSecondary}
            >
              {paymentMethod?.last4 ? `****${paymentMethod!.last4}` : 'NO CARD ON FILE'}
            </Typography>
          </Box>
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
            {paymentMethod?.last4 ? (
              <Button
                startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
                onClick={handleOpenDialog}
                variant="contained"
                color="error"
                size="small"
              >
                Delete
              </Button>
            ) : (
              <Button
                startIcon={<AddOutlinedIcon fontSize="small" />}
                onClick={handleOpenCardModal}
                variant="contained"
                size="small"
              >
                Add Credit Card
              </Button>
            )}
          </Box>
        </Box>
      </Box>

      <CommonDialog
        dialogContent="Are you sure you want to delete your card?"
        confirmText={isMobile ? 'Remove' : 'Yes, Remove'}
        confirmIcon={<DeleteOutlineOutlinedIcon />}
        handleCloseDialog={handleCloseDialog}
        confirmAction={handleRemoveCard}
        isOpenDialog={isOpenDialog}
        dialogTitle="Remove Card"
        isLoading={isLoading}
        buttonColor="error"
        cancelText="Cancel"
      />
      <CommonModal
        modalContent={
          <Elements stripe={getStripe()}>
            <AttachCardForm
              setPaymentMethod={setPaymentMethod}
              setOpenModal={setOpenModal}
              buttonText="Add Card"
            />
          </Elements>
        }
        setOpenModal={setOpenModal}
        open={openModal}
        width="450px"
      />
    </>
  );
};
