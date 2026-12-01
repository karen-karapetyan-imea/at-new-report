import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { ModalContentContextProvider } from './NewAuthenticationModalContent/ModalContent/ModalContentContext';
import { NewAuthenticationModalContent } from './NewAuthenticationModalContent';
import { AuthenticationsTable } from './AuthenticationsTable';
import { NoAuthentications } from './NoAuthentications';
import { AuthenticationDataType } from './constants';
import { Header } from './Header';

import { TableSkeleton } from '/src/common/components/UI-Components/PageSkeletons';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getAuthenticationsData } from '/src/services/authenticationsService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';

const Authentications = () => {
  const [openCreateNewAuthenticationModal, setOpenNewAuthenticationModal] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [reloadPage, setReloadPage] = useState(false);
  const [authenticationData, setAuthenticationData] = useState<AuthenticationDataType[] | null>(null);

  const getAuthentications = async () => {
    setIsPageLoading(true);
    try {
      const { data } = await getAuthenticationsData();
      setAuthenticationData(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getAuthentications();
      setIsPageLoading(false);
    })();
  }, []);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      await getAuthentications();
      setIsPageLoading(false);
      setReloadPage(false);
    })();
  }, [reloadPage]);

  return (
    <>
      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          height: '100%',
          width: '100%',
        }}
      >
        {isPageLoading ? (
          <TableSkeleton />
        ) : (
          <>
            <Header setOpenNewAuthenticationModal={setOpenNewAuthenticationModal} />
            {authenticationData?.length ? (
              <AuthenticationsTable authenticationData={authenticationData} />
            ) : (
              <NoAuthentications setOpenNewAuthenticationModal={setOpenNewAuthenticationModal} />
            )}
          </>
        )}
      </Box>
      <CommonModal
        modalContent={
          <ModalContentContextProvider>
            <NewAuthenticationModalContent
              setOpenNewAuthenticationModal={setOpenNewAuthenticationModal}
              setReloadPage={setReloadPage}
            />
          </ModalContentContextProvider>
        }
        setOpenModal={setOpenNewAuthenticationModal}
        open={openCreateNewAuthenticationModal}
        closeOnEscape={false}
        width="750px"
        padding="0"
      />
    </>
  );
};

export default Authentications;
