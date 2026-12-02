import { Button } from '@mui/material';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import { RequestModalContent } from '../../SimilarArtworksCurrentArtist/ArtWorks/RequestModalContent';
import { imageOf } from '../adapters';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { NewColors } from '/src/globalStyles/colors';
import { VIEWER } from '/src/constants';

type Artwork = {
  title: string;
  artist_name?: string;
  s3_image_url?: string;
  image_url?: string;
  image?: string;
};

export const useArtworkAcquisition = (fallbackArtist = '') => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<{
    title: string;
    artist_name: string;
    s3_image_url: string;
  } | null>(null);
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const acquireButton = (artwork: Artwork) => (
    <Button
      endIcon={<ArrowRightIcon weight="bold" size={16} />}
      sx={{ backgroundColor: NewColors().alternativeColor }}
      disabled={currentWorkspaceUserRole === VIEWER}
      onClick={() => {
        setSelectedArtwork({
          title: artwork.title,
          artist_name: artwork.artist_name || fallbackArtist,
          s3_image_url: imageOf(artwork),
        });
        setIsOpen(true);
      }}
      variant="contained"
      color="secondary"
      fullWidth
    >
      Acquire Artwork
    </Button>
  );

  const acquisitionDialog = selectedArtwork && (
    <CommonModal
      modalContent={<RequestModalContent setOpenModal={setIsOpen} artwork={selectedArtwork} />}
      setOpenModal={setIsOpen}
      open={isOpen}
      padding="12px"
      width="650px"
    />
  );

  return { acquireButton, acquisitionDialog };
};
