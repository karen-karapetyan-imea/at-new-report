import { useModalContentContext } from '../ModalContentContext';
import { ChooseArtwork } from './ChooseArtwork';
import { CreateArtwork } from './CreateArtwork';

export const Step3 = () => {
  const { artworkType } = useModalContentContext();

  return <>{artworkType === 'Existing' ? <ChooseArtwork /> : <CreateArtwork />}</>;
};
