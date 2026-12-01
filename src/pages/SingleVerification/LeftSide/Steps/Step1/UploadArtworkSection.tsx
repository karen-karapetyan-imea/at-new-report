import { CloudArrowUpIcon, QuestionIcon, CheckIcon, InfoIcon, XIcon } from '@phosphor-icons/react';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { Typography, Box } from '@mui/material';
import { useState, useRef } from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import { NoPhotoModalContent } from './NoPhotoModalContent';
import styles from './styles.module.scss';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { IncorrectPhoto1, IncorrectPhoto2, CorrectPhoto } from '/src/assets';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const MAX_FILES = 6;

type Step1Image = {
  base64URL: string;
  file: File;
  id: string;
};

export const UploadArtworkSection = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [openNoPhotoModal, setOpenNoPhotoModal] = useState(false);

  const { isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();
  const { setStep1Errors, setStep1Data, step1Errors, step1Data } = useSingleVerificationContext();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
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
    if (step1Errors?.images) {
      setStep1Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors.images;
        return newErrors;
      });
    }
  };

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
    });

  const processDroppedFile = async (droppedFile: File) => {
    const base64URL = await getBase64(droppedFile);
    setStep1Data((prev: any) => {
      const prevImages: Step1Image[] = prev?.images || [];
      if (prevImages.length >= MAX_FILES) return prev;
      return { ...prev, images: [...prevImages, { file: droppedFile, id: uuidv4(), base64URL }] };
    });
  };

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
        filesToAdd.map(async (file) => ({ base64URL: await getBase64(file), id: uuidv4(), file })),
      );

      setStep1Data((prev: any) => {
        const prevImages: Step1Image[] = prev?.images || [];
        return { ...prev, images: [...prevImages, ...newImages] };
      });
    }

    if (step1Errors?.images) {
      setStep1Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors.images;
        return newErrors;
      });
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveFile = (id: string) => {
    setStep1Data((prev: { images?: Step1Image[] }) => {
      const prevImages: Step1Image[] = prev?.images || [];
      return { ...prev, images: prevImages.filter((file: Step1Image) => file.id !== id) };
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleChangeMinePhoto = (id: string) => {
    setStep1Data((prev: { images?: Step1Image[] }) => {
      const prevImages: Step1Image[] = prev?.images || [];
      const thisImage = prevImages.find((file: Step1Image) => file.id === id);
      return { ...prev, images: [thisImage, ...prevImages.filter((file: Step1Image) => file.id !== id)] };
    });
  };

  const handleOpenNoPhotoModal = () => {
    setOpenNoPhotoModal(true);
  };

  return (
    <>
      <Box sx={{ width: '100%', mt: '24px' }}>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          Artwork photo
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
            width: '90%',
            mb: '12px',
          }}
          color={NewColors().textSecondary}
        >
          A clear phone photo is fine. Show the whole artwork. You can also use an existing image of this
          exact work that you have permission to provide.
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
              onChange={handleFileInputChange}
              accept=".png,.jpg,.jpeg,.webp"
              id="artwork-upload"
              ref={fileInputRef}
              type="file"
              multiple
              hidden
            />
          </label>
        </div>
        {step1Errors?.images && (
          <Box
            sx={{
              width: isMobile ? '100%' : 'max-content',
              alignItems: 'center',
              display: 'flex',
              gap: '6px',
              mt: '6px',
            }}
          >
            <InfoIcon color={NewColors().invalid} size={14} />
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().invalid}
              component={'span'}
            >
              Add a photo of the artwork. An existing photo of this exact work is fine.
            </Typography>
          </Box>
        )}
        {(step1Data?.images || []).length > 0 ? (
          <Box
            sx={{
              ml: isMobile ? '0' : '8px',
              flexWrap: 'wrap',
              display: 'flex',
              gap: '12px',
              mt: '12px',
            }}
          >
            {step1Data.images.map((image: Step1Image, index: number) => {
              return (
                <Box
                  sx={{
                    border: `1px solid ${index === 0 ? NewColors().alternativeColor : NewColors().borderColor}`,
                    width: isMobile ? '100%' : '300px',
                    borderRadius: '16px',
                    padding: '12px',
                  }}
                  key={index}
                >
                  <Box
                    sx={{
                      background: `repeating-conic-gradient(${colorMode === 'dark' ? NewColors().blockBackground + 50 : NewColors().blockBackground} 0% 25%, ${NewColors().mineBackground} 0% 50%) 50% / 16px 16px`,
                      border: `1px solid ${NewColors().borderColor + 80}`,
                      justifyContent: 'center',
                      flexDirection: 'column',
                      alignItems: 'center',
                      borderRadius: '10px',
                      height: '170px',
                      display: 'flex',
                      width: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        width: 'calc(100% - 16px)',
                        objectPosition: 'center',
                        objectFit: 'contain',
                        maxHeight: '156px',
                        cursor: 'zoom-in',
                        display: 'block',
                      }}
                      src={image.base64URL}
                      component="img"
                      loading="lazy"
                    />
                  </Box>

                  <Box sx={{ padding: '12px 12px 0 12px', flexDirection: 'column', display: 'flex' }}>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 12,
                      }}
                      color={index === 0 ? NewColors().alternativeColor : NewColors().textSecondary}
                    >
                      {index === 0 ? 'ON YOUR CERTIFICATE' : 'EXTRA VIEW'}
                    </Typography>
                    <Typography
                      sx={{
                        WebkitBoxOrient: 'vertical',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        overflow: 'hidden',
                        fontWeight: 600,
                        height: '42px',
                        fontSize: 14,
                      }}
                    >
                      {image.file.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 12,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {Math.round(image.file.size / 1024)}KB
                    </Typography>
                    <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
                      <Box>
                        {index !== 0 && (
                          <Typography
                            sx={{
                              '&:hover': {
                                color: NewColors().textPrimary,
                              },
                              textDecoration: 'underline',

                              transition: 'color 0.3s',

                              cursor: 'pointer',
                              fontWeight: 500,
                              fontSize: 14,
                              mt: '6px',
                            }}
                            onClick={() => handleChangeMinePhoto(image.id)}
                            color={NewColors().textSecondary}
                            component={'span'}
                          >
                            Use this one
                          </Typography>
                        )}
                      </Box>

                      <Box
                        sx={{
                          '&:hover': {
                            backgroundColor: NewColors().borderColor + 50,
                            color: NewColors().textPrimary,
                          },
                          transition: 'background-color 0.3s,color 0.3s',
                          color: NewColors().textSecondary,
                          backgroundColor: 'transparent',
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          height: '28px',
                          width: '28px',
                        }}
                        onClick={() => handleRemoveFile(image.id)}
                      >
                        <DeleteOutlinedIcon sx={{ fontSize: '18px' }} />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        ) : (
          <Box
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              gap: '12px',
              mt: '12px',
            }}
          >
            <Box
              sx={{
                width: isMobile ? '30%' : '33%',
              }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  '& svg': { scale: isMobile ? 0.7 : 1 },
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '16px',
                  display: 'flex',
                  width: '100%',
                }}
              >
                <CorrectPhoto />
              </Box>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '6px' }}>
                <CheckIcon color={NewColors().alternativeColor} weight="bold" size={16} />
                <Typography
                  sx={{
                    fontWeight: isMobile ? 400 : 600,
                    fontSize: isMobile ? 12 : 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Whole work, straight on
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                width: isMobile ? '30%' : '33%',
              }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  '& svg': { scale: isMobile ? 0.7 : 1 },
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '16px',
                  display: 'flex',
                  width: '100%',
                }}
              >
                <IncorrectPhoto1 />
              </Box>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '6px' }}>
                <XIcon color={NewColors().invalid} weight="bold" size={16} />
                <Typography
                  sx={{
                    fontWeight: isMobile ? 400 : 600,
                    fontSize: isMobile ? 12 : 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Cropped or at an angle
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                width: isMobile ? '30%' : '33%',
              }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  '& svg': { scale: isMobile ? 0.7 : 1 },
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '16px',
                  display: 'flex',
                  width: '100%',
                }}
              >
                <IncorrectPhoto2 />
              </Box>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '6px' }}>
                <XIcon color={NewColors().invalid} weight="bold" size={16} />
                <Typography
                  sx={{
                    fontWeight: isMobile ? 400 : 600,
                    fontSize: isMobile ? 12 : 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Glare or deep shadow
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
        <Box
          sx={{
            '&:hover': {
              color: NewColors().textPrimary,
            },
            color: NewColors().textSecondary,
            textDecoration: 'underline',
            transition: 'color 0.3s',
            alignItems: 'center',
            width: 'max-content',
            cursor: 'pointer',
            display: 'flex',
            gap: '6px',
            mt: '16px',
          }}
          onClick={handleOpenNoPhotoModal}
        >
          <QuestionIcon color={NewColors().textSecondary} size={16} />
          <Typography
            sx={{
              color: 'inherit',
              fontWeight: 600,
              fontSize: 14,
            }}
            component={'span'}
          >
            I don’t have a photo of this artwork
          </Typography>
        </Box>
      </Box>
      <CommonModal
        modalContent={<NoPhotoModalContent setOpenNoPhotoModal={setOpenNoPhotoModal} />}
        setOpenModal={setOpenNoPhotoModal}
        open={openNoPhotoModal}
        width="540px"
        padding="0"
      />
    </>
  );
};
