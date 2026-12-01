import { Typography, Button, Box } from '@mui/material';
import { TrendUpIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

import type { Artwork } from './types';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

type Props = {
  selectedArtworkId: string;
  artwork: Artwork;
  // absolute position inside the plot wrapper, in %
  leftPct: number;
  topPct: number;
};

const particleKeyframes: Record<string, object> = {
  '@keyframes ap5': {
    '100%': { transform: 'rotate(295deg) translateX(21px)', opacity: 0 },
    '0%': { transform: 'rotate(295deg) translateX(11px)', opacity: 0 },
    '15%': { opacity: 0.85 },
  },
  '@keyframes ap3': {
    '100%': { transform: 'rotate(160deg) translateX(24px)', opacity: 0 },
    '0%': { transform: 'rotate(160deg) translateX(11px)', opacity: 0 },
    '15%': { opacity: 0.8 },
  },
  '@keyframes ap4': {
    '100%': { transform: 'rotate(225deg) translateX(19px)', opacity: 0 },
    '0%': { transform: 'rotate(225deg) translateX(11px)', opacity: 0 },
    '15%': { opacity: 0.5 },
  },
  '@keyframes ap6': {
    '100%': { transform: 'rotate(340deg) translateX(18px)', opacity: 0 },
    '0%': { transform: 'rotate(340deg) translateX(11px)', opacity: 0 },
    '15%': { opacity: 0.6 },
  },
  '@keyframes ap2': {
    '100%': { transform: 'rotate(95deg) translateX(20px)', opacity: 0 },
    '0%': { transform: 'rotate(95deg) translateX(11px)', opacity: 0 },
    '15%': { opacity: 0.65 },
  },
  '@keyframes ap1': {
    '100%': { transform: 'rotate(25deg) translateX(22px)', opacity: 0 },
    '0%': { transform: 'rotate(25deg) translateX(11px)', opacity: 0 },
    '15%': { opacity: 0.9 },
  },
};

const PARTICLES = [
  { anim: 'ap1 2.8s ease-out infinite 0s', bg: '#c9940a', size: 3 },
  { anim: 'ap2 3.2s ease-out infinite 0.6s', bg: '#f59e0b', size: 2 },
  { anim: 'ap3 2.5s ease-out infinite 1.1s', bg: '#b45309', size: 3 },
  { anim: 'ap4 3.5s ease-out infinite 0.3s', bg: '#fcd34d', size: 2 },
  { anim: 'ap5 2.9s ease-out infinite 1.7s', bg: '#c9940a', size: 3 },
  { anim: 'ap6 3.1s ease-out infinite 0.9s', bg: '#f59e0b', size: 2 },
];

const Row = ({ label, value }: { value?: null | string; label: string }) =>
  value ? (
    <Box
      sx={{
        justifyContent: 'space-between',
        fontSize: '10px',
        padding: '4px 0',
        display: 'flex',
      }}
    >
      <Box sx={{ color: NewColors().textSecondary, fontWeight: 500 }} component="span">
        {label}
      </Box>
      <Box
        sx={{
          color: label === 'Price' ? NewColors().primary : NewColors().textPrimary,
          textAlign: 'right',
          maxWidth: '180px',
          fontWeight: 500,
        }}
        component="span"
      >
        {value}
      </Box>
    </Box>
  ) : null;

export const ArtPin = ({ selectedArtworkId, artwork, leftPct, topPct }: Props) => {
  const navigate = useNavigate();

  const handleGoToArtwork = () => {
    navigate(`/artworks/artwork/${selectedArtworkId}`);
  };

  return (
    <Box
      sx={{
        '&:hover .art-card-popup': {
          transform: 'translateY(-50%) translateX(0)',
          pointerEvents: 'all',
          opacity: 1,
        },
        '&:hover .art-thumb-wrap': { transform: 'scale(2.4)' },
        transform: 'translate(-50%, -50%)',
        justifyContent: 'center',
        position: 'absolute',
        alignItems: 'center',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        cursor: 'pointer',
        display: 'flex',
        zIndex: 25,
        ...particleKeyframes,
      }}
    >
      {/* thumbnail + particles */}
      <Box
        sx={{
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transformOrigin: 'center center',
          justifyContent: 'center',
          position: 'relative',
          alignItems: 'center',
          overflow: 'visible',
          display: 'flex',
          height: '28px',
          width: '28px',
        }}
        className="art-thumb-wrap"
      >
        {PARTICLES.map((p, i) => (
          <Box
            sx={{
              margin: `${-p.size / 2}px`,
              pointerEvents: 'none',
              height: `${p.size}px`,
              position: 'absolute',
              width: `${p.size}px`,
              borderRadius: '50%',
              animation: p.anim,
              background: p.bg,
              left: '50%',
              top: '50%',
              zIndex: 3,
            }}
            key={i}
          />
        ))}

        <Box
          sx={{
            position: 'relative',
            borderRadius: '50%',
            overflow: 'hidden',
            height: '28px',
            width: '28px',
            flexShrink: 0,
            zIndex: 2,
          }}
        >
          <Box
            sx={{ objectFit: 'cover', display: 'block', height: '100%', width: '100%' }}
            src={artwork.image}
            component="img"
          />
        </Box>
      </Box>

      {/* popup card */}
      <Box
        sx={{
          transition: 'opacity 0.2s ease, transform 0.2s ease',
          transform: 'translateY(-50%) translateX(8px)',
          background: NewColors().cardBackground,
          ...BoxShadowStyles,
          left: 'calc(100% + 18px)',
          pointerEvents: 'none',
          position: 'absolute',
          borderRadius: '14px',
          overflow: 'hidden',
          width: '280px',
          top: '-40px',
          opacity: 0,
        }}
        className="art-card-popup"
      >
        <Box
          sx={{
            background: NewColors().primary,
            display: 'inline-block',
            height: 'max-content',
            borderRadius: '10px',
            position: 'absolute',
            padding: '2px 8px',
            fontSize: '10px',
            fontWeight: 500,
            color: 'white',
            right: '6px',
            top: '6px',
            mb: '6px',
          }}
          component="span"
        >
          Current Artwork
        </Box>
        <Box
          sx={{ objectFit: 'contain', display: 'block', height: '140px', width: '100%' }}
          src={artwork.image}
          component="img"
        />
        <Box sx={{ padding: '12px' }}>
          <Box sx={{ justifyContent: 'space-between', display: 'flex' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 16,
                }}
                color={NewColors().alternativeColor}
              >
                {artwork.name}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                {artwork.artist}, {artwork.originalYear}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ mb: '8px', pt: '8px' }}>
            <Row value={artwork.price ? '$' + formatNumber(artwork.price) : '-'} label="Price" />
            <Row value={artwork.medium} label="Medium" />
            <Row value={artwork.style} label="Style" />
            <Row value={artwork.size} label="Size" />
            <Row value={artwork.condition} label="Condition" />
          </Box>
          <Button
            startIcon={<TrendUpIcon size={18} />}
            onClick={handleGoToArtwork}
            sx={{ height: '30px' }}
            variant="contained"
            size="small"
            fullWidth
          >
            View Valuation Report
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
