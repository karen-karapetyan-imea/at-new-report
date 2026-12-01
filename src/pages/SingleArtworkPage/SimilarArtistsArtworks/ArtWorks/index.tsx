import { ArtworkDataType } from '../ChartSection';
import { ArtworkItem } from './ArtworkItem';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { RevealGroup } from '/src/common/motion';

export const ArtWorks = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  return (
    <RevealGroup
      sx={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        borderBottom: `1px solid ${NewColors().borderColor}`,
        gridColumnGap: isMobile ? '12px' : '16px',
        gridRowGap: isMobile ? '12px' : '16px',
        paddingY: isMobile ? '12px' : '16px',
        justifyItems: 'center',
        gridAutoRows: '1fr',
        display: 'grid',
        width: '100%',
      }}
    >
      {singleArtworkValuationData.similarArtistArtworks?.artworks.map(
        (artwork: ArtworkDataType, index: number) => {
          return <ArtworkItem key={artwork.s3_image_url} artwork={artwork} index={index} />;
        },
      )}
    </RevealGroup>
  );
};
