import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import {
  TradingPackageOptionsType,
  PaymentOptionsDataType,
  BillingHistoryType,
  PaymentMethodType,
} from './constants';
import { PurchaseCredits } from './PurchaseCredits';
import { BillingHistory } from './BillingHistory';
import { TradingPackage } from './TradingPackage';
import { PaymentMethod } from './PaymentMethod';
import { Header } from './Header';

import {
  getTradingPackageOptions,
  getPaymentOptions,
  getBillingHistory,
  getPaymentMethod,
} from '/src/services/paymentService';
import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx } from '/src/common/motion';

const Payment = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<null | PaymentMethodType>(null);
  const [billingHistory, setBillingHistory] = useState<BillingHistoryType[] | null>(null);
  const [paymentOptions, setPaymentOptions] = useState<null | PaymentOptionsDataType>(null);
  const [tradingPackageOptions, setTradingPackageOptions] = useState<null | TradingPackageOptionsType[]>(
    null,
  );

  const { isMobile } = useArtyContext();

  const paymentOptionsPost = async () => {
    try {
      const { data } = await getPaymentOptions();
      setPaymentOptions(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  const paymentMethodPost = async () => {
    try {
      const { data } = await getPaymentMethod();
      setPaymentMethod(data[0]);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  const billingHistoryPost = async () => {
    try {
      const { data } = await getBillingHistory();
      setBillingHistory(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  const tradingPackageOptionsPost = async () => {
    try {
      const { data } = await getTradingPackageOptions();
      setTradingPackageOptions(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await paymentOptionsPost();
      await paymentMethodPost();
      await billingHistoryPost();
      await tradingPackageOptionsPost();
      setIsPageLoading(false);
    })();
  }, []);

  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      {isPageLoading ? (
        <LayoutLoader />
      ) : (
        <Box
          sx={{
            ...enterSx('fadeUp'),
            gap: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            padding: '12px',
            display: 'flex',
            width: '100%',
          }}
        >
          <Header />
          <PurchaseCredits paymentOptions={paymentOptions} />
          <TradingPackage tradingPackageOptions={tradingPackageOptions} />
          <PaymentMethod setPaymentMethod={setPaymentMethod} paymentMethod={paymentMethod} />
          <BillingHistory billingHistory={billingHistory} />
        </Box>
      )}
    </Box>
  );
};

export default Payment;
