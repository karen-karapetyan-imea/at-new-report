import { createContext, useContext, ReactNode, useState } from 'react';

type SingleArtworkContextType = {
  [propKey: string]: any;
};

const SingleArtworkContext = createContext({} as SingleArtworkContextType);

type Props = {
  children: any;
};

export const SingleArtworkContextProvider = ({ children }: Props): ReactNode => {
  const [singleArtworkData, setSingleArtworkData] = useState(null);
  const [valuationRating, setValuationRating] = useState(null);
  const [singleArtworkValuationData, setSingleArtworkValuationData] = useState(null);

  const contextData = {
    setSingleArtworkValuationData,
    singleArtworkValuationData,
    setSingleArtworkData,
    setValuationRating,
    singleArtworkData,
    valuationRating,
  };

  return <SingleArtworkContext.Provider value={contextData}>{children}</SingleArtworkContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSingleArtworkContext = () => {
  const contextData = useContext(SingleArtworkContext);
  return contextData;
};
