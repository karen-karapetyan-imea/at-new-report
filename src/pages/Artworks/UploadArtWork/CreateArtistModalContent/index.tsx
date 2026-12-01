import {
  CircularProgress,
  InputAdornment,
  Typography,
  TextField,
  Button,
  Tabs,
  Box,
  Tab,
} from '@mui/material';
import { SetStateAction, SyntheticEvent, ChangeEvent, Dispatch, useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, UserIcon } from '@phosphor-icons/react';
import { toast } from 'react-toastify';

import styles from './CreateArtistModalContent.module.scss';

import { CustomTabPanel } from '/src/common/components/UI-Components/CustomTabPanel';
import { getAllArtists } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

function a11yProps(index: number) {
  return {
    'aria-controls': `simple-tabpanel-${index}`,
    id: `simple-tab-${index}`,
  };
}

type Props = { setOpenAddArtistModal: Dispatch<SetStateAction<boolean>> };

export const CreateArtistModalContent = ({ setOpenAddArtistModal }: Props) => {
  const [searchValue, setSearchValue] = useState('');
  const [searchData, setSearchData] = useState('');
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [value, setValue] = useState(0);

  const handleChange = (event: SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const { isMobile } = useArtyContext();

  const handleChangeSearchValue = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSearchValue(event.target.value);
  };

  const handleSearch = async () => {
    setIsSearchLoading(true);
    try {
      const { data } = await getAllArtists({
        pageSize: 1000,
        searchValue,
        page: 1,
      });

      setSearchData(data);
      return;
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsSearchLoading(false);
    }
  };

  const handleMarkAsUnknown = () => {
    setOpenAddArtistModal(false);
  };

  const handleCloseModal = () => {
    setOpenAddArtistModal(false);
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().dividerColor}`,
          padding: isMobile ? '12px' : '12px',
          justifyContent: 'space-between',
          alignItems: 'center',
          display: 'flex',
        }}
      >
        <Typography
          sx={{
            width: isMobile ? '90%' : '100%',
            fontSize: isMobile ? 14 : 18,
            fontWeight: 600,
          }}
        >
          Select Artist
        </Typography>
      </Box>

      <Box sx={{ width: '100%' }}>
        <Box>
          <Tabs onChange={handleChange} variant="fullWidth" value={value}>
            <Tab label="Item One" {...a11yProps(0)} />
            <Tab label="Item Two" {...a11yProps(1)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px' }}>
            <Box
              sx={{
                justifyContent: 'space-between',
                display: 'flex',
                width: '100%',
                gap: '16px',
              }}
            >
              <TextField
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <MagnifyingGlassIcon color={NewColors().textSecondary} size={16} />
                      </InputAdornment>
                    ),
                  },
                }}
                onChange={handleChangeSearchValue}
                disabled={isSearchLoading}
                sx={{ width: '100%' }}
                placeholder="Search"
                value={searchValue}
                autoComplete="off"
                size="small"
              />
              <Button
                startIcon={
                  isSearchLoading ? (
                    <CircularProgress color="inherit" size={18} />
                  ) : (
                    <MagnifyingGlassIcon size={16} />
                  )
                }
                disabled={searchValue.length < 3 || isSearchLoading}
                onClick={handleSearch}
                variant="contained"
              >
                Search
              </Button>
            </Box>
            <Typography
              sx={{
                '&:hover': {
                  color: NewColors().primary,
                },
                textDecoration: 'underline',

                transition: 'color 0.3s',

                width: 'max-content',
                cursor: 'pointer',
                fontWeight: 500,
                fontSize: 12,
                mt: '2px',
              }}
              color={NewColors().textSecondary}
              onClick={handleMarkAsUnknown}
            >
              Mark as Unknown Artist
            </Typography>
          </Box>
          <Box
            sx={{
              height: searchData ? '322px' : '380px',
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
            }}
          >
            {isSearchLoading ? (
              <span className={styles.loader}></span>
            ) : searchData ? null : (
              <Box
                sx={{
                  justifyContent: 'center',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '48px 24px',
                  display: 'flex',
                  width: '100%',
                }}
              >
                <UserIcon color={NewColors().textSecondary} size={32} />
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 18,
                    mt: '12px',
                  }}
                  color={NewColors().primary}
                >
                  Enter artist name and click Search
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Or mark as Unknown Artist
                </Typography>
              </Box>
            )}
          </Box>

          {searchData && (
            <Box
              sx={{
                borderTop: `1px solid ${NewColors().borderColor}`,
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                width: '100%',
              }}
            >
              <Box sx={{ display: 'flex', gap: '12px' }}>
                <Button
                  // startIcon={
                  //   isLoading ? <CircularProgress color="inherit" size={18} /> : <AddCircleOutlineOutlinedIcon />
                  // }
                  // disabled={isLoading || !collectionName || isLoadingArtworks}
                  // onClick={handleCreateCollection}
                  variant="contained"
                  size="small"
                >
                  Confirm
                </Button>
                <Button
                  // disabled={isLoading || isLoadingArtworks}
                  onClick={handleCloseModal}
                  variant="contained"
                  color="secondary"
                  size="small"
                >
                  Cancel
                </Button>
              </Box>
              <Button
                startIcon={<PlusIcon weight="bold" size={16} />}
                // disabled={isLoading || isLoadingArtworks}
                // onClick={handleCloseModal}
                variant="contained"
                color="success"
                size="small"
              >
                Add New Artist
              </Button>
            </Box>
          )}
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          Item Two
        </CustomTabPanel>
      </Box>
    </Box>
  );
};
