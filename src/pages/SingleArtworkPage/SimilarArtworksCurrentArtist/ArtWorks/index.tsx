import { ArtworkItem } from './ArtworkItem';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { RevealGroup } from '/src/common/motion';

export type ArtworkType = {
  similarity_score: number;
  size_category: string;
  s3_image_url: string;
  artist_name: string;
  source_name: string;
  medium: string;
  status: string;
  source: string;
  title: string;
  price: string;
  size: string;
  year: number;
};

export const ArtWorks = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  return (
    <RevealGroup
      sx={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        padding: isMobile ? '0 12px 12px 12px' : '0 24px 24px 24px',
        borderBottom: `1px solid ${NewColors().borderColor}`,
        gridColumnGap: isMobile ? '12px' : '16px',
        gridRowGap: isMobile ? '12px' : '16px',
        justifyItems: 'center',
        gridAutoRows: '1fr',
        display: 'grid',
        width: '100%',
      }}
    >
      {singleArtworkValuationData.similarArtworksSameArtist?.artworks
        ?.filter((artwork: ArtworkType) => {
          return artwork.source.toLowerCase() !== 'private';
        })
        .map((artwork: ArtworkType, index: number) => {
          return <ArtworkItem key={artwork.s3_image_url} artwork={artwork} index={index} />;
        })}
    </RevealGroup>
  );
};
