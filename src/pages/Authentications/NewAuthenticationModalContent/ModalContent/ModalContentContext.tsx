import { createContext, useContext, ReactNode, useState } from 'react';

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
  const [step1Data, setStep1Data] = useState(null);
  const [step2Data, setStep2Data] = useState({ purpose: null });
  const [step3Data, setStep3Data] = useState({ service: null });

  const contextData = {
    setIsLoading,
    setStep1Data,
    setStep3Data,
    setStep2Data,
    step3Data,
    isLoading,
    step2Data,
    step1Data,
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
