import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { InviteModalContent } from './InviteModalContent';
import { NoMembersPage } from './NoMembersPage';
import { MembersTable } from './MembersTable';
import { TeamMemberType } from './constants';
import { PageHeader } from './PageHeader';

import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getAllMembers } from '/src/services/workspacesService';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { enterSx } from '/src/common/motion';

const TeamAccess = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [reloadPage, setReloadPage] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [membersData, setMembersData] = useState<[] | TeamMemberType[]>([]);

  const getMembers = async () => {
    try {
      setIsTableLoading(true);
      const { data } = await getAllMembers();
      setMembersData(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsTableLoading(false);
      setIsPageLoading(false);
    }
  };

  useEffect(() => {
    getMembers();
  }, []);

  useDidUpdate(() => {
    (async () => {
      if (!reloadPage) {
        return;
      }
      getMembers();
      setReloadPage(false);
    })();
  }, [reloadPage]);

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', height: '100%', width: '100%' }}>
      {isPageLoading ? (
        <LayoutLoader />
      ) : (
        <>
          <PageHeader setOpenModal={setOpenModal} />
          <Box
            sx={{
              ...enterSx('fadeIn'),
              height: 'calc(100% - 80px)',
              flexDirection: 'column',
              padding: '0 12px',
              display: 'flex',
              width: '100%',
            }}
          >
            {(!membersData || !membersData.length) && !isTableLoading ? (
              <NoMembersPage setOpenModal={setOpenModal} />
            ) : (
              <MembersTable
                isTableLoading={isTableLoading}
                setReloadPage={setReloadPage}
                membersData={membersData}
              />
            )}
          </Box>
        </>
      )}
      <CommonModal
        modalContent={<InviteModalContent setReloadPage={setReloadPage} setOpenModal={setOpenModal} />}
        setOpenModal={setOpenModal}
        open={openModal}
        width="1000px"
        padding="0px"
      />
    </Box>
  );
};

export default TeamAccess;
