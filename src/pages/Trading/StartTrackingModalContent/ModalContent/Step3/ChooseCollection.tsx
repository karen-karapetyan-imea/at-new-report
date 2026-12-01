import { ImagesSquareIcon, FolderOpenIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import { useNavigate } from 'react-router-dom';

import { useModalContentContext } from '../ModalContentContext';

import { CollectionItemType } from '/src/pages/Collections/constants';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

export const ChooseCollection = () => {
  const {
    setSelectedArtworksCount,
    setSelectedCollectionId,
    selectedCollectionId,
    collectionsData,
    setSelectedName,
  } = useModalContentContext();
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleSelectCollection = (collectionId: string, artworksCount: number, name: string) => {
    setSelectedCollectionId(collectionId);
    setSelectedArtworksCount(artworksCount);
    setSelectedName(name);
  };

  const handleGoToCollections = () => {
    navigate('/collections');
  };

  return (
    <>
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 16,
        }}
      >
        Select Collection
      </Typography>

      {collectionsData.items.length ? (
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
            {collectionsData.items.map((collection: CollectionItemType) => {
              const isSelected = selectedCollectionId === collection.id;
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
                    handleSelectCollection(collection.id, collection.artworksCount, collection.name);
                  }}
                >
                  <Box
                    sx={{
                      height: isMobile ? '120px' : '200px',
                      position: 'relative',
                      width: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 50%)',
                        maskImage: 'linear-gradient(to bottom, transparent 0%, black 50%)',
                        backdropFilter: 'blur(3px)',
                        alignItems: 'flex-end',
                        position: 'absolute',
                        display: 'flex',
                        height: '44px',
                        bottom: 0,
                        right: 0,
                        left: 0,
                      }}
                    />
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
                    <>
                      {!collection.artworks.length ? (
                        <Box
                          sx={{
                            backgroundColor: NewColors().blockBackground,
                            height: isMobile ? '120px' : '200px',
                            justifyContent: 'center',
                            alignItems: 'center',
                            display: 'flex',
                            width: '100%',
                          }}
                        >
                          <FolderOpenIcon color={NewColors().textSecondary} size={60} />
                        </Box>
                      ) : (
                        <Box
                          sx={{
                            backgroundColor: NewColors().blockBackground,
                            height: isMobile ? '120px' : '200px',
                            display: 'flex',
                            width: '100%',
                          }}
                        >
                          <Box
                            sx={{
                              backgroundImage: `url("${collection.artworks[0].s3Url}")`,
                              backgroundColor: NewColors().blockBackground,
                              backgroundRepeat: 'no-repeat',
                              backgroundPosition: 'center',
                              backgroundSize: 'contain',
                              height: '100%',
                              width: '33%',
                            }}
                          />
                          {collection.artworks[1] ? (
                            <Box
                              sx={{
                                backgroundImage: `url("${collection.artworks[1]?.s3Url}")`,
                                backgroundColor: NewColors().blockBackground,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'center',
                                backgroundSize: 'contain',
                                height: '100%',
                                width: '33%',
                              }}
                            />
                          ) : (
                            <Box
                              sx={{
                                backgroundColor: NewColors().blockBackground,
                                justifyContent: 'center',
                                alignItems: 'center',
                                display: 'flex',
                                height: '100%',
                                width: '33%',
                              }}
                            >
                              <FolderOpenIcon color={NewColors().textSecondary} size={60} />
                            </Box>
                          )}
                          {collection.artworks[2] ? (
                            <Box
                              sx={{
                                backgroundImage: `url("${collection.artworks[2]?.s3Url}")`,
                                backgroundColor: NewColors().blockBackground,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'center',
                                backgroundSize: 'contain',
                                height: '100%',
                                width: '33%',
                              }}
                            />
                          ) : (
                            <Box
                              sx={{
                                backgroundColor: NewColors().blockBackground,
                                justifyContent: 'center',
                                alignItems: 'center',
                                display: 'flex',
                                height: '100%',
                                width: '33%',
                              }}
                            >
                              <FolderOpenIcon color={NewColors().textSecondary} size={60} />
                            </Box>
                          )}
                        </Box>
                      )}
                    </>
                  </Box>
                  <Box sx={{ padding: '12px' }}>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 12 : 14,
                        fontWeight: 600,
                      }}
                    >
                      {collection.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 10 : 12,
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        fontWeight: 400,
                        width: '200px',
                        height: '18px',
                        mt: '4px',
                      }}
                      color={NewColors().textSecondary}
                    >
                      {collection.description || ' '}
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
            paddingY: '24px',
            display: 'flex',
            width: '100%',
          }}
        >
          <ImagesSquareIcon color={NewColors().primary} size={32} />
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 500,
              fontSize: 16,
              mt: '12px',
            }}
            color="white"
          >
            No Collections Available
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 12,
              width: '55%',
            }}
            color={NewColors().textSecondary}
          >
            You need to create collections before you can track them. Create your first collection to organize
            and track multiple artworks together
          </Typography>
          <Button onClick={handleGoToCollections} variant="contained" sx={{ mt: '16px' }} size="small">
            Go to Collections
          </Button>
        </Box>
      )}
    </>
  );
};
