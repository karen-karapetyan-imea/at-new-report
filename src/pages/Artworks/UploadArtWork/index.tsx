import { CircularProgress, Typography, Box } from '@mui/material';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { CountriesType } from '../../Onboarding/constants';
import { InputTypeFile } from './InputTypeFile';

import { getCountries } from '/src/services/onboardingService';
import { getAllArtists } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const UploadArtWork = ({ setReloadPage, setOpenModal }: Props) => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [countries, setCountries] = useState<[] | CountriesType>([]);

  const { setBase64URL, setImgURL, isMobile, setFile } = useArtyContext();

  const [artistsData, setArtistsData] = useState<[] | { value: string; label: string }[]>([]);

  const getArtists = async () => {
    try {
      const { data } = await getAllArtists({
        pageSize: 1000,
        page: 1,
      });

      setArtistsData(
        data.items.map((item: { name: string; id: string }) => {
          return { label: item.name, value: item.id };
        }),
      );
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  const getCountriesData = async () => {
    try {
      const { data } = await getCountries();
      setCountries(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  useEffect(() => {
    setImgURL('');
    setBase64URL('');
    setFile(null);
    getCountriesData();
    getArtists();
  }, []);

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
      }}
    >
      {isPageLoading ? (
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground,
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            height: '613px',
            width: '100%',
          }}
        >
          <CircularProgress sx={{ color: NewColors().primary }} size={30} />
        </Box>
      ) : (
        <>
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
              Provide details to achieve the most accurate valuation.
            </Typography>
          </Box>
          <InputTypeFile
            setArtistsData={setArtistsData}
            setReloadPage={setReloadPage}
            setOpenModal={setOpenModal}
            artistsData={artistsData}
            countries={countries}
          />
        </>
      )}
    </Box>
  );
};
