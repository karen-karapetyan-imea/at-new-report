import { CircularProgress, Typography, TextField, Button, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { addArtistPost } from '/src/services/artworksService';

type Props = {
  setArtistsData: React.Dispatch<
    React.SetStateAction<
      | []
      | {
          value: string;
          label: string;
        }[]
    >
  >;

  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const CreateArtistModalContenthin = ({ setArtistsData, setOpenModal }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [birthYear, setBirthYear] = useState<number | string>('');
  const [country, setCountry] = useState('');

  const handleClose = () => {
    setOpenModal(false);
  };

  const handleChangeArtistName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setName(event.target.value);
  };

  const handleChangeBio = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setBio(event.target.value);
  };

  const handleChangeCountry = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCountry(event.target.value);
  };

  const handleChangeBirthYear = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setBirthYear(
      Number(event.target.value) < 0 ? 0 : Number(event.target.value) > 2026 ? 2026 : event.target.value,
    );
  };

  const handleAddArtist = async () => {
    setIsLoading(true);
    try {
      const { data } = await addArtistPost({
        birthYear: birthYear ? birthYear : null,
        country,
        name,
        bio,
      });

      setArtistsData((prev) => [{ label: data.name, value: data.id }, ...prev]);
      setIsLoading(false);
      handleClose();
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsLoading(false);
    }
  };

  return (
    <Box>
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 22,
        }}
      >
        Create Artist
      </Typography>
      <TextField
        sx={{ width: '100%', mb: '12px', mt: '24px' }}
        onChange={handleChangeArtistName}
        placeholder="ArtistName"
        disabled={isLoading}
        autoComplete="off"
        value={name}
        size="small"
      />

      <TextField
        sx={{ width: '100%', mb: '12px' }}
        onChange={handleChangeBio}
        disabled={isLoading}
        autoComplete="off"
        placeholder="Bio"
        size="small"
        value={bio}
        multiline
      />

      <TextField
        sx={{ width: '100%', mb: '12px' }}
        onChange={handleChangeBirthYear}
        disabled={isLoading}
        placeholder="Year"
        autoComplete="off"
        value={birthYear}
        type="number"
        size="small"
      />

      <TextField
        sx={{ width: '100%', mb: '12px' }}
        onChange={handleChangeCountry}
        placeholder="Country"
        disabled={isLoading}
        autoComplete="off"
        value={country}
        size="small"
        multiline
      />

      <Box sx={{ justifyContent: 'flex-end', display: 'flex', gap: '16px', mt: '24px' }}>
        <Button onClick={handleClose} disabled={isLoading} variant="contained" color="secondary" size="small">
          Cancel
        </Button>
        <Button
          startIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <AddIcon />}
          disabled={isLoading || !name}
          onClick={handleAddArtist}
          variant="contained"
          size="small"
        >
          Add Artist
        </Button>
      </Box>
    </Box>
  );
};
