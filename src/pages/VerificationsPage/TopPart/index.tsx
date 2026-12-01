import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { ArrowRightIcon, LockSimpleIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ReactNode } from 'react';
import { useState } from 'react';

import { ExpandableContent } from '/src/common/components/UI-Components/ExpandableContent';
import { AnimatedGrap, PicturePhoto, Circles, Diagram, Ticket, Wave } from '/src/assets';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type FeatureKey = 'history' | 'prices' | 'share';

const graphFeatures: { description: string; key: FeatureKey; icon: ReactNode; title: string }[] = [
  {
    description: 'Show galleries and collectors what your work has sold for, not just what it’s listed at.',
    title: 'Back up your prices',
    icon: <Circles />,
    key: 'prices',
  },
  {
    description:
      'Every verified sale adds a confirmed price and date. Over time, your record shows how your prices have developed.',
    title: 'Build a price history',
    icon: <Diagram />,
    key: 'history',
  },
  {
    description:
      'Send your certificate by link or QR code. Buyer names and your documents never appear on it.',
    title: 'Share proof, keep collectors private',
    icon: <Ticket />,
    key: 'share',
  },
];

const animatedGraphStyles = {
  '&[data-active="history"] .vl-line, &[data-active="history"] .vl-dots, &[data-active="history"] .ink-label, &[data-active="history"] .vl-last':
    { opacity: 1 },
  '&[data-active="share"] .vl-pencil, &[data-active="share"] .vl-line, &[data-active="share"] .vl-dots, &[data-active="share"] .ink-label':
    { opacity: 0.2 },
  '&[data-active="prices"] .vl-line, &[data-active="prices"] .ink-label, &[data-active="prices"] .vl-tag': {
    opacity: 0.2,
  },
  '&[data-active="history"] .vl-pencil, &[data-active="history"] .vl-tag': { opacity: 0.2 },
  '&[data-active="share"] .vl-tag, &[data-active="share"] .vl-last': { opacity: 1 },
  '& svg': {
    display: 'block',
    height: 'auto',
    width: '100%',
  },
  '& .vl, & .ink-label': {
    transition: 'opacity 0.35s ease',
  },
  '&[data-active="prices"] .vl-pencil': { opacity: 1 },
  '&[data-active="history"] .vl-trace': { opacity: 1 },
  '--hand': "'Caveat', 'Segoe Script', cursive",
  '--display': "'Libre Caslon Display', serif",
  '--grid-faint': 'rgba(233, 226, 208, 0.05)',
  '--grid-line': 'rgba(233, 226, 208, 0.15)',
  '--serif': "'Libre Caslon Display', serif",
  '--sans': 'Inter, sans-serif',
  '& .vl-trace': { opacity: 0 },
  '--chalk-dim': '#F3ECDD',
  '--pencil': '#8A94A3',
  '--accent': '#F5A00B',
  '--ink': '#F3ECDD',
  minWidth: '320px',
  flex: '1 1 55%',
} as const;

export const TopPart = () => {
  const [isIntroHidden, setIsIntroHidden] = useState(
    localStorage.getItem('isVerificationsIntroHidden') === '1' || false,
  );
  const [activeFeature, setActiveFeature] = useState<FeatureKey | null>(null);

  const { isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  const navigate = useNavigate();

  const handleToggleIntro = () => {
    setIsIntroHidden(!isIntroHidden);
    localStorage.setItem('isVerificationsIntroHidden', !isIntroHidden ? '1' : '0');
  };

  const handleOpenCreateNewVerificationPage = () => {
    navigate(`/verifications/verification/new`);
  };

  return (
    <Box sx={{ padding: '12px' }}>
      <Box
        sx={{
          ...BoxShadowStyles,
          background:
            colorMode === 'dark'
              ? 'radial-gradient(120% 150% at 88% 20%, #122428 0%, #111a27 58%, #0f1520 100%)'
              : 'radial-gradient(120% 150% at 88% 20%, #e6eae3 0%, #efebe1 58%, #f4f2ec 100%)',
        }}
      >
        <ExpandableContent collapsedSize={isMobile ? 188 : 80} open={!isIntroHidden} duration={300}>
          {isIntroHidden ? (
            isMobile ? (
              <Box
                sx={{
                  alignItems: 'center',
                  display: 'flex',
                  padding: '12px',
                  height: '188px',
                }}
              >
                <Box
                  sx={{
                    width: 'calc(100% - 72px)',
                    gap: isMobile ? '8px' : '',
                    flexDirection: 'column',
                    display: 'flex',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: 'Libre Caslon Display',
                      fontWeight: 400,
                      fontSize: 24,
                    }}
                  >
                    Sold a work? Put the sale on record.
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 14,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Verify a completed sale and get a certificate to share once it's approved.
                  </Typography>
                  <Button
                    endIcon={<ArrowRightIcon weight="bold" size={16} />}
                    onClick={handleOpenCreateNewVerificationPage}
                    sx={{ width: 'max-content' }}
                    variant="contained"
                    size="large"
                  >
                    Verify a sale
                  </Button>
                </Box>
                <Typography
                  sx={{
                    '&:hover': { backgroundColor: NewColors().cardBackground },
                    transition: 'background-color 0.3s ease',
                    borderRadius: '8px',
                    userSelect: 'none',
                    cursor: 'pointer',
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                  onClick={handleToggleIntro}
                >
                  Show intro
                </Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  overflow: 'hidden',
                  display: 'flex',
                  padding: '12px',
                  height: '80px',
                }}
              >
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontFamily: 'Libre Caslon Display',
                      fontWeight: 400,
                      fontSize: 24,
                    }}
                  >
                    Sold a work? Put the sale on record.
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 14,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Verify a completed sale and get a certificate to share once it's approved.
                  </Typography>
                </Box>
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
                  <Button
                    endIcon={<ArrowRightIcon weight="bold" size={16} />}
                    onClick={handleOpenCreateNewVerificationPage}
                    variant="contained"
                    size="large"
                  >
                    Verify a sale
                  </Button>
                  <Typography
                    sx={{
                      '&:hover': { backgroundColor: NewColors().cardBackground },
                      transition: 'background-color 0.3s ease',
                      borderRadius: '8px',
                      padding: '4px 8px',
                      userSelect: 'none',
                      cursor: 'pointer',
                      fontSize: 14,
                    }}
                    color={NewColors().textSecondary}
                    onClick={handleToggleIntro}
                  >
                    Show intro
                  </Typography>
                </Box>
              </Box>
            )
          ) : (
            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                padding: isMobile ? '12px' : '24px',
                gap: isMobile ? '' : '12px',
                display: 'flex',
              }}
            >
              <Box
                sx={{
                  height: isMobile ? '50%' : '100%',
                  width: isMobile ? '100%' : '50%',
                  position: 'relative',
                }}
              >
                {isMobile && (
                  <Typography
                    sx={{
                      '&:hover': { backgroundColor: NewColors().cardBackground },
                      transition: 'background-color 0.3s ease',
                      position: 'absolute',
                      borderRadius: '8px',
                      padding: '4px 8px',
                      userSelect: 'none',
                      cursor: 'pointer',
                      right: '-8px',
                      fontSize: 14,
                      top: '-8px',
                    }}
                    color={NewColors().textSecondary}
                    onClick={handleToggleIntro}
                  >
                    Hide intro
                  </Typography>
                )}
                <Box
                  sx={{ mb: isMobile ? '16px' : '36px', alignItems: 'center', display: 'flex', gap: '4px' }}
                >
                  <VerifiedOutlinedIcon
                    sx={{ color: NewColors().primary, fontWeight: '300', fontSize: '16px' }}
                  />
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                    color={NewColors().primary}
                  >
                    SALE VERIFICATION
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontFamily: 'Libre Caslon Display',
                    fontSize: isMobile ? 36 : 60,
                    fontWeight: 400,
                    lineHeight: 0.5,
                  }}
                >
                  Sold a work?
                </Typography>
                <Box sx={{ position: 'relative', width: 'max-content', mb: '24px' }}>
                  <Typography
                    sx={{
                      fontFamily: 'Libre Caslon Display',
                      fontSize: isMobile ? 36 : 60,
                      fontWeight: 400,
                    }}
                  >
                    Put the sale on record.
                  </Typography>
                  <Box
                    sx={{
                      '& svg': {
                        scale: isMobile ? 0.7 : 1,
                      },
                      bottom: isMobile ? '-12px' : '-8px',
                      right: isMobile ? '-36px' : '0px',
                      position: 'absolute',
                    }}
                  >
                    <Wave />
                  </Box>
                </Box>
                <Typography
                  sx={{
                    width: isMobile ? '100%' : '80%',
                    fontSize: isMobile ? 14 : 16,
                    fontWeight: 400,
                  }}
                  color={NewColors().secondary}
                >
                  Add the artwork, the sale details and two documents. Our team checks the evidence and, once
                  it's approved, you get a sale certificate with a QR code to share with collectors and
                  galleries.
                </Typography>

                <Box
                  sx={{
                    flexDirection: isMobile ? 'column' : 'row',
                    mt: isMobile ? '12px' : '24px',
                    display: 'flex',
                    gap: '12px',
                  }}
                >
                  <Button
                    endIcon={<ArrowRightIcon weight="bold" size={16} />}
                    onClick={handleOpenCreateNewVerificationPage}
                    sx={{ width: 'max-content' }}
                    variant="contained"
                    size="large"
                  >
                    Verify a sale
                  </Button>
                  <Button
                    sx={{ width: 'max-content' }}
                    variant="contained"
                    color="secondary"
                    size="large"
                    // onClick={handleClose}
                    disabled
                  >
                    See a sample certificate
                  </Button>
                </Box>

                <Box
                  sx={{ mt: isMobile ? '12px' : '24px', alignItems: 'center', display: 'flex', gap: '4px' }}
                >
                  <LockSimpleIcon color={NewColors().textSecondary} size={14} />
                  <Typography
                    sx={{
                      fontSize: isMobile ? 12 : 14,
                      width: 'calc(100% - 22px)',
                      fontWeight: 400,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Buyer details and your documents stay private. They never appear on a certificate.
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  '& svg': {
                    marginLeft: isMobile ? '-104px' : '',
                    scale: isMobile ? 0.65 : 1,
                  },
                  height: isMobile ? '50%' : '100%',
                  width: isMobile ? '100%' : '50%',
                  position: 'relative',
                }}
              >
                {!isMobile && (
                  <Typography
                    sx={{
                      '&:hover': { backgroundColor: NewColors().cardBackground },
                      transition: 'background-color 0.3s ease',
                      position: 'absolute',
                      borderRadius: '8px',
                      padding: '4px 8px',
                      userSelect: 'none',
                      cursor: 'pointer',
                      right: '-12px',
                      fontSize: 14,
                      top: '2px',
                    }}
                    color={NewColors().textSecondary}
                    onClick={handleToggleIntro}
                  >
                    Hide intro
                  </Typography>
                )}
                <PicturePhoto />
              </Box>
            </Box>
          )}
        </ExpandableContent>
      </Box>
      {!isIntroHidden && (
        <Box
          sx={{
            padding: isMobile ? '0' : '0 24px',
            flexDirection: 'column',
            display: 'flex',
            mt: '36px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 12,
            }}
            color={NewColors().primary}
          >
            WHAT A VERIFIED SALE GIVES YOU
          </Typography>
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
              mt: '12px',
            }}
          >
            <Typography
              sx={{
                fontFamily: 'Libre Caslon Display',
                width: isMobile ? '100%' : '45%',
                fontSize: isMobile ? 32 : 48,
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              Asking prices are
              <Typography
                sx={{
                  fontFamily: 'Libre Caslon Display',
                  fontSize: isMobile ? 32 : 48,
                  fontWeight: 400,
                  lineHeight: 1.1,
                }}
                color={NewColors().textSecondary}
                component={'span'}
              >
                {' '}
                pencil.{' '}
              </Typography>
              Verified sales are ink.
            </Typography>

            <Typography
              sx={{
                textAlign: isMobile ? 'left' : 'right',
                width: isMobile ? '100%' : '35%',
                fontSize: isMobile ? 14 : 18,
                mt: isMobile ? '12px' : '',
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Anyone can list an asking price. A verified sale shows what a collector actually paid, confirmed
              from your sale and payment records.
            </Typography>
          </Box>

          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              mt: isMobile ? '0px' : '12px',
              gap: isMobile ? '0' : '24px',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box
              sx={{ ...animatedGraphStyles, ml: isMobile ? '-24px' : '-32px' }}
              data-active={activeFeature ?? undefined}
            >
              <AnimatedGrap />
            </Box>

            <Box
              sx={{
                pt: isMobile ? '6px' : '12px',
                flexDirection: 'column',
                minWidth: '280px',
                display: 'flex',
                flex: '1 1 20%',
                gap: '8px',
              }}
            >
              {graphFeatures.map((feature) => (
                <Box
                  sx={{
                    '&:hover': { backgroundColor: NewColors().borderColor + 80 },
                    transition: 'background-color 0.3s ease',
                    padding: isMobile ? '0px' : '12px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    gap: '12px',
                  }}
                  onMouseEnter={() => setActiveFeature(feature.key)}
                  onMouseLeave={() => setActiveFeature(null)}
                  key={feature.key}
                >
                  <Box sx={{ flexShrink: 0, pt: '4px' }}>{feature.icon}</Box>
                  <Box sx={{ flexDirection: 'column', display: 'flex', gap: '6px' }}>
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 500 : 600,
                        fontSize: isMobile ? 14 : 16,
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 12 : 14,
                        fontWeight: 400,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {feature.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};
