import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { IconButton, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { NewColors } from '/src/globalStyles/colors';

type Props = { status: string; id: string };

export const ActionCell = ({ status, id }: Props) => {
  const navigate = useNavigate();

  const handleOpenTransaction = () => {
    navigate(`/authentications/authentication/${id}`);
  };

  return (
    <Box
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
      }}
    >
      <IconButton onClick={handleOpenTransaction} disabled={status === 'PENDING'}>
        <VisibilityOutlinedIcon
          sx={{
            color: status === 'PENDING' ? NewColors().textSecondary + 40 : NewColors().textSecondary,
            fontSize: '18px',
          }}
        />
      </IconButton>
    </Box>
  );
};
