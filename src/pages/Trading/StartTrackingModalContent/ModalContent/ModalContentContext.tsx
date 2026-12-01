import { createContext, useContext, ReactNode, useState } from 'react';

import { CollectionsDataType } from '/src/pages/Collections/constants';
import { ArtworksDataType } from '/src/pages/Artworks/constants';
type CreateNodeContextType = {
  [propKey: string]: any;
};
const ModalContentContext = createContext({} as CreateNodeContextType);

type Props = {
  children: any;
};

export const ModalContentContextProvider = ({ children }: Props): ReactNode => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [trackingName, setTrackingName] = useState('');
  const [trackingType, setTrackingType] = useState('');
  const [invalidName, setInvalidName] = useState(false);
  const [artworksData, setArtworksData] = useState<ArtworksDataType | null>(null);
  const [collectionsData, setCollectionsData] = useState<CollectionsDataType | null>(null);
  const [selectedArtworkId, setSelectedArtworkId] = useState('');
  const [selectedCollectionId, setSelectedCollectionId] = useState('');
  const [selectedArtworksCount, setSelectedArtworksCount] = useState(0);
  const [selectedName, setSelectedName] = useState('');

  const contextData = {
    setSelectedArtworksCount,
    setSelectedCollectionId,
    selectedArtworksCount,
    selectedCollectionId,
    setSelectedArtworkId,
    setCollectionsData,
    selectedArtworkId,
    setSelectedName,
    setTrackingName,
    setTrackingType,
    setArtworksData,
    collectionsData,
    setInvalidName,
    selectedName,
    artworksData,
    trackingName,
    trackingType,
    setIsLoading,
    invalidName,
    isLoading,
    setStep,
    step,
  };

  return <ModalContentContext.Provider value={contextData}>{children}</ModalContentContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useModalContentContext = () => {
  const contextData = useContext(ModalContentContext);
  return contextData;
};
