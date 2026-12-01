import {
  CardExpiryElement,
  CardNumberElement,
  CardCvcElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { SetStateAction, ChangeEvent, FormEvent, useState, Dispatch, useMemo } from 'react';
import { CircularProgress, Typography, TextField, Button, Box } from '@mui/material';
import AddCardIcon from '@mui/icons-material/AddCard';

import { PaymentMethodType } from '../constants';

import { addCard } from '/src/services/paymentService';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setPaymentMethod: Dispatch<SetStateAction<null | PaymentMethodType>>;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  buttonText: string;
};

const useOptions = () => {
  const options = useMemo(
    () => ({
      style: {
        base: {
          '::placeholder': {
            color: NewColors().textSecondary,
          },
          fontFamily: 'Inter, sans-serif',
          color: NewColors().textPrimary,
          fontWeight: '500',

          fontSize: '16px',
        },

        invalid: {
          color: NewColors().invalid,
        },
      },
    }),
    [],
  );

  return options;
};

const AttachCardForm = ({ setPaymentMethod, setOpenModal, buttonText }: Props) => {
  const stripe = useStripe();
  const elements = useElements();

  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleFullNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFullName((event.target as HTMLInputElement).value);
    handleChange();
  };

  const handleChange = () => {
    setError(undefined);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }
    if (!fullName.trim()) {
      setError('Cardholder Name is Required');
      return;
    }

    const cardElement = elements.getElement(CardNumberElement);
    if (!cardElement) {
      setError('Card element not found');
      return;
    }

    const { paymentMethod, error } = await stripe.createPaymentMethod({
      billing_details: { name: fullName },
      card: cardElement,
      type: 'card',
    });

    if (error) {
      if (error.code === 'incomplete_number') {
        setError('Card Number is Incomplete');
        return;
      }
      if (error.code === 'invalid_number') {
        setError('Card Number is Invalid');
        return;
      }

      if (error.code === 'incomplete_expiry') {
        setError('Expiration Date is Incomplete');
        return;
      }
      if (error.code === 'invalid_expiry_year_past' || error.code === 'invalid_expiry_month_past') {
        setError('Expiration Date is Invalid');
        return;
      }

      if (error.code === 'incomplete_cvc') {
        setError('CVC is Incomplete');
        return;
      }

      setError(error.message);
    } else {
      setIsLoading(true);
      await attachCardToCustomer(paymentMethod.id);
    }
  };

  const attachCardToCustomer = async (paymentMethodId: string) => {
    try {
      const { data } = await addCard(paymentMethodId);
      setPaymentMethod(data);
    } catch (error) {
      console.error(error);
    } finally {
      setOpenModal(false);
      setIsLoading(false);
    }
  };

  const options = useOptions();

  return (
    <Box>
      <Typography
        sx={{
          fontWeight: 600,
          mb: '8px',
        }}
      >
        Add Credit Card
      </Typography>
      <form onSubmit={handleSubmit}>
        <label>
          <span style={{ color: NewColors().textSecondary }} className="stripe_element_title">
            Card number
          </span>
          <CardNumberElement onChange={handleChange} options={options} />
        </label>
        <div style={{ display: 'flex', width: '100%', gap: '24px' }}>
          <label style={{ width: '50%' }}>
            <span style={{ color: NewColors().textSecondary }} className="stripe_element_title">
              Expiration date
            </span>
            <CardExpiryElement onChange={handleChange} options={options} />
          </label>
          <label style={{ width: '50%' }}>
            <span style={{ color: NewColors().textSecondary }} className="stripe_element_title">
              CVC
            </span>
            <CardCvcElement onChange={handleChange} options={options} />
          </label>
        </div>
        <label style={{ width: '100%' }}>
          <span style={{ color: NewColors().textSecondary }} className="stripe_element_title">
            Cardholder Name
          </span>
          <TextField
            sx={{
              width: '100%',
              mt: '5px',
            }}
            placeholder="Full Name On Card"
            onChange={handleFullNameChange}
            autoComplete="off"
            size="small"
          />
        </label>
        {error && (
          <div
            style={{
              color: `${NewColors().invalid}`,
              minHeight: '15px',
              fontSize: '10px',
            }}
          >
            {error}
          </div>
        )}
        <div style={{ justifyContent: 'flex-end', display: 'flex', width: '100%' }}>
          <Button
            endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <AddCardIcon />}
            disabled={!stripe || isLoading}
            sx={{ marginTop: '24px' }}
            variant="contained"
            color="primary"
            type="submit"
            size="small"
          >
            {buttonText}
          </Button>
        </div>
      </form>
    </Box>
  );
};

export default AttachCardForm;
