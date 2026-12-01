import {
  SelectChangeEvent,
  FormControlLabel,
  FormControl,
  Typography,
  RadioGroup,
  TextField,
  MenuItem,
  Select,
  Radio,
  Box,
} from '@mui/material';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { PickerValue } from '@mui/x-date-pickers/internals';
import { InfoIcon } from '@phosphor-icons/react';
import DoneIcon from '@mui/icons-material/Done';
import { ChangeEvent, ReactNode } from 'react';
import dayjs from 'dayjs';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { PaymentMethodOptions } from '/src/pages/VerificationsPage/constants';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const StartingTypeOptions = [
  {
    description: 'From your studio, an exhibition, your website or social media',
    icon: <HomeOutlinedIcon sx={{ fontSize: '18px' }} />,
    label: 'Directly to a buyer',
    value: 'DIRECT',
  },
  {
    description: 'A gallery, agent or online marketplace handled the sale',
    icon: <AccountBalanceOutlinedIcon sx={{ fontSize: '18px' }} />,
    label: 'Through a gallery or marketplace',
    value: 'GALLERY_OR_MARKETPLACE',
  },
];

type OptionsType = {
  description: string;
  icon: ReactNode;
  label: string;
  value: string;
};

const CurrencyDataOptions = [
  { label: 'USD', value: 'USD' },
  { label: 'EUR', value: 'EUR' },
  { label: 'GBP', value: 'GBP' },
  { label: 'CHF', value: 'CHF' },
  { label: 'AMD', value: 'AMD' },
  { label: 'AED', value: 'AED' },
];

export const TopPart = () => {
  const { isMobile } = useArtyContext();
  const { setStep2Errors, setStep2Data, step2Errors, step2Data } = useSingleVerificationContext();

  const validateField = (field: string, value: any) => {
    if (!value) {
      setStep2Errors((prev: any) => ({ ...prev, [field]: 'Required' }));
    } else {
      setStep2Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleChangeTrackingType = (value: string) => {
    setStep2Data({ ...step2Data, saleChannel: value });
    validateField('saleChannel', value);
  };

  const handleChangePrice = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      price: Number(event.target.value) < 0 ? 0 : event.target.value,
    });
    validateField('price', event.target.value);
  };

  const handleChangeCurrency = (event: SelectChangeEvent) => {
    setStep2Data({
      ...step2Data,
      currency: event.target.value,
    });
    validateField('currency', event.target.value);
  };

  const handleChangeSaleDate = (newValue: PickerValue) => {
    if (newValue === null) {
      setStep2Data({ ...step2Data, saleDate: null });
      validateField('saleDate', null);
      return;
    }

    if (dayjs(newValue as any).isValid()) {
      setStep2Data({ ...step2Data, saleDate: newValue });
      validateField('saleDate', newValue);
    }
  };

  const handleChangePaidInFull = (event: ChangeEvent<HTMLInputElement>) => {
    setStep2Data({
      ...step2Data,
      paidInFull: event.target.value,
    });
    validateField('paidInFull', event.target.value);
  };

  const handleChangePaymentMethod = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      paymentMethod: event.target.value,
    });
    validateField('paymentMethod', event.target.value);
  };

  return (
    <Box sx={{ borderBottom: `1px solid ${NewColors().borderColor}`, width: '100%', mt: '24px', pb: '24px' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 500,
        }}
      >
        How was it sold?
      </Typography>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '6px' : '12px',
          display: 'flex',
          mt: '12px',
        }}
      >
        {StartingTypeOptions.map((option: OptionsType) => {
          const isChosen = step2Data?.saleChannel === option.value;
          return (
            <Box
              sx={{
                '&:hover': {
                  boxShadow: `0px 0px 10px 0px ${NewColors().primary + 50}`,
                  border: `1px solid ${NewColors().primary}`,
                },
                backgroundColor: isChosen ? NewColors().primary + 20 : NewColors().mineBackground,
                border: isChosen ? `1px solid ${NewColors().primary}` : `1px solid #6b728038`,
                transition: 'box-shadow 0.3s,border 0.3s',
                cursor: isChosen ? 'default' : 'pointer',
                boxShadow: '0px 0px 10px 0px #6b728038',
                height: isMobile ? '64px' : '78px',
                width: isMobile ? '100%' : '50%',
                borderRadius: '16px',
                position: 'relative',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                gap: '16px',
              }}
              onClick={() => {
                handleChangeTrackingType(option.value);
              }}
              key={option.value}
            >
              <Box
                sx={{
                  width: isMobile ? '100%' : 'calc(100% - 50px)',
                  flexDirection: 'column',
                  display: 'flex',
                }}
              >
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                  <Box
                    sx={{
                      border: `1px solid ${isChosen ? NewColors().primary : NewColors().borderColor}`,
                      backgroundColor: isChosen ? NewColors().primary : 'transparent',
                      height: isMobile ? '18px' : '18px',
                      width: isMobile ? '18px' : '18px',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: '50%',
                      display: 'flex',
                    }}
                  >
                    {isChosen && <DoneIcon sx={{ fontSize: isMobile ? '14px' : '16px', color: 'white' }} />}
                  </Box>
                  {option.icon}
                  <Typography
                    sx={{
                      fontSize: isMobile ? 12 : 16,
                      userSelect: 'none',
                      fontWeight: 500,
                    }}
                  >
                    {option.label}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 12,
                    userSelect: 'none',
                    fontWeight: 400,
                    pl: '26px',
                  }}
                  color={NewColors().textSecondary}
                >
                  {option.description}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
      {step2Errors?.saleChannel && (
        <Box
          sx={{
            alignItems: 'center',
            width: 'max-content',
            display: 'flex',
            gap: '6px',
            mt: '6px',
          }}
        >
          <InfoIcon color={NewColors().invalid} size={14} />
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().invalid}
            component={'span'}
          >
            Choose how the artwork was sold.
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          mt: isMobile ? '8px' : '12px',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            flexDirection: 'column',
            display: 'flex',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Sale Price *
          </Typography>
          <Box
            sx={{
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
              gap: '8px',
            }}
          >
            <TextField
              sx={{ width: 'calc(100% - 110px)' }}
              value={step2Data?.price || ''}
              onChange={handleChangePrice}
              placeholder="0.00"
              autoComplete="off"
              type="number"
              size="medium"
            />
            <FormControl sx={{ height: '56px', width: '100px' }} size="medium">
              <Select
                value={step2Data?.currency || ''}
                onChange={handleChangeCurrency}
                sx={{ height: '56px' }}
              >
                {CurrencyDataOptions.map((option: { label: string; value: string }) => {
                  return (
                    <MenuItem
                      sx={{
                        fontSize: '14px',
                      }}
                      value={option.value}
                      key={option.value}
                    >
                      {option.label}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
              mt: '2px',
            }}
            color={NewColors().textSecondary}
          >
            {step2Data?.saleChannel === 'DIRECT'
              ? 'What the buyer paid for the artwork, after any discount. Leave out tax and shipping.'
              : 'The full price the buyer paid, before the gallery’s commission. Leave out tax and shipping'}
          </Typography>
          {(step2Errors?.price || step2Errors?.currency) && (
            <Box
              sx={{
                alignItems: 'center',
                width: 'max-content',
                display: 'flex',
                gap: '6px',
                mb: '0px',
              }}
            >
              <InfoIcon color={NewColors().invalid} size={14} />
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().invalid}
                component={'span'}
              >
                Enter the sale price.
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Date of sale *
          </Typography>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              sx={{ '& .MuiPickersInputBase-root': { height: '56px' }, height: '56px' }}
              value={step2Data?.saleDate || null}
              onChange={handleChangeSaleDate}
            />
          </LocalizationProvider>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
              mt: '2px',
            }}
            color={NewColors().textSecondary}
          >
            The date on the invoice or agreement.
          </Typography>
          {step2Errors?.saleDate && (
            <Box
              sx={{
                alignItems: 'center',
                width: 'max-content',
                display: 'flex',
                gap: '6px',
                mb: '0px',
              }}
            >
              <InfoIcon color={NewColors().invalid} size={14} />
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().invalid}
                component={'span'}
              >
                Enter the date of sale.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      {step2Data?.saleChannel === 'GALLERY_OR_MARKETPLACE' && (
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground,
            borderRadius: '10px',
            display: 'flex',
            padding: '12px',
            mt: '12px',
          }}
        >
          <InfoIcon color={NewColors().textSecondary} size={18} />{' '}
          <Typography
            sx={{
              width: 'calc(100% - 24px)',
              fontWeight: 400,
              fontSize: 14,
              ml: '6px',
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              component={'span'}
            >
              Example.{' '}
            </Typography>
            The buyer paid €4,800 and the gallery kept 50%, so you received €2,400. Enter €4,800.
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          mt: isMobile ? '8px' : '12px',
          alignItems: 'flex-start',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Has it been paid in full?
          </Typography>
          <Box
            sx={{
              flexDirection: 'column',
              display: 'flex',
              width: '100%',
            }}
          >
            <FormControl sx={{ width: '100%' }}>
              <RadioGroup
                sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', gap: '12px', mt: '2px' }}
                value={step2Data?.paidInFull || ''}
                onChange={handleChangePaidInFull}
                row
              >
                <FormControlLabel
                  sx={{ width: isMobile ? '100%' : 'calc(50% - 6px)', height: '56px' }}
                  label="Yes, paid in full"
                  control={<Radio />}
                  value="true"
                />
                <FormControlLabel
                  sx={{ width: isMobile ? '100%' : 'calc(50% - 6px)', height: '56px' }}
                  control={<Radio />}
                  label="Not yet"
                  value="false"
                />
              </RadioGroup>
            </FormControl>
            {step2Data?.paidInFull === 'false' && (
              <Box
                sx={{
                  alignItems: 'flex-start',
                  display: 'flex',
                  width: '100%',
                  gap: '6px',
                  mb: '8px',
                  mt: '4px',
                }}
              >
                <InfoIcon color={NewColors().invalid} size={14} />
                <Typography
                  sx={{
                    width: 'calc(100% - 16px)',
                    fontSize: 12,
                  }}
                  color={NewColors().invalid}
                  component={'span'}
                >
                  We can only verify sales that are paid in full. Save a draft now and send it once the
                  payment arrives.
                </Typography>
              </Box>
            )}
          </Box>
          {step2Errors?.paidInFull && (
            <Box
              sx={{
                alignItems: 'center',
                width: 'max-content',
                display: 'flex',
                gap: '6px',
                mt: '4px',
              }}
            >
              <InfoIcon color={NewColors().invalid} size={14} />
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().invalid}
                component={'span'}
              >
                Tell us whether the artwork has been paid for in full.
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ width: isMobile ? '100%' : '50%' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            How did the buyer pay?
          </Typography>

          <TextField
            slotProps={{
              select: {
                renderValue: (value) => {
                  if (!value || typeof value !== 'string') {
                    return <span style={{ color: NewColors().borderColor }}>Choose a payment method</span>;
                  }
                  const found = PaymentMethodOptions.find((o) => o.value === value);
                  return found?.label ?? value;
                },
                displayEmpty: true,
              },
            }}
            value={step2Data?.paymentMethod || ''}
            onChange={handleChangePaymentMethod}
            size="medium"
            fullWidth
            select
          >
            {PaymentMethodOptions.map((option: { label: string; value: string }) => {
              return (
                <MenuItem
                  sx={{
                    fontSize: '14px',
                  }}
                  value={option.value}
                  key={option.value}
                >
                  {option.label}
                </MenuItem>
              );
            })}
          </TextField>
          {step2Data?.paymentMethod === 'CASH' && (
            <Typography
              sx={{
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
              component={'span'}
            >
              For a cash sale, a receipt signed by the buyer can be your record of payment.
            </Typography>
          )}
          {step2Errors?.paymentMethod && (
            <Box
              sx={{
                alignItems: 'center',
                width: 'max-content',
                display: 'flex',
                gap: '6px',
                mt: '4px',
                mb: '6px',
              }}
            >
              <InfoIcon color={NewColors().invalid} size={14} />
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().invalid}
                component={'span'}
              >
                Choose how the buyer paid.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
