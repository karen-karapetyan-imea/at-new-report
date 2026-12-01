import { useState } from 'react';

import { InvitationDataType } from '../constants';
import { SecondPage } from './SecondPage';
import { FirstPage } from './FirstPage';

type Props = { invitationData: InvitationDataType | null };

export const NewUserInvitation = ({ invitationData }: Props) => {
  const [isFirstPage, setIsFirstPage] = useState(true);

  return (
    <>
      {isFirstPage ? (
        <FirstPage invitationData={invitationData} setIsFirstPage={setIsFirstPage} />
      ) : (
        <SecondPage userEmail={invitationData?.invitedEmail as string} />
      )}
    </>
  );
};
