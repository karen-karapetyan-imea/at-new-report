import { Typography, Box } from '@mui/material';
import { useEffect, useRef } from 'react';
import { format } from 'date-fns';

import { MessageType } from '.';

import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  conversationData: MessageType[] | null;
};

export const ConversationSection = ({ conversationData }: Props) => {
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTimeout(() => {
      if (boxRef.current) {
        boxRef.current.scrollTop = boxRef.current.scrollHeight;
      }
    }, 400);
  }, [conversationData?.length]);

  return (
    <Box
      sx={{
        padding: '8px 8px 0 8px',
        flex: 1,
        ...ScrollBarStylesGenerator('400px'),
      }}
      ref={boxRef}
    >
      {conversationData?.map((message) => {
        const isVisitor = message.sender === 'visitor';
        return (
          <Box
            sx={{
              ml: isVisitor ? 'auto' : '0px',
              flexDirection: 'column',
              display: 'flex',
              maxWidth: '80%',
              mb: '12px',
            }}
            key={message.id || message.content}
          >
            <Box
              sx={{
                bgcolor: isVisitor ? NewColors().primary : NewColors().secondary,
                borderRadius: '12px',
                padding: '12px',
                width: '100%',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color="white"
              >
                {message.content}
              </Typography>
            </Box>
            {message.createdAt && (
              <Typography
                sx={{
                  textAlign: isVisitor ? 'right' : 'left',
                  fontWeight: 400,
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                {format(message.createdAt, 'MMM dd, yyyy HH:mm')}
              </Typography>
            )}
          </Box>
        );
      })}
    </Box>
  );
};
