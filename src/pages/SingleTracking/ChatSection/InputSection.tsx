import { CircularProgress, TextField, Button, Box } from '@mui/material';
import { SetStateAction, ChangeEvent, Dispatch, useState } from 'react';
import { PaperPlaneRightIcon } from '@phosphor-icons/react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { MessageType } from '.';

import { startConversation, sendMessage } from '/src/services/trackingService';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setConversationData: Dispatch<SetStateAction<[] | MessageType[]>>;
  setConversationId: Dispatch<SetStateAction<null | number>>;
  conversationId: null | number;
};

export const InputSection = ({ setConversationData, setConversationId, conversationId }: Props) => {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { id } = useParams();

  const handleKeyDown = (event: any) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handelSendMessage();
    }
  };

  const handleChangeMessage = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setMessage(event.target.value);
  };

  const handelSendMessage = async () => {
    setIsLoading(true);
    try {
      let conversationCurrentId = conversationId;
      if (!conversationId) {
        const { data } = await startConversation(id!);
        setConversationId(data.conversationId);
        conversationCurrentId = data.conversationId;
      }

      await sendMessage({ conversationId: conversationCurrentId!, message });
      // @ts-ignore
      setConversationData((prev) => {
        return [...prev, { sender: 'visitor', content: message }];
      });
      setMessage('');
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        borderTop: `1px solid ${NewColors().borderColor}`,
        alignItems: 'center',
        display: 'flex',
        padding: '12px',
        width: '100%',
        gap: '8px',
      }}
    >
      <TextField
        placeholder="Type your message..."
        onChange={handleChangeMessage}
        onKeyDown={handleKeyDown}
        sx={{ width: '100%' }}
        disabled={isLoading}
        autoComplete="off"
        value={message}
        size="small"
        maxRows={5}
        multiline
      />
      <Button
        startIcon={
          isLoading ? (
            <CircularProgress color="inherit" size={20} />
          ) : (
            <PaperPlaneRightIcon weight="fill" size={24} />
          )
        }
        sx={{ width: '40px !important', height: '40px', padding: '0', pl: '12px' }}
        onClick={handelSendMessage}
        variant="contained"
      ></Button>
    </Box>
  );
};
