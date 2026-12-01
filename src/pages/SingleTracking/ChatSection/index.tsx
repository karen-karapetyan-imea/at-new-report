import React, { SetStateAction, useEffect, Dispatch, useState } from 'react';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';

import { ConversationSection } from './ConversationSection';
import { InputSection } from './InputSection';
import { ChatHeader } from './ChatHeader';

import { getConversation } from '/src/services/trackingService';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export type MessageType = {
  createdAt: Date;
  content: string;
  sender: string;
  id: number;
};

type Props = {
  setConversationId: Dispatch<SetStateAction<null | number>>;
  conversationId: null | number;
};

export const ChatSection = ({ setConversationId, conversationId }: Props) => {
  const [conversationData, setConversationData] = useState<[] | MessageType[]>([]);

  const getConversationData = async () => {
    try {
      const { data } = await getConversation(conversationId!);

      setConversationData(data.messages);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  useEffect(() => {
    if (!conversationId) {
      return;
    }
    getConversationData();
    const interval = setInterval(() => {
      // A background tab does not need fresh messages.
      if (document.hidden) {
        return;
      }
      getConversationData();
    }, 15000);
    return () => {
      clearInterval(interval);
    };
  }, [conversationId]);

  return (
    <Box
      sx={{
        width: '100%',
        ...BoxShadowStyles,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Box
        sx={{
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          borderRadius: '16px',
          overflow: 'hidden',
          width: '500px',
        }}
      >
        <ChatHeader />

        <ConversationSection conversationData={conversationData} />

        <InputSection
          setConversationData={setConversationData}
          setConversationId={setConversationId}
          conversationId={conversationId}
        />
      </Box>
    </Box>
  );
};
