import { UploadSimpleIcon, ArrowRightIcon, ArrowLeftIcon } from '@phosphor-icons/react';
import { ChangeEvent, DragEvent, useEffect, useState, useMemo, useRef } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { RoleCategory, UserDetails, Step3Props } from '../constants';
import { StepActionButton } from '../Ui/StepActionButton';
import { CropImageSection } from './CropImageSection';
import { CountryField } from '../Ui/CountryField';
import { PhoneField } from '../Ui/PhoneField';
import { Field } from '../Ui/Field';

import { NewColors } from '/src/globalStyles/colors';

const closeIconStyles = {
  '&:hover': {
    backgroundColor: '#6b728038',
    color: NewColors().invalid,
  },
  transition: 'color 0.3s, background-color 0.3s',
  color: NewColors().textSecondary,
  border: `1px solid #6b728038`,
  justifyContent: 'center',
  position: 'absolute',
  alignItems: 'center',
  borderRadius: '8px',
  cursor: 'pointer',
  display: 'flex',
  height: '24px',
  width: '24px',
  right: '12px',
  zIndex: '10',
  top: '12px',
};

export const Step3 = ({ countries, onChange, details, onBack, onNext, roles, role }: Step3Props) => {
  const category = useMemo<RoleCategory>(() => {
    return roles.find((roleOption) => roleOption.label === role)?.category ?? 'individual';
  }, [role]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateDetails = (detailsPatch: Partial<UserDetails>) => {
    onChange({ ...details, ...detailsPatch });
  };

  const filePreviewUrl = useMemo(() => {
    return details.file ? URL.createObjectURL(details.file) : '';
  }, [details.file]);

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

    updateDetails({ file: file });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
  };

  const handleFileDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    handleFile(event.dataTransfer.files?.[0]);
  };

  const validateDetails = () => {
    const nextErrors: Record<string, string> = {};

    if (category === 'business') {
      if (!details.companyName?.trim()) {
        nextErrors.companyName = 'Company name is required';
      }
      if (!details.country?.trim()) {
        nextErrors.country = 'Country is required';
      }
    } else {
      if (!details.firstName?.trim()) {
        nextErrors.firstName = 'First name is required';
      }
      if (!details.lastName?.trim()) {
        nextErrors.lastName = 'Last name is required';
      }
      if (!details.country?.trim()) {
        nextErrors.country = 'Country is required';
      }
    }

    setErrors(nextErrors);

    if (!Object.keys(nextErrors).length) {
      onNext();
    }
  };

  return (
    <div className="arty-onboarding-step">
      <div className="arty-onboarding-step__heading-group">
        <div className="arty-onboarding-eyebrow">Step 03 — Profile</div>
        <h2 className="arty-onboarding-subtitle">Tell us about your setup</h2>
        <p className="arty-onboarding-copy">This helps us personalize your dashboard and insights.</p>
      </div>

      <div className="arty-onboarding-fields">
        {category === 'business' ? (
          <Box sx={{ display: 'flex', gap: '16px' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '50%', gap: '16px' }}>
              <Field error={errors.companyName} label="Company Name" required>
                <input
                  onChange={(event) => updateDetails({ companyName: event.target.value })}
                  placeholder="e.g. Cromwell Gallery"
                  className="arty-onboarding-input"
                  value={details.companyName ?? ''}
                  maxLength={120}
                />
              </Field>
              <CountryField
                onChange={updateDetails}
                error={errors.country}
                countries={countries}
                details={details}
              />
              <Field label="Website">
                <input
                  onChange={(event) => updateDetails({ website: event.target.value })}
                  className="arty-onboarding-input"
                  value={details.website ?? ''}
                  placeholder="https://"
                />
              </Field>
              <PhoneField onChange={updateDetails} details={details} />
            </Box>

            <Box sx={{ width: '50%' }}>
              <Field error={errors.file} label="Logo" required>
                <></>
              </Field>
              <div
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onClick={() => {
                  if (details.file) {
                    return;
                  }
                  fileInputRef.current?.click();
                }}
                onDragOver={(event) => event.preventDefault()}
                className="arty-onboarding-upload"
                onDrop={handleFileDrop}
                role="button"
                tabIndex={0}
              >
                {details.file ? (
                  <div style={{ position: 'relative', height: '100%', width: '100%' }}>
                    <CropImageSection
                      onCropChange={(area) =>
                        updateDetails({
                          cropArea: area,
                        })
                      }
                      image={filePreviewUrl}
                    />
                    <Box
                      sx={{
                        ...closeIconStyles,
                      }}
                      onClick={() => updateDetails({ cropArea: undefined, file: null })}
                    >
                      <CloseIcon
                        sx={{
                          fontSize: '16px',
                        }}
                      />
                    </Box>
                  </div>
                ) : (
                  <>
                    <UploadSimpleIcon weight="bold" size={32} />
                    <div className="arty-onboarding-upload__title">Drop logo here or click to upload</div>
                    <div className="arty-onboarding-upload__hint">PNG, JPG, SVG · max 2MB</div>
                  </>
                )}
                <input
                  className="arty-onboarding-upload__input"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  accept="image/*"
                  type="file"
                />
              </div>
            </Box>
          </Box>
        ) : category === 'advisor' ? (
          <>
            <Field error={errors.fullName} label="First Name" required>
              <input
                onChange={(event) => updateDetails({ firstName: event.target.value })}
                className="arty-onboarding-input"
                value={details.firstName ?? ''}
                placeholder="First Name"
                maxLength={120}
              />
            </Field>

            <Field error={errors.fullName} label="Last Name" required>
              <input
                onChange={(event) => updateDetails({ lastName: event.target.value })}
                className="arty-onboarding-input"
                value={details.lastName ?? ''}
                placeholder="Last Name"
                maxLength={120}
              />
            </Field>

            <Field label="Company">
              <input
                onChange={(event) => updateDetails({ companyName: event.target.value })}
                placeholder="Independent or firm name"
                className="arty-onboarding-input"
                value={details.companyName ?? ''}
              />
            </Field>

            <CountryField
              onChange={updateDetails}
              error={errors.country}
              countries={countries}
              details={details}
            />
            <PhoneField onChange={updateDetails} details={details} />
          </>
        ) : (
          <>
            <Field error={errors.fullName} label="First Name" required>
              <input
                onChange={(event) => updateDetails({ firstName: event.target.value })}
                className="arty-onboarding-input"
                value={details.firstName ?? ''}
                placeholder="First Name"
                maxLength={120}
              />
            </Field>

            <Field error={errors.fullName} label="Last Name" required>
              <input
                onChange={(event) => updateDetails({ lastName: event.target.value })}
                className="arty-onboarding-input"
                value={details.lastName ?? ''}
                placeholder="Last Name"
                maxLength={120}
              />
            </Field>

            <CountryField
              onChange={updateDetails}
              error={errors.country}
              countries={countries}
              details={details}
            />

            <Field label="Portfolio / Instagram">
              <input
                onChange={(event) => updateDetails({ portfolioLink: event.target.value })}
                value={details.portfolioLink ?? ''}
                className="arty-onboarding-input"
                placeholder="@handle or URL"
              />
            </Field>

            <PhoneField onChange={updateDetails} details={details} />
          </>
        )}
      </div>

      <div className="arty-onboarding-actions">
        <StepActionButton onClick={onBack} variant="ghost">
          <ArrowLeftIcon weight="bold" size={16} />
          Back
        </StepActionButton>
        <StepActionButton className="arty-onboarding-button--continue" onClick={validateDetails}>
          Continue
          <ArrowRightIcon weight="bold" size={16} />
        </StepActionButton>
      </div>
    </div>
  );
};
