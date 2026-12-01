import { Typography, TextField, Box } from '@mui/material';

import { useModalContentContext } from './ModalContentContext';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const Step1 = () => {
  const { setTrackingName, setInvalidName, trackingName, invalidName } = useModalContentContext();
  const { isMobile } = useArtyContext();

  const handleChangeTrackingName = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (invalidName) {
      setInvalidName(false);
    }
    setTrackingName(event.target.value);
  };

  const handleClickQuickExample = (value: string) => {
    setTrackingName(value);
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 16,
        }}
      >
        Tracking Session Name
      </Typography>
      <TextField
        sx={{
          mt: isMobile ? '8px' : '12px',
          mb: '4px',
        }}
        placeholder="e.g., High Value Collection Tracker, Pablo Picasso Watch..."
        onChange={handleChangeTrackingName}
        value={trackingName}
        autoComplete="off"
        size="small"
      />
      <Typography
        sx={{
          fontWeight: 400,
          fontSize: 10,
        }}
        color={invalidName ? NewColors().invalid : NewColors().textSecondary}
      >
        {invalidName
          ? 'The name must be unique'
          : 'Choose a descriptive name to identify this tracking session'}
      </Typography>

      <Typography
        sx={{
          mt: isMobile ? '12px' : '24px',
          fontSize: isMobile ? 12 : 12,
          fontWeight: 500,
          mb: '8px',
        }}
        color={NewColors().textSecondary}
      >
        QUICK EXAMPLES:
      </Typography>
      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '8px' : '12px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box
          sx={{
            '&:hover': {
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              color: NewColors().textPrimary,
            },
            transition: 'border 0.3s,background-color 0.3s,color 0.3s',
            border: `1px solid ${NewColors().borderColor}`,
            backgroundColor: NewColors().cardBackground,
            width: isMobile ? '100%' : '50%',
            color: NewColors().textSecondary,
            borderRadius: '10px',
            padding: '8px 16px',
            cursor: 'pointer',
            height: '38px',
          }}
          onClick={() => handleClickQuickExample('Golden Gates Collection')}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              color: 'inherit',
              fontWeight: 400,
            }}
          >
            Golden Gates Collection
          </Typography>
        </Box>

        <Box
          sx={{
            '&:hover': {
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              color: NewColors().textPrimary,
            },
            transition: 'border 0.3s,background-color 0.3s,color 0.3s',
            border: `1px solid ${NewColors().borderColor}`,
            backgroundColor: NewColors().cardBackground,
            width: isMobile ? '100%' : '50%',
            color: NewColors().textSecondary,
            borderRadius: '10px',
            padding: '8px 16px',
            cursor: 'pointer',
            height: '38px',
          }}
          onClick={() => handleClickQuickExample('Contemporary Art Watch')}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              color: 'inherit',
              fontWeight: 400,
            }}
          >
            Contemporary Art Watch
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          display: 'flex',
          width: '100%',
          gap: '12px',
          mt: '12px',
        }}
      >
        <Box
          sx={{
            '&:hover': {
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              color: NewColors().textPrimary,
            },
            transition: 'border 0.3s,background-color 0.3s,color 0.3s',
            border: `1px solid ${NewColors().borderColor}`,
            backgroundColor: NewColors().cardBackground,
            width: isMobile ? '100%' : '50%',
            color: NewColors().textSecondary,
            borderRadius: '10px',
            padding: '8px 16px',
            cursor: 'pointer',
            height: '38px',
          }}
          onClick={() => handleClickQuickExample('High Priority Artworks')}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              color: 'inherit',
              fontWeight: 400,
            }}
          >
            High Priority Artworks
          </Typography>
        </Box>

        <Box
          sx={{
            '&:hover': {
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              color: NewColors().textPrimary,
            },
            transition: 'border 0.3s,background-color 0.3s,color 0.3s',
            border: `1px solid ${NewColors().borderColor}`,
            backgroundColor: NewColors().cardBackground,
            width: isMobile ? '100%' : '50%',
            color: NewColors().textSecondary,
            borderRadius: '10px',
            padding: '8px 16px',
            cursor: 'pointer',
            height: '38px',
          }}
          onClick={() => handleClickQuickExample('Investment Opportunities')}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              color: 'inherit',
              fontWeight: 400,
            }}
          >
            Investment Opportunities
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
