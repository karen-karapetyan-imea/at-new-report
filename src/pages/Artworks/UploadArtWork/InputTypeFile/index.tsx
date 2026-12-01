import {
  SelectChangeEvent,
  CircularProgress,
  Typography,
  TextField,
  MenuItem,
  Button,
  Select,
  Box,
} from '@mui/material';
import ControlPointOutlinedIcon from '@mui/icons-material/ControlPointOutlined';
import { CloudArrowUpIcon, CheckIcon } from '@phosphor-icons/react';
import { SetStateAction, useState, Dispatch, useRef } from 'react';
import DoneIcon from '@mui/icons-material/Done';
import { toast } from 'react-toastify';

import { CreateArtistModalContenthin } from '../CreateArtistModalContenthin';
import { CreateArtistModalContent } from '../CreateArtistModalContent';
import { AddDocumentModalContent } from '../AddDocumentModalContent';
import { getValidItems, DocumentType } from '../../constants';
import styles from './styles.module.scss';

import { uploadOwnershipDocument, saveImgFile } from '/src/services/artworksService';
import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { CountriesType } from '/src/pages/Onboarding/constants';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setArtistsData: Dispatch<
    SetStateAction<
      | []
      | {
          value: string;
          label: string;
        }[]
    >
  >;
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  artistsData: [] | { value: string; label: string }[];
  countries: [] | CountriesType;
};

export const InputTypeFile = ({
  setArtistsData,
  setReloadPage,
  setOpenModal,
  artistsData,
  countries,
}: Props) => {
  const { setBase64URL, setImgURL, base64URL, setFile, imgURL, file } = useArtyContext();
  const { isMobile } = useArtyContext();

  const [imgFileLoading, setImgFileLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [unit, setUnit] = useState('INCH');
  const [artworkHeight, setArtworkHeight] = useState<number | string>('');
  const [artworkWidth, setArtworkWidth] = useState<number | string>('');
  const [artworkLocation, setArtworkLocation] = useState('');
  const [artistId, setArtistId] = useState('');
  const [artistData, setArtistData] = useState('');
  const [year, setYear] = useState<number | string>('');
  const [openAddArtistModal, setOpenAddArtistModal] = useState(false);
  const [openAddDocumentModal, setOpenAddDocumentModal] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isOwnedByUser, setIsOwnedByUser] = useState(false);
  const [hasOwnership, setHasOwnership] = useState(false);
  const [openOwnedByYouDialog, setOpenOwnedByYouDialog] = useState(false);
  const [artist, setArtist] = useState('');
  const [openOwnershipDialog, setOpenOwnershipDialog] = useState(false);
  const [openModalik, setOpenModalik] = useState(false);
  const [documents, setDocuments] = useState<[] | DocumentType[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setOpenModal(false);
    setReloadPage(true);
  };

  const handleOpenAddArtistModal = () => {
    setOpenAddArtistModal(true);
  };

  const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTitle(event.target.value);
  };

  const handleChangeUnit = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUnit(event.target.value);
  };

  const handleChangeArtworkHeight = (event: React.ChangeEvent<HTMLInputElement>) => {
    setArtworkHeight(Number(event.target.value) < 0 ? 0 : event.target.value);
  };

  const handleChangeArtworkWidth = (event: React.ChangeEvent<HTMLInputElement>) => {
    setArtworkWidth(Number(event.target.value) < 0 ? 0 : event.target.value);
  };

  const handleChangeImgURL = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFile(null);
    setBase64URL('');
    setImgURL(event.target.value);
  };

  const handleChangeArtYear = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setYear(
      Number(event.target.value) < 0 ? 0 : Number(event.target.value) > 2026 ? 2026 : event.target.value,
    );
  };

  const handleChangeArtworkLocation = (event: SelectChangeEvent) => {
    setArtworkLocation(event.target.value);
  };

  const getBase64 = (file: File): Promise<ArrayBuffer | null | string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => {
        resolve(reader.result);
      };

      reader.onerror = reject;
    });
  };

  const processFile = async (selectedFile: File) => {
    try {
      setImgURL('');
      setFile(selectedFile);

      const result = await getBase64(selectedFile);

      setBase64URL(result as string);
    } catch (error) {
      console.error(error);
    }
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    await processFile(selectedFile);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    if (imgFileLoading) return;

    const droppedFile = e.dataTransfer.files?.[0];

    if (!droppedFile) return;

    await processFile(droppedFile);
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setBase64URL('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClickSubmitArtwork = () => {
    setOpenOwnedByYouDialog(true);
  };

  const handleCloseOwnedByYouDialog = async () => {
    await handleUploadClick();
    setOpenOwnedByYouDialog(false);
  };

  const handleCloseOwnershipDialog = async () => {
    await handleUploadClick();
    setOpenOwnershipDialog(false);
  };

  const handleConfirmOwnershipDialog = () => {
    setHasOwnership(true);
    setOpenAddDocumentModal(true);
    setOpenOwnershipDialog(false);
  };

  const handleConfirmOwnedByYou = () => {
    setIsOwnedByUser(true);
    setOpenOwnedByYouDialog(false);
    setOpenOwnershipDialog(true);
  };

  const handleCloseDocumentModal = async () => {
    setHasOwnership(false);
    handleCloseOwnershipDialog();
  };

  const handleChangeArtist = (event: SelectChangeEvent) => {
    if (event.target.value === 'Add Artist') {
      setOpenModalik(true);
      return;
    }
    setArtist(event.target.value);
  };

  const handleUploadClick = async () => {
    try {
      setImgFileLoading(true);

      const formData = new FormData();

      formData.append('title', title);
      formData.append('artist_id', artist);

      if (file) {
        formData.append('main_image', file);
      }

      formData.append('size_unit', unit);
      formData.append('year', `${year}`);
      formData.append('image_url', `${imgURL}`);
      formData.append('artwork_location', artworkLocation);
      formData.append('is_owned_by_user', `${isOwnedByUser}`);
      formData.append('has_ownership_documents', `${hasOwnership}`);
      formData.append('size', `${artworkHeight || 0} X ${artworkWidth || 0}`);

      const { data } = await saveImgFile(formData);

      if (hasOwnership) {
        await Promise.all(
          getValidItems(documents).map((item) => {
            const formData = new FormData();
            formData.append('file', item.file as File);
            formData.append('custom_document_type', item.custom_document_type);
            formData.append('document_type', item.document_type);

            return uploadOwnershipDocument({
              artworkId: data.id,
              payload: formData,
            });
          }),
        );
        setOpenAddArtistModal(false);
      }
      setImgFileLoading(false);
      handleClose();
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setImgFileLoading(false);
    }
  };

  return (
    <>
      <Box sx={{ mt: '4px' }}>
        <Box
          sx={{
            flexDirection: 'column',
            ...ScrollBarStylesGenerator('450px'),
            display: 'flex',
            width: '100%',
          }}
        >
          <Box sx={{ padding: '12px', width: '100%' }}>
            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                gap: isMobile ? '0' : '16px',
                display: 'flex',
                width: '100%',
              }}
            >
              <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    pb: '8px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Artwork Title *
                </Typography>

                <TextField
                  sx={{
                    width: '100%',
                    mb: '12px',
                  }}
                  onChange={handleChangeTitle}
                  placeholder="Title"
                  autoComplete="off"
                  value={title}
                  size="small"
                />
              </Box>

              <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
                {/* <Typography
                  color={NewColors().textSecondary}
                  sx={{ pb: '8px' }}
                  fontWeight={600}
                  fontSize={14}
                >
                  Artist *
                </Typography>

                <Button onClick={handleOpenAddArtistModal} sx={{ height: '40px' }}>
                  Add+
                </Button> */}
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                    fontWeight: 600,
                    pb: '8px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Artist Name *
                </Typography>

                <Select
                  onChange={handleChangeArtist}
                  value={artist || ''}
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
                marginTop: isMobile ? '8px' : '0',
                fontWeight: 600,
                fontSize: 14,
                pb: '8px',
              }}
              color={NewColors().textSecondary}
            >
              Size *
            </Typography>

            <Box
              sx={{
                alignItems: 'center',
                display: 'flex',
                width: '100%',
                gap: '6px',
                mb: '12px',
              }}
            >
              <TextField
                onChange={handleChangeArtworkHeight}
                disabled={imgFileLoading}
                sx={{ width: '35%' }}
                value={artworkHeight}
                placeholder="Height"
                autoComplete="off"
                type="number"
                size="small"
              />

              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                X
              </Typography>

              <TextField
                onChange={handleChangeArtworkWidth}
                disabled={imgFileLoading}
                sx={{ width: '35%' }}
                value={artworkWidth}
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
                onChange={handleChangeUnit}
                disabled={imgFileLoading}
                size="small"
                value={unit}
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
                    fontWeight: 600,
                    fontSize: 14,
                    pb: '8px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Year
                </Typography>

                <TextField
                  sx={{ width: '100%', mb: '12px' }}
                  onChange={handleChangeArtYear}
                  disabled={imgFileLoading}
                  placeholder="Year"
                  autoComplete="off"
                  type="number"
                  value={year}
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
                  Artwork Current Location *
                </Typography>

                <Select
                  onChange={handleChangeArtworkLocation}
                  value={artworkLocation || ''}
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

          <Box sx={{ padding: '0 12px 12px', width: '100%' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                pb: '8px',
              }}
              color={NewColors().textSecondary}
            >
              Artwork *
            </Typography>

            <div
              className={`${styles.file_area} ${isDragging ? styles.file_area_dragging : ''}`}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {file && (
                <Button
                  sx={{
                    position: 'absolute',
                    minWidth: 'unset',
                    fontSize: '11px',
                    height: '20px',
                    right: '4px',
                    top: '4px',
                    zIndex: 2,
                  }}
                  onClick={handleRemoveFile}
                  disabled={imgFileLoading}
                  variant="contained"
                  color="error"
                  size="small"
                >
                  Remove
                </Button>
              )}

              <label
                style={{
                  cursor: imgFileLoading ? 'default' : 'pointer',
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
                  {((file && base64URL) || imgURL) && (
                    <img
                      style={{
                        borderRadius: '10px',
                        objectFit: 'contain',
                        height: '120px',
                      }}
                      src={base64URL || imgURL}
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
                      disabled={imgFileLoading}
                      id="artwork-upload"
                      ref={fileInputRef}
                      type="file"
                      hidden
                    />

                    {!file && !imgURL && (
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
                textAlign: 'center',
                fontWeight: 500,
                marginY: '12px',
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              OR
            </Typography>

            <TextField
              sx={{ mb: isMobile ? '6px' : '24px', width: '100%' }}
              onChange={handleChangeImgURL}
              placeholder="Add URL Fields"
              disabled={imgFileLoading}
              autoComplete="off"
              value={imgURL}
              size="small"
            />
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: `1px solid ${NewColors().borderColor}`,
            justifyContent: 'flex-end',
            display: 'flex',
            padding: '12px',
            gap: '12px',
          }}
        >
          <Button
            disabled={imgFileLoading}
            onClick={handleClose}
            variant="contained"
            color="secondary"
            size="small"
          >
            Cancel
          </Button>

          <Button
            disabled={
              imgFileLoading ||
              !title ||
              !artist ||
              (!imgURL && !file) ||
              !artworkHeight ||
              !artworkWidth ||
              !artworkLocation
            }
            startIcon={imgFileLoading ? <CircularProgress color="inherit" size={20} /> : <DoneIcon />}
            onClick={handleClickSubmitArtwork}
            variant="contained"
            size="small"
          >
            Submit Artwork
          </Button>
        </Box>
      </Box>

      <CommonDialog
        handleCloseDialog={handleCloseOwnedByYouDialog}
        confirmAction={handleConfirmOwnedByYou}
        confirmIcon={<CheckIcon size={18} />}
        isOpenDialog={openOwnedByYouDialog}
        dialogTitle="Owned by You?"
        isLoading={imgFileLoading}
        dialogContent={<></>}
        buttonColor="primary"
        confirmText="Yes"
        cancelText="No"
      />

      <CommonDialog
        dialogTitle="Do you have any ownership or artwork-related documents?"
        handleCloseDialog={handleCloseOwnershipDialog}
        confirmAction={handleConfirmOwnershipDialog}
        confirmIcon={<CheckIcon size={18} />}
        isOpenDialog={openOwnershipDialog}
        isLoading={imgFileLoading}
        dialogContent={<></>}
        buttonColor="primary"
        confirmText="Yes"
        cancelText="No"
      />

      <CommonModal
        modalContent={<CreateArtistModalContent setOpenAddArtistModal={setOpenAddArtistModal} />}
        setOpenModal={setOpenAddArtistModal}
        open={openAddArtistModal}
        width="700px"
        padding="0"
      />

      <CommonModal
        modalContent={
          <AddDocumentModalContent
            handleCloseDocumentModal={handleCloseDocumentModal}
            handleUploadClick={handleUploadClick}
            setDocuments={setDocuments}
            isLoading={imgFileLoading}
            documents={documents}
          />
        }
        setOpenModal={setOpenAddDocumentModal}
        open={openAddDocumentModal}
        width="700px"
        padding="0"
      />

      <CommonModal
        modalContent={
          <CreateArtistModalContenthin setArtistsData={setArtistsData} setOpenModal={setOpenModalik} />
        }
        setOpenModal={setOpenModalik}
        open={openModalik}
        withOutCloseIcon
        padding="24px"
        width="600px"
      />
    </>
  );
};
