import { createContext, useContext, ReactNode, useState } from 'react';

import { ArtworksDataType } from '/src/pages/Artworks/constants';
import { CountriesType } from '/src/pages/Onboarding/constants';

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
  const [valuationType, setValuationType] = useState('');
  const [artworkType, setArtworkType] = useState('');
  const [artworksData, setArtworksData] = useState<ArtworksDataType | null>(null);
  const [step3Data, setStep3Data] = useState({ existingArtwork: null, newArtwork: null });
  const [isBasicValuationArtwork, setIsBasicValuationArtwork] = useState(false);
  const [artistsData, setArtistsData] = useState<{ value: string; label: string }[] | null>(null);
  const [countries, setCountries] = useState<[] | CountriesType>([]);

  const contextData = {
    setIsBasicValuationArtwork,
    isBasicValuationArtwork,
    setValuationType,
    setArtworksData,
    setArtistsData,
    setArtworkType,
    valuationType,
    setStep3Data,
    setCountries,
    setIsLoading,
    artworksData,
    artworkType,
    artistsData,
    countries,
    step3Data,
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
