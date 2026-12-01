import { ArtworkType } from '../../constants';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';

type Props = { artwork: ArtworkType };

export const FirstNameCell = ({ artwork }: Props) => {
  return (
    <>
      <FadeInBackgroundImage
        sx={{
          backgroundColor: 'transparent',
          borderRadius: '4px',
          cursor: 'pointer',
          height: '56px',
          width: '56px',
        }}
        src={artwork.s3Url}
      />
    </>
  );
};
