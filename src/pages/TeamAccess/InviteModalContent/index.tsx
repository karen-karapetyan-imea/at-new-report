import {
  SelectChangeEvent,
  CircularProgress,
  Autocomplete,
  Typography,
  TextField,
  MenuItem,
  Button,
  Select,
  Switch,
  Chip,
  Box,
} from '@mui/material';
import { PaperPlaneRightIcon } from '@phosphor-icons/react';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

import { sendInvitation } from '/src/services/workspacesService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { stringCapitalize } from '/src/utils';

type Props = {
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const InviteModalContent = ({ setReloadPage, setOpenModal }: Props) => {
  const [emails, setEmails] = useState<string[]>([]);
  const [role, setRole] = useState('');
  const [creditAccess, setCreditAccess] = useState('');
  const [creditLimit, setCreditLimit] = useState(85);
  const [liveTrackingEnabled, setLiveTrackingEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [inputValue, setInputValue] = useState('');

  const addEmailFromInput = () => {
    const email = inputValue.trim();
    if (!email) return;
    if (!emails.includes(email)) {
      setEmails((prev) => [...prev, email]);
    }
    setInputValue('');
  };

  const { isMobile } = useArtyContext();

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleChangeRole = (event: SelectChangeEvent) => {
    if (event.target.value === 'viewer') {
      setCreditAccess('disabled');
      setLiveTrackingEnabled(false);
    }
    setRole(event.target.value);
  };

  const handleChangeCreditAccess = (event: SelectChangeEvent) => {
    setCreditAccess(event.target.value);
  };

  const handleChangeCreditLimit = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCreditLimit(
      Number(event.target.value) < 85
        ? 85
        : Number(event.target.value) > 25000
          ? 25000
          : Number(event.target.value),
    );
  };

  const handleChangeLiveTracking = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLiveTrackingEnabled(event.target.checked);
  };

  const handleSendInvitation = async () => {
    setIsLoading(true);
    try {
      await sendInvitation({
        liveTrackingEnabled,
        creditAccess,
        creditLimit,
        emails,
        role,
      });
      setIsLoading(false);
      setReloadPage(true);
      setOpenModal(false);
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      toast.error('Fail');
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 16 : 18,
                fontWeight: 600,
              }}
            >
              Invite Team Member
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              They'll get an email invitation and appear as pending until they accept.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
            pb: '8px',
          }}
          color={NewColors().textSecondary}
        >
          Email Address
        </Typography>
        <Autocomplete
          renderValue={(value, getItemProps) =>
            value.map((option, index) => (
              <Chip
                label={option}
                {...getItemProps({ index })}
                key={`${option}-${index}`}
                sx={{ height: '26px' }}
              />
            ))
          }
          renderInput={(params) => (
            <TextField {...params} placeholder="Type email and press Enter" sx={{ height: '40px' }} />
          )}
          sx={{
            '& .MuiInputBase-root': {
              padding: '0px',
            },
          }}
          onInputChange={(_, newInputValue) => {
            setInputValue(newInputValue);
          }}
          onChange={(_, newValue) => {
            setEmails(newValue);
          }}
          onBlur={addEmailFromInput}
          inputValue={inputValue}
          value={emails}
          options={[]}
          multiple
          freeSolo
        />

        <Box
          sx={{
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? '0px' : '12px',
            display: 'flex',
            mt: '12px',
          }}
        >
          <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                pb: '8px',
              }}
              color={NewColors().textSecondary}
            >
              Role
            </Typography>

            <Select onChange={handleChangeRole} sx={{ mb: '12px' }} variant="outlined" value={role} fullWidth>
              {['administrator', 'manager', 'viewer'].map((option) => {
                return (
                  <MenuItem
                    sx={{
                      fontSize: '14px',
                    }}
                    value={option}
                    key={option}
                  >
                    {stringCapitalize(option)}
                  </MenuItem>
                );
              })}
            </Select>
          </Box>

          <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                pb: '8px',
              }}
              color={NewColors().textSecondary}
            >
              Credit Access
            </Typography>

            <Select
              onChange={handleChangeCreditAccess}
              disabled={role === 'viewer'}
              value={creditAccess}
              sx={{ mb: '12px' }}
              variant="outlined"
              fullWidth
            >
              {['unlimited', 'limited', 'disabled'].map((option) => {
                return (
                  <MenuItem
                    sx={{
                      fontSize: '14px',
                    }}
                    value={option}
                    key={option}
                  >
                    {stringCapitalize(option)}
                  </MenuItem>
                );
              })}
            </Select>
          </Box>
        </Box>

        {creditAccess === 'limited' && (
          <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                pb: '8px',
              }}
              color={NewColors().textSecondary}
            >
              Credit Limit (billing period)
            </Typography>

            <TextField
              sx={{
                width: '100%',
                mb: '12px',
              }}
              placeholder="Credit Limit (billing period)"
              onChange={handleChangeCreditLimit}
              disabled={role === 'viewer'}
              value={creditLimit}
              autoComplete="off"
              type="number"
              size="small"
            />
          </Box>
        )}
        <Box sx={{ ...BoxShadowStyles, width: 'max-content', padding: '12px' }}>
          <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', gap: '24px' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Live Tracking
            </Typography>
            <Switch
              slotProps={{ input: { 'aria-label': 'controlled' } }}
              onChange={handleChangeLiveTracking}
              checked={liveTrackingEnabled}
              disabled={role === 'viewer'}
            />
          </Box>
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            See their activity in real time.
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          borderTop: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Button
          onClick={handleCloseModal}
          disabled={isLoading}
          variant="contained"
          color="secondary"
          size="small"
        >
          Cancel
        </Button>
        <Button
          startIcon={
            isLoading ? (
              <CircularProgress color="inherit" size={18} />
            ) : (
              <PaperPlaneRightIcon weight="bold" size={16} />
            )
          }
          disabled={isLoading || !role || !creditAccess || !emails.length}
          onClick={handleSendInvitation}
          variant="contained"
          size="small"
        >
          Send Invitation
        </Button>
      </Box>
    </Box>
  );
};
