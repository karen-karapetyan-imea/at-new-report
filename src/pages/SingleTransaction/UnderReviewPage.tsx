import { LockSimpleIcon, ClockIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { type SingleVerificationType, PaymentMethodOptions } from '../VerificationsPage/constants';
import { VerificationCertificateSection } from './VerificationCertificateSection';
import { ProgressSection } from './ProgressSection';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  verification: null | SingleVerificationType;
};

export const UnderReviewPage = ({ verification }: Props) => {
  const { isMobile } = useArtyContext();
  const { ImagePreviewDialog, openImage } = useImagePreview();

  return (
    <>
      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          height: 'calc(100% - 44px)',
          gap: isMobile ? '12px' : '',
          display: 'flex',
          width: '100%',
          mt: '12px',
        }}
      >
        <Box sx={{ height: isMobile ? 'max-content' : '100%', width: isMobile ? '100%' : '65%' }}>
          <Box
            sx={{
              width: '100%',
              ...(isMobile ? {} : ScrollBarStylesGenerator('100%')),
            }}
          >
            <Box
              sx={{
                backgroundColor: NewColors().cardBackground + 50,
                border: `1px solid #6b728038`,
                borderRadius: '10px',
                display: 'flex',
                padding: '12px',
                gap: '12px',
              }}
            >
              <FadeInBackgroundImage
                sx={{
                  height: isMobile ? '100px' : '120px',
                  width: isMobile ? '100px' : '120px',
                  backgroundColor: 'transparent',
                  borderRadius: '4px',
                  cursor: 'zoom-in',
                }}
                onClick={() => openImage(verification!.artwork.s3Url, verification?.artwork?.title)}
                src={verification?.artwork?.s3Url}
              />
              <Box
                sx={{
                  width: isMobile ? 'calc(100% - 114px)' : 'calc(100% - 134px)',
                  flexDirection: 'column',
                  display: 'flex',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'Libre Caslon Display',
                    fontSize: isMobile ? 24 : 36,
                    fontStyle: 'italic',
                  }}
                  component={'span'}
                >
                  {verification?.artwork?.title}
                  {verification?.artwork?.creationYear && (
                    <Typography
                      sx={{
                        fontFamily: 'Libre Caslon Display',
                        fontSize: isMobile ? 24 : 36,
                        fontStyle: 'normal',
                      }}
                      component={'span'}
                    >
                      {', '}
                      {verification?.artwork?.creationYear}
                    </Typography>
                  )}
                </Typography>
                <Box sx={{ flexWrap: 'wrap', display: 'flex', gap: '4px' }}>
                  {verification!.artwork.artistName ? (
                    <Typography
                      sx={{
                        fontSize: isMobile ? 14 : 16,
                        width: 'max-content',
                      }}
                      color={NewColors().textSecondary}
                      component={'span'}
                    >
                      {verification!.artwork.artistName}
                    </Typography>
                  ) : null}
                  {verification?.artwork?.medium ? (
                    <Typography
                      sx={{
                        fontSize: isMobile ? 14 : 16,
                        width: 'max-content',
                      }}
                      color={NewColors().textSecondary}
                      component={'span'}
                    >
                      · {verification?.artwork?.medium}
                    </Typography>
                  ) : null}
                  {verification?.artwork?.width &&
                  verification?.artwork?.height &&
                  verification?.artwork?.sizeUnit ? (
                    <Typography
                      sx={{
                        fontSize: isMobile ? 14 : 16,
                        width: 'max-content',
                      }}
                      color={NewColors().textSecondary}
                      component={'span'}
                    >
                      ·{' '}
                      {verification?.artwork?.width &&
                        verification?.artwork?.height &&
                        verification?.artwork?.sizeUnit &&
                        verification?.artwork?.width +
                          ' x ' +
                          verification?.artwork?.height +
                          ' ' +
                          (verification?.artwork?.depth ? ' x ' + verification?.artwork?.depth + ' ' : '') +
                          verification?.artwork?.sizeUnit?.toLowerCase()}
                    </Typography>
                  ) : null}
                </Box>
                <Box
                  sx={{
                    alignItems: isMobile ? 'flex-start' : 'flex-start',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '6px' : '12px',
                    display: 'flex',
                    mt: '4px',
                  }}
                >
                  <Box
                    sx={{
                      alignItems: 'center',
                      display: 'flex',
                    }}
                  >
                    <Box
                      sx={{
                        border: `1px solid ${'#00d3f3' + 30}`,
                        backgroundColor: `${'#00d3f3' + 20}`,
                        alignItems: 'center',
                        borderRadius: '10px',
                        padding: '4px 12px',
                        display: 'flex',
                        gap: '8px',
                      }}
                    >
                      <ClockIcon color={'#00d3f3'} size={16} />
                      <Typography
                        sx={{
                          color: '#00d3f3',
                          fontWeight: 500,
                          fontSize: 12,
                        }}
                      >
                        In review
                      </Typography>
                    </Box>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: 14,
                    }}
                    color={NewColors().textSecondary}
                  >
                    {verification?.publicId || 'ID assigned when submitted'}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                alignItems: 'center',
                display: 'flex',
                width: '100%',
                mt: '12px',
              }}
            >
              <Box
                sx={{
                  border: `1px solid ${'#00d3f3' + 30}`,
                  backgroundColor: `${'#00d3f3' + 20}`,
                  borderRadius: '10px',
                  padding: '16px',
                  display: 'flex',
                  width: '100%',
                  gap: '8px',
                }}
              >
                <ClockIcon color={'#00d3f3'} size={16} />
                <Typography
                  sx={{
                    width: 'calc(100% - 24px)',
                    fontSize: 14,
                    mt: '-2px',
                  }}
                  color={NewColors().textSecondary}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                    color={NewColors().textPrimary}
                    component={'span'}
                  >
                    Our team is checking your documents.
                  </Typography>{' '}
                  If we need anything, this sale will show “Action needed” with what to send. Details can’t be
                  changed while a sale is in review. Typical review time{' '}
                  <Box
                    sx={{
                      border: `1px dashed ${NewColors().primary}`,
                      color: NewColors().primary,
                      justifyContent: 'center',
                      display: 'inline-flex',
                      alignItems: 'center',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: 500,
                      height: '18px',
                      ml: '4px',
                      px: '6px',
                    }}
                    component="span"
                  >
                    TBC
                  </Box>
                </Typography>
              </Box>
            </Box>

            <ProgressSection progress={verification!.progress} />

            <Box
              sx={{
                backgroundColor: NewColors().cardBackground + 50,
                border: `1px solid #6b728038`,
                flexDirection: 'column',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                width: '100%',
                mt: '12px',
              }}
            >
              <Box
                sx={{
                  flexDirection: 'column',
                  display: 'flex',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 16,
                  }}
                  component={'span'}
                >
                  The sale
                </Typography>
                <Box sx={{ display: 'flex', width: '100%', gap: '6px', mt: '12px' }}>
                  <Box sx={{ flexDirection: 'column', display: 'flex', width: '50%', gap: '12px' }}>
                    <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
                      <Typography
                        sx={{
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Sale price
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                      >
                        {verification?.sale.currency} {verification?.sale.price}
                      </Typography>
                    </Box>

                    <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
                      <Typography
                        sx={{
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Sold
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                      >
                        {verification?.sale.saleChannel === 'DIRECT'
                          ? 'Directly to a buyer'
                          : 'Through a gallery or marketplace'}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ flexDirection: 'column', display: 'flex', width: '50%', gap: '12px' }}>
                    <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
                      <Typography
                        sx={{
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Date of sale
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                      >
                        {verification?.sale.saleDate
                          ? format(new Date(verification?.sale.saleDate), 'MMMM dd, yyyy')
                          : 'N/A'}
                      </Typography>
                    </Box>

                    <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
                      <Typography
                        sx={{
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Payment
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                      >
                        {
                          PaymentMethodOptions.find((method) => {
                            return method.value === verification?.sale.paymentMethod;
                          })?.label
                        }
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ flexDirection: 'column', display: 'flex', mt: '24px' }}>
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mb: '4px' }}>
                    <LockSimpleIcon color={NewColors().textSecondary} size={14} />
                    <Typography
                      sx={{
                        fontSize: 12,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {verification?.sale.saleChannel === 'DIRECT' ? 'Buyer' : 'Gallery or marketplace'}
                    </Typography>
                  </Box>
                  {verification?.sale.saleChannel === 'DIRECT' ? (
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                        component={'span'}
                      >
                        {verification?.sale.buyerFullName},{' '}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                        component={'span'}
                      >
                        {verification?.sale.buyerCountry}
                      </Typography>
                      {verification?.sale.buyerEmail && (
                        <Typography
                          sx={{
                            fontSize: 14,
                          }}
                        >
                          {verification?.sale.buyerEmail}
                        </Typography>
                      )}
                      {verification?.sale.buyerPhone && (
                        <Typography
                          sx={{
                            fontSize: 14,
                          }}
                        >
                          {verification?.sale.buyerPhone}
                        </Typography>
                      )}
                    </Box>
                  ) : (
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                        component={'span'}
                      >
                        {verification?.sale.galleryName},{' '}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 14,
                        }}
                        component={'span'}
                      >
                        {verification?.sale.galleryCountry}
                      </Typography>
                      {verification?.sale.galleryEmail && (
                        <Typography
                          sx={{
                            fontSize: 14,
                          }}
                        >
                          {verification?.sale.galleryEmail}
                        </Typography>
                      )}
                      {verification?.sale.galleryBuyerName && (
                        <Typography
                          sx={{
                            fontSize: 14,
                          }}
                        >
                          {verification?.sale.galleryBuyerName}
                        </Typography>
                      )}
                    </Box>
                  )}
                </Box>
              </Box>

              <Box sx={{ borderTop: `1px solid ${NewColors().borderColor}`, pt: '16px', mt: '16px' }}>
                <Box
                  sx={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    display: 'flex',
                    width: '100%',
                    mb: '12px',
                  }}
                >
                  <Box sx={{ alignItems: 'center', display: 'flex' }}>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 14,
                        mr: '8px',
                      }}
                      component={'span'}
                    >
                      Documents
                    </Typography>
                    <LockSimpleIcon color={NewColors().textSecondary} size={14} />
                    <Typography
                      sx={{
                        fontSize: 12,
                        ml: '4px',
                      }}
                      color={NewColors().textSecondary}
                      component={'span'}
                    >
                      Private
                    </Typography>
                  </Box>
                </Box>
                {verification!.documents.saleRecord && (
                  <Box
                    sx={{
                      backgroundColor: NewColors().cardBackground + 50,
                      justifyContent: 'space-between',
                      border: `1px solid #6b728038`,
                      alignItems: 'center',
                      borderRadius: '10px',
                      padding: '8px 12px',
                      display: 'flex',
                      gap: '16px',
                      mb: '8px',
                    }}
                  >
                    <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                      <Box
                        sx={{
                          border: `1px solid ${NewColors().borderColor}`,
                          backgroundColor: NewColors().mineBackground,
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderRadius: '4px',
                          display: 'flex',
                          height: '42px',
                          padding: '4px',
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 10,
                          }}
                          color={NewColors().textSecondary}
                        >
                          {verification!.documents.saleRecord.contentType.split('/')[1]}
                        </Typography>
                      </Box>
                      <Box sx={{ alignItems: 'flex-start', flexDirection: 'column', display: 'flex' }}>
                        <Typography
                          sx={{
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            maxWidth: '270px',
                            fontSize: 12,
                          }}
                        >
                          {verification!.documents.saleRecord?.originalFilename}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                )}
                {verification!.documents.paymentRecord && (
                  <Box
                    sx={{
                      backgroundColor: NewColors().cardBackground + 50,
                      justifyContent: 'space-between',
                      border: `1px solid #6b728038`,
                      alignItems: 'center',
                      borderRadius: '10px',
                      padding: '8px 12px',
                      display: 'flex',
                      gap: '16px',
                      mb: '8px',
                    }}
                  >
                    <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                      <Box
                        sx={{
                          border: `1px solid ${NewColors().borderColor}`,
                          backgroundColor: NewColors().mineBackground,
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderRadius: '4px',
                          display: 'flex',
                          height: '42px',
                          padding: '4px',
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 10,
                          }}
                          color={NewColors().textSecondary}
                        >
                          {verification!.documents.paymentRecord?.contentType.split('/')[1]}
                        </Typography>
                      </Box>
                      <Box sx={{ alignItems: 'flex-start', flexDirection: 'column', display: 'flex' }}>
                        <Typography
                          sx={{
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            maxWidth: '270px',
                            fontSize: 12,
                          }}
                        >
                          {verification!.documents.paymentRecord?.originalFilename}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                )}
                {verification!.documents.other?.map(
                  (
                    file: {
                      originalFilename: string;
                      contentType: string;
                      createdAt: string;
                      s3Url: string;
                      slot: string;
                      id: string;
                    },
                    index: number,
                  ) => {
                    return (
                      <Box
                        sx={{
                          backgroundColor: NewColors().cardBackground + 50,
                          justifyContent: 'space-between',
                          border: `1px solid #6b728038`,
                          alignItems: 'center',
                          borderRadius: '10px',
                          padding: '8px 12px',
                          display: 'flex',
                          gap: '16px',
                          mb: '8px',
                        }}
                        key={index}
                      >
                        <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                          <Box
                            sx={{
                              border: `1px solid ${NewColors().borderColor}`,
                              backgroundColor: NewColors().mineBackground,
                              justifyContent: 'center',
                              alignItems: 'center',
                              borderRadius: '4px',
                              display: 'flex',
                              height: '42px',
                              padding: '4px',
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: 10,
                              }}
                              color={NewColors().textSecondary}
                            >
                              {file.contentType.split('/')[1]}
                            </Typography>
                          </Box>
                          <Box sx={{ alignItems: 'flex-start', flexDirection: 'column', display: 'flex' }}>
                            <Typography
                              sx={{
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                maxWidth: '270px',
                                fontSize: 12,
                              }}
                            >
                              {file.originalFilename}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    );
                  },
                )}
                {verification!.documents.supportingNote && (
                  <Typography
                    sx={{
                      fontSize: 12,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Your note: “{verification!.documents.supportingNote}”
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().cardBackground + 50,
            height: isMobile ? 'max-content' : '100%',
            width: isMobile ? '100%' : '35%',
            border: `1px solid #6b728038`,
            ml: isMobile ? '0' : '6px',
            borderRadius: '10px',
          }}
        >
          <VerificationCertificateSection
            salePrice={verification!.sale.currency + ' ' + verification!.sale.price}
            isSalePriceShow={verification!.review?.showSalePrice}
            certVisibility={verification!.review?.certVisibility}
            isImageShow={verification!.review?.showArtworkImage}
            verificationPublicId={verification!.publicId}
          />
        </Box>
        {isMobile && (
          <Box
            sx={{
              height: isMobile ? 'max-content' : '100%',
              width: isMobile ? '100%' : '35%',
              mb: isMobile ? '12px' : '0',
              ml: isMobile ? '0' : '6px',
              justifyContent: 'center',
              borderRadius: '10px',
              alignItems: 'center',
              paddingY: '1px',
              display: 'flex',
            }}
          ></Box>
        )}
      </Box>
      {ImagePreviewDialog}
    </>
  );
};
