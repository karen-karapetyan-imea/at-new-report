import {
  SelectChangeEvent,
  FormControlLabel,
  FormControl,
  Typography,
  RadioGroup,
  TextField,
  MenuItem,
  Button,
  Select,
  Radio,
  Box,
} from '@mui/material';
import ControlPointOutlinedIcon from '@mui/icons-material/ControlPointOutlined';
import { CloudArrowUpIcon } from '@phosphor-icons/react';
import { ChangeEvent, useState, useRef } from 'react';

import { CreateArtistModalContent } from './CreateArtistModalContent';
import { useModalContentContext } from '../ModalContentContext';
import { AddDocument } from './AddDocument/AddDocument';
import styles from './styles.module.scss';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

export const CreateArtwork = () => {
  const { setArtistsData, setStep3Data, artistsData, step3Data, countries } = useModalContentContext();

  const [openModal, setOpenModal] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isMobile } = useArtyContext();

  const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep3Data({ ...step3Data, newArtwork: { ...step3Data.newArtwork, title: event.target.value } });
  };

  const handleChangeUnit = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep3Data({ ...step3Data, newArtwork: { ...step3Data.newArtwork, unit: event.target.value } });
  };

  const handleChangeArtworkHeight = (event: React.ChangeEvent<HTMLInputElement>) => {
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        artworkHeight: Number(event.target.value) < 0 ? 0 : event.target.value,
      },
    });
  };

  const handleChangeArtworkWidth = (event: React.ChangeEvent<HTMLInputElement>) => {
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        artworkWidth: Number(event.target.value) < 0 ? 0 : event.target.value,
      },
    });
  };

  const handleChangeImgURL = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep3Data({
      ...step3Data,
      newArtwork: { ...step3Data.newArtwork, imgURL: event.target.value, base64URL: '', file: null },
    });
  };

  const handleChangeArtYear = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        year:
          Number(event.target.value) < 0 ? 0 : Number(event.target.value) > 2026 ? 2026 : event.target.value,
      },
    });
  };

  const handleChangeArtworkLocation = (event: SelectChangeEvent) => {
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        artworkLocation: event.target.value,
      },
    });
  };

  const handleChangeArtist = (event: SelectChangeEvent) => {
    if (event.target.value === 'Add Artist') {
      setOpenModal(true);
      return;
    }
    setStep3Data({ ...step3Data, newArtwork: { ...step3Data.newArtwork, artist: event.target.value } });
  };

  const handleChangeOwnedByUser = (event: ChangeEvent<HTMLInputElement>) => {
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        hasOwnership: event.target.value === 'false' ? 'false' : step3Data.newArtwork?.hasOwnership,
        isOwnedByUser: event.target.value,
      },
    });
  };

  const handleChangeHasOwnership = (event: ChangeEvent<HTMLInputElement>) => {
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        documents: event.target.value === 'false' ? [] : step3Data.newArtwork.documents,
        hasOwnership: event.target.value,
      },
    });
  };

  //@ts-ignore
  const getBase64 = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        resolve(reader.result);
      };
    });
  };

  //@ts-ignore
  const handleFileInputChange = (e) => {
    const file = e.target.files[0];

    setStep3Data({
      ...step3Data,
      newArtwork: { ...step3Data.newArtwork, file: file, imgURL: '' },
    });
    getBase64(file)
      .then((result) => {
        file['base64'] = result;
        setStep3Data({
          ...step3Data,
          newArtwork: { ...step3Data.newArtwork, base64URL: result, file: file, imgURL: '' },
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const processDroppedFile = (droppedFile: File) => {
    getBase64(droppedFile)
      .then((result) => {
        // @ts-ignore
        droppedFile['base64'] = result;
        setStep3Data({
          ...step3Data,
          newArtwork: { ...step3Data.newArtwork, base64URL: result, file: droppedFile, imgURL: '' },
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) processDroppedFile(droppedFile);
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStep3Data({
      ...step3Data,
      newArtwork: { ...step3Data.newArtwork, base64URL: '', file: '' },
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <>
      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
          ...ScrollBarStylesGenerator('450px', '', '8px'),
        }}
      >
        <Box
          sx={{
            padding: isMobile ? '6px' : '12px',
            width: '100%',
          }}
        >
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              gap: isMobile ? '' : '16px',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ width: isMobile ? '100%' : '50%' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 14,
                  pb: isMobile ? '2px' : '4px',
                  fontWeight: 600,
                }}
                color={NewColors().textSecondary}
              >
                Artwork Title *
              </Typography>
              <TextField
                sx={{
                  mb: isMobile ? '8px' : '12px',
                  width: '100%',
                }}
                value={step3Data.newArtwork?.title || ''}
                onChange={handleChangeTitle}
                placeholder="Title"
                autoComplete="off"
                size="small"
              />
            </Box>

            <Box sx={{ width: isMobile ? '100%' : '50%' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 14,
                  pb: isMobile ? '2px' : '4px',
                  fontWeight: 600,
                }}
                color={NewColors().textSecondary}
              >
                Artist Name *
              </Typography>

              <Select
                value={step3Data.newArtwork?.artist || ''}
                onChange={handleChangeArtist}
                sx={{ mb: '12px' }}
                variant="outlined"
              >
                <MenuItem
                  sx={{
                    '&:hover': {
                      '& p': { color: NewColors().primary },
                      color: NewColors().primary,
                    },
                    borderBottom: `1px solid ${NewColors().primary}`,
                    color: NewColors().textPrimary,
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    display: 'flex',
                    height: '34px',
                    width: '100%',
                  }}
                  value={'Add Artist'}
                >
                  <ControlPointOutlinedIcon sx={{ fontSize: '14px', color: 'inherit' }} />
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: 12,
                      ml: '6px',
                    }}
                  >
                    Add Artist
                  </Typography>
                </MenuItem>
                {artistsData.map((option: { label: string; value: string }) => {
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
          </Box>

          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Size *
          </Typography>
          <Box
            sx={{
              mb: isMobile ? '8px' : '12px',
              alignItems: 'center',
              display: 'flex',
              width: '100%^',
              gap: '6px',
            }}
          >
            <TextField
              value={step3Data.newArtwork?.artworkHeight || ''}
              onChange={handleChangeArtworkHeight}
              sx={{ width: '35%' }}
              placeholder="Height"
              autoComplete="off"
              type="number"
              size="small"
            />
            <Typography
              sx={{
                fontWeight: 500,
              }}
              color={NewColors().textSecondary}
            >
              X
            </Typography>
            <TextField
              value={step3Data.newArtwork?.artworkWidth || ''}
              onChange={handleChangeArtworkWidth}
              sx={{ width: '35%' }}
              placeholder="Width"
              autoComplete="off"
              type="number"
              size="small"
            />

            <TextField
              sx={{
                width: '30%',
                ml: '12px',
              }}
              value={step3Data.newArtwork?.unit || ''}
              onChange={handleChangeUnit}
              size="small"
              select
            >
              <MenuItem value={'INCH'}>inch</MenuItem>
              <MenuItem value={'CM'}>cm</MenuItem>
            </TextField>
          </Box>
          <Box
            sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', width: '100%', gap: '16px' }}
          >
            <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 14,
                  pb: isMobile ? '2px' : '4px',
                  fontWeight: 600,
                }}
                color={NewColors().textSecondary}
              >
                Year
              </Typography>
              <TextField
                sx={{ mb: isMobile ? '8px' : '0px', width: '100%' }}
                value={step3Data.newArtwork?.year || ''}
                onChange={handleChangeArtYear}
                placeholder="Year"
                autoComplete="off"
                type="number"
                size="small"
              />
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
                Artwork Location *
              </Typography>

              <Select
                value={step3Data.newArtwork?.artworkLocation || ''}
                onChange={handleChangeArtworkLocation}
                sx={{ mb: '12px' }}
                variant="outlined"
                fullWidth
              >
                {countries.map((option: { code: string; name: string }) => {
                  return (
                    <MenuItem
                      sx={{
                        fontSize: '14px',
                      }}
                      value={option.name}
                      key={option.code}
                    >
                      {option.name}
                    </MenuItem>
                  );
                })}
              </Select>
            </Box>
          </Box>
        </Box>

        <Box sx={{ padding: isMobile ? '6px' : '12px', width: '100%' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 600,
              pb: '8px',
            }}
          >
            Artwork *
          </Typography>
          <div
            className={`${styles.file_area} ${isDragging ? styles.file_area_dragging : ''}`}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {step3Data.newArtwork?.file && (
              <Button
                sx={{
                  fontSize: isMobile ? '8px' : '10px',
                  position: 'absolute',
                  minWidth: 'unset',
                  height: '18px',
                  right: '4px',
                  top: '4px',
                }}
                onClick={handleRemoveFile}
                variant="contained"
                color="error"
                size="small"
              >
                Remove
              </Button>
            )}
            <label
              style={{
                cursor: 'pointer',
                width: '100%',
              }}
              htmlFor="artwork-upload"
            >
              <Box
                sx={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  display: 'flex',
                  mb: '6px',
                }}
              >
                {((step3Data.newArtwork?.file && step3Data.newArtwork?.base64URL) ||
                  step3Data.newArtwork?.imgURL) && (
                  <img
                    style={{
                      borderRadius: '10px',
                      objectFit: 'cover',
                      marginTop: '8px',
                      height: '160px',
                      width: '220px',
                    }}
                    src={step3Data.newArtwork?.base64URL || step3Data.newArtwork?.imgURL}
                    alt="preview"
                  />
                )}
              </Box>

              <div className={styles.label}>
                <div className={styles.browse_files}>
                  <input
                    className={styles.default_file_input}
                    accept=".png,.jpg,.jpeg,.gif,.webp"
                    onChange={handleFileInputChange}
                    id="artwork-upload"
                    ref={fileInputRef}
                    type="file"
                    hidden
                  />

                  {!step3Data.newArtwork?.file && !step3Data.newArtwork?.imgURL && (
                    <div
                      style={{
                        flexDirection: 'column',
                        display: 'flex',
                        gap: '0px',
                      }}
                    >
                      <Box sx={{ mb: '28px' }}>
                        <CloudArrowUpIcon color={NewColors().textSecondary} size={36} />
                      </Box>
                      <span
                        style={{
                          marginLeft: '20px',
                          fontSize: '16px',
                        }}
                        className={styles.browse_files_text}
                      >
                        Drop your images here or
                      </span>

                      <span
                        style={{
                          color: NewColors().primary,
                          marginLeft: '20px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          fontSize: '20px',
                        }}
                      >
                        Select click to browse
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </label>
          </div>
          <Typography
            sx={{
              marginY: isMobile ? '4px' : '12px',
              textAlign: 'center',
              fontWeight: 500,
              fontSize: 14,
            }}
          >
            OR
          </Typography>
          <TextField
            sx={{ mb: isMobile ? '8px' : '0px', width: '100%' }}
            value={step3Data.newArtwork?.imgURL}
            onChange={handleChangeImgURL}
            placeholder="Add URL Fields"
            autoComplete="off"
            size="small"
          />
        </Box>
        <Box
          sx={{ padding: isMobile ? '6px' : '12px', flexDirection: 'column', display: 'flex', width: '100%' }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 600,
              pb: '8px',
            }}
            color={NewColors().textSecondary}
          >
            Ownership
          </Typography>
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: isMobile ? '' : 'center',
              gap: isMobile ? '12px' : '24px',
              display: 'flex',
            }}
          >
            <FormControl>
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Owned by You?
              </Typography>
              <RadioGroup
                value={step3Data?.newArtwork?.isOwnedByUser || 'false'}
                onChange={handleChangeOwnedByUser}
                sx={{ gap: '12px', mt: '4px' }}
                row
              >
                <FormControlLabel control={<Radio />} value="true" label="Yes" />
                <FormControlLabel control={<Radio />} value="false" label="No" />
              </RadioGroup>
            </FormControl>

            <FormControl
              disabled={
                step3Data?.newArtwork?.isOwnedByUser === 'false' || !step3Data?.newArtwork?.isOwnedByUser
              }
            >
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Have any ownership or artwork-related documents?
              </Typography>
              <RadioGroup
                value={step3Data?.newArtwork?.hasOwnership || 'false'}
                onChange={handleChangeHasOwnership}
                sx={{ gap: '12px', mt: '4px' }}
                row
              >
                <FormControlLabel control={<Radio />} value="true" label="Yes" />
                <FormControlLabel control={<Radio />} value="false" label="No" />
              </RadioGroup>
            </FormControl>
          </Box>

          {step3Data?.newArtwork?.hasOwnership === 'true' && <AddDocument />}
        </Box>
      </Box>

      <CommonModal
        modalContent={
          <CreateArtistModalContent setArtistsData={setArtistsData} setOpenModal={setOpenModal} />
        }
        setOpenModal={setOpenModal}
        open={openModal}
        width="500px"
      />
    </>
  );
};
