import { ImageSquareIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import { useNavigate } from 'react-router-dom';

import { useModalContentContext } from '../ModalContentContext';

import { ArtworkType } from '/src/pages/Artworks/constants';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

export const ChooseArtwork = () => {
  const { setIsBasicValuationArtwork, artworksData, setStep3Data, step3Data } = useModalContentContext();
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleSelectArtwork = (artwork: ArtworkType) => {
    setIsBasicValuationArtwork(artwork.isBasic);
    setStep3Data({ existingArtwork: artwork, newArtwork: null });
  };

  const handleGoToArtworks = () => {
    navigate('/artworks');
  };

  return (
    <Box sx={{ padding: '12px 4px 12px 12px' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
        }}
      >
        Select artwork
      </Typography>
      {artworksData.items.length ? (
        <>
          <Box
            sx={{
              gridTemplateColumns: isMobile
                ? 'repeat(auto-fill, minmax(140px, 1fr))'
                : 'repeat(auto-fill, minmax(200px, 1fr))',
              justifyContent: 'space-between',
              columnGap: '12px',
              flexWrap: 'wrap',
              display: 'grid',
              rowGap: '12px',
              width: '100%',
              gap: '12px',
              mt: '12px',
              ...ScrollBarStylesGenerator('450px', '', '8px'),
            }}
          >
            {artworksData.items.map((artwork: ArtworkType) => {
              const isSelected = step3Data.existingArtwork?.id === artwork.id;
              return (
                <Box
                  sx={{
                    '&:hover': {
                      boxShadow: `0px 0px 10px 0px ${NewColors().primary + 50}`,
                      border: `1px solid ${NewColors().primary}`,
                    },
                    border: isSelected ? `1px solid ${NewColors().primary}` : '1px solid transparent',
                    boxShadow: '0px 0px 10px 0px #6b728038',
                    transition: 'border-color 0.3s',
                    flexDirection: 'column',
                    height: 'max-content',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    width: '100%',
                    flexShrink: 0,
                  }}
                  onClick={() => {
                    handleSelectArtwork(artwork);
                  }}
                  key={artwork.id}
                >
                  <Box
                    sx={{
                      backgroundColor: NewColors().blockBackground,
                      backgroundImage: `url("${artwork.s3Url}")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: 'contain',
                      position: 'relative',
                      height: '160px',
                      width: '100%',
                    }}
                  >
                    {isSelected && (
                      <Box
                        sx={{
                          backgroundColor: NewColors().primary,
                          transform: 'translate(-50%, -50%)',
                          justifyContent: 'center',
                          alignItems: 'center',
                          position: 'absolute',
                          borderRadius: '50%',
                          display: 'flex',
                          height: '32px',
                          width: '32px',
                          left: '50%',
                          top: '50%',
                        }}
                      >
                        <DoneIcon sx={{ color: 'white' }} />
                      </Box>
                    )}
                  </Box>
                  <Box sx={{ padding: '12px' }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                    >
                      {artwork.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 12,
                        mt: '4px',
                      }}
                      color={NewColors().textSecondary}
                    >
                      {artwork.artist.name}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </>
      ) : (
        <Box
          sx={{
            flexDirection: 'column',
            position: 'relative',
            alignItems: 'center',
            backgroundColor: '',
            display: 'flex',
            width: '100%',
            gap: '12px',
            mt: '8px',
          }}
        >
          <ImageSquareIcon color={NewColors().primary} size={32} />
          <Typography
            sx={{
              textAlign: 'center',
              userSelect: 'none',
              fontWeight: 500,
              fontSize: 16,
            }}
            color="white"
          >
            No Artworks Available
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              userSelect: 'none',
              fontWeight: 400,
              fontSize: 12,
              width: '55%',
            }}
            color={NewColors().textSecondary}
          >
            You need to add artworks to your portfolio before you can track them. Upload your artworks to get
            started with live tracking.
          </Typography>
          <Button onClick={handleGoToArtworks} variant="contained" size="small">
            Go to My Artworks
          </Button>
        </Box>
      )}
    </Box>
  );
};
