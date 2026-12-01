import { StackSimpleIcon, StackIcon } from '@phosphor-icons/react';
import { Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';

export type PaymentOptionType = {
  best_value: boolean;
  price_cents: number;
  credits: number;
};

export type TiersType = {
  price_per_credit_cents: number;
  min_credits: number;
  max_credits: number;
}[];

export type LargeVolumeType = {
  min_credits: number;
  max_credits: number;
  tiers: TiersType;
  step: number;
};

export type PaymentOptionsDataType = {
  large_volume: LargeVolumeType;
  presets: PaymentOptionType[];
};

export type PaymentMethodType = {
  stripe_payment_method_id: string;
  is_default: boolean;
  created_at: string;
  card_type: string;
  exp_month: number;
  exp_year: number;
  last4: string;
  id: number;
};

export type BillingHistoryType = {
  payment_type: string;
  failure_reason: null;
  amount_cents: number;
  created_at: string;
  invoice_id: string;
  card_last4: string;
  card_type: string;
  status: string;
  id: number;
};

export type TradingPackageOptionsType = {
  artwork_limit: number;
  description: string;
  is_popular: boolean;
  price_cents: number;
  is_current: boolean;
  benefits: string[];
  name: string;
  id: number;
};

export const TradingPackageOptionsData = [
  {
    icon: (
      <Box
        sx={{
          transform: 'rotate(30deg)',
          mr: '4px',
          ml: '4px',
        }}
      >
        <Box
          sx={{
            bgcolor: NewColors().primary,
            transform: 'skewX(-30deg)',
            borderRadius: '1px',
            height: 11,
            width: 12,
          }}
        />
      </Box>
    ),
    color: NewColors().secondary,
    buttonColor: 'secondary',
  },
  {
    icon: <StackSimpleIcon color={NewColors().primary} weight="fill" size={22} />,
    color: NewColors().primary,
    buttonColor: 'primary',
  },
  {
    icon: <StackIcon color={NewColors().primary} weight="fill" size={22} />,
    color: NewColors().alternativeColor,
    buttonColor: 'success',
  },
];
