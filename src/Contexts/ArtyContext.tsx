import { createContext, useContext, ReactNode, useState } from 'react';
import { useMediaQuery, useTheme } from '@mui/material';

import { ArtworksDataType } from '../pages/Artworks/constants';

type ArtyContextType = {
  [propKey: string]: any;
};

const ArtyContext = createContext({} as ArtyContextType);

type Props = {
  children: any;
};

export const ArtyContextProvider = ({ children }: Props): ReactNode => {
  const theme = useTheme();

  const [artworksData, setArtworksData] = useState<ArtworksDataType | null>(null);
  const [hoveredArtworkId, setHoveredArtworkId] = useState<null | string>(null);
  const [imgURL, setImgURL] = useState('');
  const [base64URL, setBase64URL] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isMobile, setIsMobile] = useState(useMediaQuery(theme.breakpoints.down('sm')));

  const contextData = {
    setHoveredArtworkId,
    hoveredArtworkId,
    setArtworksData,
    setBase64URL,
    artworksData,
    setIsMobile,
    base64URL,
    setImgURL,
    isMobile,
    setFile,
    imgURL,
    file,
  };

  return <ArtyContext.Provider value={contextData}>{children}</ArtyContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useArtyContext = () => {
  const contextData = useContext(ArtyContext);
  return contextData;
};
