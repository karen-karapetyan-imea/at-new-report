import { SelectChangeEvent, Typography, MenuItem, Select, Box } from '@mui/material';

import { useArtyContext } from '/src/Contexts/ArtyContext';

type Props = {
  collectionOptions:
    | []
    | {
        label: string;
        value: string;
      }[];
  setSelectedCollectionId: React.Dispatch<React.SetStateAction<string>>;
  selectedCollectionId: string;
};

export const Header = ({ setSelectedCollectionId, selectedCollectionId, collectionOptions }: Props) => {
  const { isMobile } = useArtyContext();

  const handleChangeCollection = (event: SelectChangeEvent) => {
    setSelectedCollectionId(event.target.value);
  };
  return (
    <Box
      sx={{
        alignItems: isMobile ? 'flex-start' : 'center',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        display: 'flex',
        width: '100%',
        gap: '12px',
      }}
    >
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 16,
        }}
      >
        Collection Overview
      </Typography>
      <Select
        value={collectionOptions.length ? selectedCollectionId : ''}
        sx={{ width: isMobile ? '100%' : '250px' }}
        onChange={handleChangeCollection}
        variant="outlined"
      >
        {collectionOptions.map((option: { label: string; value: string }) => {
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
    </Box>
  );
};
