import { createContext, useContext, ReactNode, useState } from 'react';

type SingleVerificationContextType = {
  [propKey: string]: any;
};

const SingleVerificationContext = createContext({} as SingleVerificationContextType);

type Props = {
  children: any;
};

export const SingleVerificationContextProvider = ({ children }: Props): ReactNode => {
  const [canConfirm, setCanConfirm] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [step1Data, setStep1Data] = useState({ aboutArtwork: { sizeUnit: 'CM' } });
  const [step1Errors, setStep1Errors] = useState({});
  const [step2Data, setStep2Data] = useState({ currency: 'USD' });
  const [step2Errors, setStep2Errors] = useState({});
  const [step3Data, setStep3Data] = useState(null);
  const [step3Errors, setStep3Errors] = useState({});
  const [step4Data, setStep4Data] = useState({
    imageDisplayPermissionAccepted: false,
    certVisibility: 'ONLY_ME',
    showArtworkImage: false,
    showSalePrice: true,
  });
  const [step4Errors, setStep4Errors] = useState({});

  const [submitVerificationData, setSubmitVerificationData] = useState(null);

  const contextData = {
    setSubmitVerificationData,
    submitVerificationData,
    setStep1Errors,
    setStep2Errors,
    setStep3Errors,
    setStep4Errors,
    setActiveStep,
    setCanConfirm,
    setStep1Data,
    setStep2Data,
    setStep3Data,
    setStep4Data,
    step4Errors,
    step1Errors,
    step2Errors,
    step3Errors,
    canConfirm,
    activeStep,
    step4Data,
    step3Data,
    step2Data,
    step1Data,
  };

  return (
    <SingleVerificationContext.Provider value={contextData}>{children}</SingleVerificationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSingleVerificationContext = () => {
  const contextData = useContext(SingleVerificationContext);
  return contextData;
};
