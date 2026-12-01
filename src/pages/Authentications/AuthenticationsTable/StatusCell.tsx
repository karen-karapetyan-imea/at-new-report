import { CheckCircleIcon, XCircleIcon, ClockIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { ReactElement } from 'react';

import { enterSx, pulseSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { status: string };

type StatusData = {
  icon: ReactElement;
  field: string;
  color: string;
  text: string;
};

const dataToArray: StatusData[] = [
  {
    icon: <CheckCircleIcon color={NewColors().alternativeColor} size={14} />,
    color: NewColors().alternativeColor,
    field: 'APPROVED',
    text: 'Approved',
  },
  {
    icon: <InfoIcon color={NewColors().primary} size={14} />,
    color: NewColors().primary,
    field: 'PENDING_PAYMENT',
    text: 'Pending Payment',
  },
  {
    icon: <ClockIcon color={'#00d3f3'} size={14} />,
    field: 'UNDER_REVIEW',
    text: 'Under Review',
    color: '#00d3f3',
  },
  {
    icon: <ClockIcon color={NewColors().textSecondary} size={14} />,
    color: NewColors().textSecondary,
    field: 'PENDING',
    text: 'Pending',
  },
  {
    icon: <XCircleIcon color={NewColors().invalid} size={14} />,
    color: NewColors().invalid,
    field: 'REJECTED',
    text: 'Rejected',
  },
];

export const StatusCell = ({ status }: Props) => {
  const fundedData = dataToArray.find((item) => item.field === status);

  return (
    <Box
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box
        sx={{
          ...enterSx('scaleIn'),
          // @ts-ignore
          backgroundColor: `${fundedData?.color + 20}`,
          alignItems: 'center',
          borderRadius: '10px',
          padding: '4px 8px',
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
