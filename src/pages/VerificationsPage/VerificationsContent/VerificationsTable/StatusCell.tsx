import {
  PencilSimpleLineIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  InfoIcon,
} from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { enterSx, pulseSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { status: string };

const dataToArray = [
  {
    icon: <InfoIcon color={NewColors().primary} size={16} />,
    color: NewColors().primary,
    field: 'PAYMENT_REQUIRED',
    text: 'Action needed',
  },
  {
    icon: <CheckCircleIcon color={NewColors().alternativeColor} size={16} />,
    color: NewColors().alternativeColor,
    field: 'VERIFIED',
    text: 'Verified',
  },
  {
    icon: <ClockIcon color={'#00d3f3'} size={16} />,
    field: 'UNDER_REVIEW',
    text: 'In review',
    color: '#00d3f3',
  },
  {
    icon: <InfoIcon color={NewColors().primary} size={16} />,
    color: NewColors().primary,
    field: 'NEEDS_ATTENTION',
    text: 'Action needed',
  },
  {
    icon: <XCircleIcon color={NewColors().invalid} size={16} />,
    color: NewColors().invalid,
    text: 'Not verified',
    field: 'REJECTED',
  },
  {
    icon: <PencilSimpleLineIcon color={NewColors().textSecondary} size={16} />,
    color: NewColors().textSecondary,
    field: 'DRAFT',
    text: 'Draft',
  },
];

export const StatusCell = ({ status }: Props) => {
  const fundedData = dataToArray.find((item) => item.field === status);

  return (
    <Box
      sx={{
        alignItems: 'center',
        display: 'flex',
      }}
    >
      <Box
        sx={{
          ...enterSx('scaleIn'),
          // @ts-ignore
          border: `1px solid ${fundedData?.color + 30}`,
          // @ts-ignore
          backgroundColor: `${fundedData?.color + 20}`,
          alignItems: 'center',
          borderRadius: '10px',
          padding: '4px 12px',
          display: 'flex',
          gap: '8px',
        }}
      >
        <Box
          sx={{
            ...(status === 'UNDER_REVIEW' ? pulseSx('#00d3f3') : {}),
            borderRadius: '50%',
            display: 'flex',
          }}
        >
          {fundedData?.icon}
        </Box>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 12,
          }}
          color={fundedData?.color}
        >
          {fundedData?.text}
        </Typography>
      </Box>
    </Box>
  );
};
