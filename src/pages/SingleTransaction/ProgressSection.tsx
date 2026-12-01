import { CheckIcon, InfoIcon, XIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { VerificationProgressType } from '../VerificationsPage/constants';

import { DURATION, enterSx, cssEase, pulseSx, EASE } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { progress: VerificationProgressType[] };

export const ProgressSection = ({ progress }: Props) => {
  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground + 50,
        border: `1px solid #6b728038`,
        flexDirection: 'column',
        borderRadius: '10px',
        padding: '12px',
        display: 'flex',
        width: '100%',
        mt: '12px',
      }}
    >
      <Typography
        sx={{
          fontWeight: 500,
          mb: '16px',
        }}
      >
        Progress
      </Typography>
      {progress.map((item, index) => (
        <Box
          sx={{
            ...enterSx('fadeUp', { index }),
            minHeight: index === progress.length - 1 ? '48px' : '64px',
            position: 'relative',
            display: 'flex',
          }}
          key={index}
        >
          <Box
            sx={{
              justifyContent: 'center',
              position: 'relative',
              display: 'flex',
              width: '40px',
              flexShrink: 0,
            }}
          >
            {index !== progress.length - 1 && (
              <Box
                sx={{
                  animation: `arty-grow-y ${DURATION.bar}s ${cssEase(EASE.out)} ${0.1 + index * 0.08}s backwards`,
                  bgcolor: NewColors().borderColor,
                  transformOrigin: 'top center',
                  position: 'absolute',
                  marginLeft: '-0.5px',
                  width: '1px',
                  top: '28px',
                  left: '50%',
                  bottom: 0,
                }}
              />
            )}

            {item.status === 'completed' ? (
              <Box
                sx={{
                  border: `1px solid ${NewColors().alternativeColor + 50}`,
                  backgroundColor: NewColors().alternativeColor + 20,
                  color: NewColors().textSecondary,
                  justifyContent: 'center',
                  position: 'relative',
                  alignItems: 'center',
                  borderRadius: '50%',
                  fontSize: '16px',
                  display: 'flex',
                  fontWeight: 500,
                  height: '28px',
                  width: '28px',
                  zIndex: 1,
                }}
              >
                <CheckIcon color={NewColors().alternativeColor} weight="bold" size={18} />
              </Box>
            ) : item.status === 'pending' ? (
              <Box
                sx={{
                  border: `1px solid ${NewColors().borderColor}`,
                  backgroundColor: NewColors().borderColor + 30,
                  color: NewColors().textSecondary,
                  justifyContent: 'center',
                  position: 'relative',
                  alignItems: 'center',
                  borderRadius: '50%',
                  fontSize: '16px',
                  display: 'flex',
                  fontWeight: 500,
                  height: '28px',
                  width: '28px',
                  zIndex: 1,
                }}
              ></Box>
            ) : item.status === 'current' ? (
              <Box
                sx={{
                  ...pulseSx(NewColors().warning),
                  border: `1px solid ${NewColors().warning + 50}`,
                  backgroundColor: NewColors().warning + 20,
                  color: NewColors().warning,
                  justifyContent: 'center',
                  position: 'relative',
                  alignItems: 'center',
                  borderRadius: '50%',
                  fontSize: '16px',
                  display: 'flex',
                  fontWeight: 500,
                  height: '28px',
                  width: '28px',
                  zIndex: 1,
                }}
              >
                <InfoIcon color={NewColors().warning} weight="bold" size={18} />
              </Box>
            ) : item.status === 'failed' ? (
              <Box
                sx={{
                  border: `1px solid ${NewColors().invalid + 50}`,
                  backgroundColor: NewColors().invalid + 20,
                  color: NewColors().invalid,
                  justifyContent: 'center',
                  position: 'relative',
                  alignItems: 'center',
                  borderRadius: '50%',
                  fontSize: '16px',
                  display: 'flex',
                  fontWeight: 500,
                  height: '28px',
                  width: '28px',
                  zIndex: 1,
                }}
              >
                <XIcon color={NewColors().invalid} weight="bold" size={18} />
              </Box>
            ) : null}
          </Box>

          <Box
            sx={{
              minWidth: 0,
              pl: '12px',
              pt: '1px',
              flex: 1,
            }}
          >
            <Typography
              sx={{
                fontSize: '16px',
                fontWeight: 500,
              }}
            >
              {item.title}
            </Typography>

            <Typography
              sx={{
                color: NewColors().textSecondary,
                fontSize: '14px',
                fontWeight: 400,
                mt: '2px',
              }}
              component="div"
            >
              {item.createdAt && `${format(new Date(item.createdAt), 'dd MMM yyyy')}`}
              {item.description && item.createdAt && ' · '}
              {item.description}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};
