import {
  SelectChangeEvent,
  CircularProgress,
  InputAdornment,
  Typography,
  TextField,
  MenuItem,
  Avatar,
  Button,
  Select,
  Box,
} from '@mui/material';
import { UploadSimpleIcon, LockSimpleIcon, CameraIcon, CheckIcon, UserIcon } from '@phosphor-icons/react';
import { ChangeEvent, useEffect, DragEvent, useState, useMemo, useRef } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { toast } from 'react-toastify';
import { Area } from 'react-easy-crop';

import '../Onboarding/onboarding.css';
import { CountriesType } from '../Onboarding/constants';
import { CropImageSection } from './CropImageSection';
import { ProfileInfoType } from './constants';
import { PageHeader } from './PageHeader';

import { saveProfilePhoto, saveProfileData, getProfileData } from '/src/services/authService';
import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getCountries } from '/src/services/onboardingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { enterSx } from '/src/common/motion';
import { getCroppedFile } from '/src/utils';

const closeIconStyles = {
  '&:hover': {
    backgroundColor: '#6b728038',
    color: NewColors().invalid,
  },
  transition: 'color 0.3s, background-color 0.3s',
  border: `1px solid ${NewColors().invalid + 80}`,
  color: NewColors().textSecondary,
  justifyContent: 'center',
  position: 'absolute',
  alignItems: 'center',
  borderRadius: '8px',
  cursor: 'pointer',
  display: 'flex',
  height: '18px',
  width: '18px',
  right: '4px',
  zIndex: '10',
  top: '4px',
};

const Profile = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isSaveLoading, setIsSaveLoading] = useState(false);
  const [countries, setCountries] = useState<[] | CountriesType>([]);
  const [openModal, setOpenModal] = useState(false);
  const [saveDisabled, setSaveDisabled] = useState(true);
  const [profileInfo, setProfileInfo] = useState<null | ProfileInfoType>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState('');
  const [isChangePhotoLoading, setIsChangePhotoLoading] = useState(false);
  const [croppedFile, setCroppedFile] = useState<File | null>(null);
  const [isCurrentPhotoCleared, setIsCurrentPhotoCleared] = useState(false);
  const [cropArea, setCropArea] = useState<Area | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isMobile } = useArtyContext();

  const getProfileInfo = async () => {
    try {
      const { data } = await getProfileData();
      setProfileInfo(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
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
  const handleChangeProfileInfo = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (saveDisabled) {
      setSaveDisabled(false);
    }
    const { value, name } = e.target;
    setProfileInfo((prev) => {
      if (prev) {
        return { ...prev, [name]: value };
      }
      return null;
    });
  };

  const handleOpenModal = () => {
    setFile(null);
    setCropArea(null);
    setIsCurrentPhotoCleared(true);
    setOpenModal(true);
  };

  const handleRemovePhoto = () => {
    setCropArea(null);
    setFile(null);
    setIsCurrentPhotoCleared(true);
  };

  const handleChangePhoto = async () => {
    if (!cropImageSource || !cropArea || isChangePhotoLoading) {
      return;
    }
    setIsChangePhotoLoading(true);
    try {
      const croppedFileResult = await getCroppedFile(cropImageSource, cropArea);

      if (!croppedFileResult) {
        toast.error('Failed to crop image');
        return;
      }

      const previewUrl = URL.createObjectURL(croppedFileResult);

      setAvatarPreviewUrl((prevUrl) => {
        if (prevUrl.startsWith('blob:')) {
          URL.revokeObjectURL(prevUrl);
        }
        return previewUrl;
      });
      setCroppedFile(croppedFileResult);
      setSaveDisabled(false);
      setCropArea(null);
      setFile(null);
      setIsCurrentPhotoCleared(false);
      setOpenModal(false);
    } catch (error) {
      console.error(error);
      toast.error('Failed to crop image');
    } finally {
      setIsChangePhotoLoading(false);
    }
  };

  const handleChangeProfileCountry = (event: SelectChangeEvent) => {
    if (saveDisabled) {
      setSaveDisabled(false);
    }
    setProfileInfo((prev) => {
      if (prev) {
        return { ...prev, country: event.target.value as string };
      }
      return null;
    });
  };

  const filePreviewUrl = useMemo(() => {
    return file ? URL.createObjectURL(file) : '';
  }, [file]);

  const avatarDisplaySrc = avatarPreviewUrl || profileInfo?.profilePhotoS3Url || '';

  const cropImageSource = file ? filePreviewUrl : isCurrentPhotoCleared ? '' : avatarDisplaySrc;

  useEffect(() => {
    return () => {
      if (filePreviewUrl) {
        URL.revokeObjectURL(filePreviewUrl);
      }
    };
  }, [filePreviewUrl]);

  const handleFile = (file?: File) => {
    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Logo must be under 2MB.');
      return;
    }

    setFile(file);
    setIsCurrentPhotoCleared(false);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
  };

  const handleFileDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    handleFile(event.dataTransfer.files?.[0]);
  };

  const saveProfileInfo = async () => {
    setIsSaveLoading(true);
    try {
      await saveProfileData({
        phoneNumber: profileInfo?.phoneNumber || '',
        companyName: profileInfo?.companyName || '',
        firstName: profileInfo?.firstName || '',
        lastName: profileInfo?.lastName || '',
        country: profileInfo?.country || '',
        website: profileInfo?.website || '',
      });

      if (croppedFile) {
        const formData = new FormData();
        formData.append('photo', croppedFile);
        await saveProfilePhoto(formData);
        setCroppedFile(null);
      }
      setSaveDisabled(true);
      toast.success('Changes successfully saved.');
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsSaveLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getProfileInfo();
      await getCountriesData();
      setIsPageLoading(false);
    })();
  }, []);

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', height: '100%', width: '100%' }}>
      {isPageLoading ? (
        <LayoutLoader />
      ) : (
        <>
          <PageHeader />
          <Box
            sx={{
              ...enterSx('fadeIn'),
              height: isMobile ? 'max-content' : 'calc(100% - 57px)',
              padding: isMobile ? '12px' : '0 12px',
              flexDirection: 'column',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box
              sx={{
                ...BoxShadowStyles,
                height: isMobile ? 'max-content' : 'calc(100% - 12px)',
                padding: isMobile ? '12px' : '24px 24px 12px 24px',
              }}
            >
              <Box sx={{ alignItems: 'flex-end', display: 'flex', gap: '24px' }}>
                <Box sx={{ position: 'relative' }}>
                  <Avatar
                    sx={{
                      bgcolor: NewColors().primary,
                      height: 100,
                      width: 100,
                    }}
                    src={avatarDisplaySrc}
                  >
                    {avatarDisplaySrc ? null : <UserIcon size={isMobile ? 48 : 72} />}
                  </Avatar>

                  <Box
                    sx={{
                      '&:hover': {
                        '& svg': {
                          color: NewColors().primary,
                        },
                        backgroundColor: NewColors().mineBackground,
                        border: `2px solid ${NewColors().primary}`,
                      },
                      '& svg': {
                        transition: 'color 0.3s',
                        color: 'white',
                      },
                      border: `2px solid ${NewColors().mineBackground}`,
                      transition: 'background-color 0.3s, border 0.3s',
                      backgroundColor: NewColors().primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'absolute',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      height: '32px',
                      padding: '4px',
                      width: '32px',
                      right: '6px',
                      bottom: 0,
                    }}
                    onClick={handleOpenModal}
                  >
                    <CameraIcon weight="fill" size={18} />
                  </Box>
                </Box>
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontSize: isMobile ? 14 : 18,
                      fontWeight: 600,
                    }}
                  >
                    Edit Profile Picture
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: isMobile ? 10 : 12,
                      fontWeight: 400,
                    }}
                    color={NewColors().textSecondary}
                  >
                    JPG, JPEG, PNG or WebP · up to 2 MB.
                  </Typography>
                </Box>
              </Box>

              <Typography
                sx={{
                  paddingBottom: '12px',
                  paddingTop: '24px',
                  fontWeight: 600,
                  fontSize: 18,
                }}
              >
                Account Information
              </Typography>

              <Box
                sx={{
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? '0px' : '12px',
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
                    First Name
                  </Typography>

                  <TextField
                    sx={{
                      width: '100%',
                      mb: '12px',
                    }}
                    value={profileInfo?.firstName || ''}
                    onChange={handleChangeProfileInfo}
                    placeholder="First Name"
                    autoComplete="off"
                    name="firstName"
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
                    Last Name
                  </Typography>

                  <TextField
                    sx={{
                      width: '100%',
                      mb: '12px',
                    }}
                    value={profileInfo?.lastName || ''}
                    onChange={handleChangeProfileInfo}
                    placeholder="Last Name"
                    autoComplete="off"
                    name="lastName"
                    size="small"
                  />
                </Box>
              </Box>

              <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    pb: '8px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Email Address
                </Typography>

                <TextField
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <LockSimpleIcon color={NewColors().textSecondary} size={18} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  helperText={
                    isMobile
                      ? "Your email can't be changed."
                      : "Your email can't be changed. Contact support if you need to update it."
                  }
                  sx={{
                    width: '100%',
                    mb: '12px',
                  }}
                  value={profileInfo?.email || ''}
                  placeholder="Email Address"
                  autoComplete="off"
                  size="small"
                  disabled
                />
              </Box>

              <Box
                sx={{
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? '0px' : '12px',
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
                    Country
                  </Typography>

                  <Select
                    onChange={handleChangeProfileCountry}
                    value={profileInfo?.country || ''}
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
                <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 14,
                      pb: '8px',
                    }}
                    color={NewColors().textSecondary}
                  >
                    Phone Number
                  </Typography>

                  <TextField
                    sx={{
                      width: '100%',
                      mb: '12px',
                    }}
                    value={profileInfo?.phoneNumber || ''}
                    onChange={handleChangeProfileInfo}
                    placeholder="Phone Number"
                    autoComplete="off"
                    name="phoneNumber"
                    size="small"
                  />
                </Box>
              </Box>

              <Box
                sx={{
                  flexDirection: isMobile ? 'column' : 'row',
                  display: 'flex',
                  width: '100%',
                  gap: '12px',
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
                    Website
                  </Typography>

                  <TextField
                    sx={{
                      width: '100%',
                    }}
                    value={profileInfo?.website || ''}
                    onChange={handleChangeProfileInfo}
                    placeholder="Website"
                    autoComplete="off"
                    name="website"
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
                    Company Name
                  </Typography>

                  <TextField
                    sx={{
                      width: '100%',
                    }}
                    value={profileInfo?.companyName || ''}
                    onChange={handleChangeProfileInfo}
                    placeholder="Company Name"
                    autoComplete="off"
                    name="companyName"
                    size="small"
                  />
                </Box>
              </Box>
              <Box sx={{ justifyContent: 'flex-end', display: 'flex', mt: '24px' }}>
                <Button
                  startIcon={
                    isSaveLoading ? (
                      <CircularProgress color="inherit" size={18} />
                    ) : (
                      <CheckIcon weight="bold" size={16} />
                    )
                  }
                  disabled={saveDisabled || isSaveLoading}
                  onClick={saveProfileInfo}
                  variant="contained"
                  size="small"
                >
                  Save Changes
                </Button>
              </Box>
            </Box>
          </Box>
        </>
      )}
      <CommonModal
        modalContent={
          <Box sx={{ flexDirection: 'column', display: 'flex', gap: '12px', mt: '36px' }}>
            {cropImageSource ? (
              <div style={{ justifyContent: 'center', alignItems: 'center', display: 'flex' }}>
                <div style={{ position: 'relative', height: '240px', width: '240px' }}>
                  <CropImageSection onCropChange={(area) => setCropArea(area)} image={cropImageSource} />
                  <Box onClick={handleRemovePhoto} sx={{ ...closeIconStyles }}>
                    <CloseIcon
                      sx={{
                        fontSize: '14px',
                      }}
                    />
                  </Box>
                </div>
              </div>
            ) : (
              <div
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onClick={() => {
                  fileInputRef.current?.click();
                }}
                onDragOver={(event) => event.preventDefault()}
                className="arty-onboarding-upload"
                onDrop={handleFileDrop}
                role="button"
                tabIndex={0}
              >
                <UploadSimpleIcon weight="bold" size={32} />
                <div className="arty-onboarding-upload__title">Drop logo here or click to upload</div>
                <div className="arty-onboarding-upload__hint">PNG, JPG, SVG · max 2MB</div>
              </div>
            )}

            <input
              onChange={handleFileChange}
              style={{ display: 'none' }}
              ref={fileInputRef}
              accept="image/*"
              type="file"
            />

            <Button
              disabled={!cropImageSource || !cropArea || isChangePhotoLoading}
              onClick={handleChangePhoto}
              sx={{ marginTop: '48px' }}
              variant="contained"
              fullWidth
            >
              {isChangePhotoLoading ? <CircularProgress color="inherit" size={18} /> : 'Change'}
            </Button>
          </Box>
        }
        setOpenModal={setOpenModal}
        open={openModal}
        padding="12px"
        width="400px"
      />
    </Box>
  );
};

export default Profile;
