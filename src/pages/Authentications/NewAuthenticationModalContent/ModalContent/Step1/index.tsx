import { Typography, TextField, Button, Box } from '@mui/material';
import { CloudArrowUpIcon } from '@phosphor-icons/react';
import { useState, useRef } from 'react';
import { toast } from 'react-toastify';

import { useModalContentContext } from '../ModalContentContext';
import styles from './styles.module.scss';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

const MAX_FILES = 10;

type Step1Image = {
  base64URL: string;
  file: File;
};

export const Step1 = () => {
  const { setStep1Data, step1Data } = useModalContentContext();

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isMobile } = useArtyContext();

  const handleChangeArtistName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({ ...step1Data, artistName: event.target.value });
  };

  const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({ ...step1Data, artworkTitle: event.target.value });
  };

  const handleChangeArtYear = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      year:
        Number(event.target.value) < 0 ? 0 : Number(event.target.value) > 2026 ? 2026 : event.target.value,
    });
  };

  const handleChangeMedium = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({ ...step1Data, medium: event.target.value });
  };

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
    });

  const handleFileInputChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    if (files.length === 0) return;

    const currentImages = (step1Data?.images || []) as Step1Image[];
    const availableSlots = MAX_FILES - currentImages.length;

    if (availableSlots <= 0) {
      toast.error(`You can upload up to ${MAX_FILES} images`);
    } else {
      const filesToAdd = files.slice(0, availableSlots);
      if (files.length > availableSlots) {
        toast.error(`You can add up to ${availableSlots} more image(s) (max ${MAX_FILES})`);
      }

      const newImages: Step1Image[] = await Promise.all(
        filesToAdd.map(async (file) => ({ base64URL: await getBase64(file), file })),
      );

      setStep1Data((prev: any) => {
        const prevImages: Step1Image[] = prev?.images || [];
        return { ...prev, images: [...prevImages, ...newImages] };
      });
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const processDroppedFile = async (droppedFile: File) => {
    const base64URL = await getBase64(droppedFile);
    setStep1Data((prev: any) => {
      const prevImages: Step1Image[] = prev?.images || [];
      if (prevImages.length >= MAX_FILES) return prev;
      return { ...prev, images: [...prevImages, { file: droppedFile, base64URL }] };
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
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length === 0) return;

    const currentImages = (step1Data?.images || []) as Step1Image[];
    if (currentImages.length + droppedFiles.length > MAX_FILES) {
      toast.error(`You can upload up to ${MAX_FILES} images`);
    }
    droppedFiles.slice(0, MAX_FILES - currentImages.length).forEach((file) => processDroppedFile(file));
  };

  const handleRemoveFile = (index: number) => (event: React.MouseEvent) => {
    event.stopPropagation();
    setStep1Data((prev: any) => {
      const prevImages: Step1Image[] = prev?.images || [];
      return { ...prev, images: prevImages.filter((_, i) => i !== index) };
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
                Artist Name *
              </Typography>
              <TextField
                sx={{
                  mb: isMobile ? '8px' : '12px',
                  width: '100%',
                }}
                value={step1Data?.artistName || ''}
                onChange={handleChangeArtistName}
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
                Artwork Title *
              </Typography>
              <TextField
                sx={{
                  mb: isMobile ? '8px' : '12px',
                  width: '100%',
                }}
                value={step1Data?.artworkTitle || ''}
                onChange={handleChangeTitle}
                placeholder="Title"
                autoComplete="off"
                size="small"
              />
            </Box>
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
                Year *
              </Typography>
              <TextField
                sx={{ mb: isMobile ? '8px' : '0px', width: '100%' }}
                onChange={handleChangeArtYear}
                value={step1Data?.year || ''}
                placeholder="Year"
                autoComplete="off"
                type="number"
                size="small"
              />
            </Box>

            <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 14,
                  pb: isMobile ? '2px' : '4px',
                  fontWeight: 600,
                }}
                color={NewColors().textSecondary}
              >
                Medium *
              </Typography>
              <TextField
                sx={{ mb: isMobile ? '8px' : '0px', width: '100%' }}
                value={step1Data?.medium || ''}
                onChange={handleChangeMedium}
                placeholder="Medium"
                autoComplete="off"
                size="small"
              />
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
                <div className={styles.label}>
                  <div className={styles.browse_files}>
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

                      <span
                        style={{
                          color: NewColors().textSecondary,
                          marginLeft: '20px',
                          marginTop: '2px',
                          fontSize: '12px',
                        }}
                      >
                        {(step1Data?.images || []).length}/{MAX_FILES} files
                      </span>
                    </div>
                  </div>
                </div>
              </Box>

              <input
                className={styles.default_file_input}
                accept=".png,.jpg,.jpeg,.gif,.webp"
                onChange={handleFileInputChange}
                id="artwork-upload"
                ref={fileInputRef}
                type="file"
                multiple
                hidden
              />
            </label>
          </div>

          {(step1Data?.images || []).length > 0 && (
            <Box
              sx={{
                flexWrap: 'wrap',
                display: 'flex',
                gap: '12px',
                mt: '12px',
                ml: '8px',
              }}
            >
              {step1Data.images.map((image: Step1Image, index: number) => (
                <Box
                  sx={{
                    position: 'relative',
                  }}
                  key={index}
                >
                  <img
                    style={{
                      borderRadius: '10px',
                      objectFit: 'cover',
                      display: 'block',
                      height: '120px',
                      width: '144px',
                    }}
                    alt={`preview-${index}`}
                    src={image.base64URL}
                  />
                  <Button
                    sx={{
                      fontSize: isMobile ? '8px' : '10px',
                      position: 'absolute',
                      padding: '4px 5px',
                      minWidth: 'unset',
                      height: '18px',
                      right: '4px',
                      top: '4px',
                    }}
                    onClick={handleRemoveFile(index)}
                    variant="contained"
                    color="error"
                    size="small"
                  >
                    X
                  </Button>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
};
