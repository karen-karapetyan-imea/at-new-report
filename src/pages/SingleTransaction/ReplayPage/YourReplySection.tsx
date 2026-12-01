import { CircularProgress, Typography, TextField, Button, Box } from '@mui/material';
import { PaperPlaneTiltIcon, UploadSimpleIcon } from '@phosphor-icons/react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

import styles from './styles.module.scss';

import { uploadVerificationDocuments } from '/src/services/verificationService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const YourReplySection = () => {
  const [replyFile, setReplyFile] = useState<File | null>();
  const [replyMessage, setReplyMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { isMobile } = useArtyContext();

  const { id } = useParams();

  // @ts-ignore
  const handleChangeReplyFile = (event) => {
    setReplyFile(event.target.files[0]);
  };

  const handleChangeReplyMessage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setReplyMessage(event.target.value);
  };

  const handleSendReply = async () => {
    setIsLoading(true);
    try {
      const formDocumentsData = new FormData();

      formDocumentsData.append('other', replyFile!);
      formDocumentsData.append('supportingNote', replyMessage || '');

      await uploadVerificationDocuments({ verificationId: id as string, payload: formDocumentsData });
      setIsLoading(false);
      window.location.reload();
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      toast.error('Fail');
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground + 50,
        border: `1px solid #6b728038`,
        flexDirection: 'column',
        borderRadius: '10px',
        padding: '12px',
        display: 'flex',
        width: '100%',
        mt: '12px',
      }}
    >
      <Typography
        sx={{
          fontWeight: 500,
        }}
      >
        Your reply
      </Typography>

      <div className={`${styles.file_area}`}>
        <label
          style={{
            cursor: 'pointer',
            width: '100%',
          }}
          htmlFor="payment-record-upload"
        >
          {replyFile ? (
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
              <Box
                sx={{
                  border: `1px solid ${NewColors().borderColor}`,
                  backgroundColor: NewColors().mineBackground,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '4px',
                  display: 'flex',
                  height: '42px',
                  padding: '4px',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  {replyFile.type.split('/')[1]}
                </Typography>
              </Box>
              <Box sx={{ alignItems: 'flex-start', flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    maxWidth: '310px',
                    fontSize: 12,
                  }}
                >
                  {replyFile.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  {Math.round(replyFile.size / 1024)}KB
                </Typography>
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              <div className={styles.label}>
                <div className={styles.browse_files}>
                  <Box
                    sx={{
                      alignItems: 'center',
                      display: 'flex',
                      gap: '12px',
                    }}
                  >
                    <Box sx={{}}>
                      <UploadSimpleIcon color={NewColors().textSecondary} size={22} />
                    </Box>
                    <Box>
                      <Typography>Add a file</Typography>
                      <Typography
                        sx={{
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        PDF, JPG, PNG or WebP · up to 10 MB
                      </Typography>
                    </Box>
                  </Box>
                </div>
              </div>
            </Box>
          )}

          <input
            className={styles.default_file_input}
            onChange={handleChangeReplyFile}
            accept=".png,.jpg,.webp,.pdf"
            id="payment-record-upload"
            disabled={isLoading}
            type="file"
            multiple
            hidden
          />
        </label>
      </div>

      <Typography
        sx={{
          fontSize: 14,
          mt: '12px',
        }}
      >
        Message{' '}
        <Typography
          sx={{
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
          component={'span'}
        >
          (optional)
        </Typography>
      </Typography>
      <TextField
        placeholder="For example: this is the gallery’s payout from 5 September."
        sx={{
          width: '100%',
          mt: '8px',
        }}
        onChange={handleChangeReplyMessage}
        value={replyMessage}
        disabled={isLoading}
        autoComplete="off"
        size="small"
        minRows={4}
        maxRows={4}
        multiline
      />
      <Box
        sx={{
          flexDirection: isMobile ? 'column-reverse' : 'row',
          alignItems: 'center',
          display: 'flex',
          gap: '12px',
          mt: '12px',
        }}
      >
        <Button
          endIcon={
            isLoading ? (
              <CircularProgress color="inherit" size={18} />
            ) : (
              <PaperPlaneTiltIcon weight="bold" size={16} />
            )
          }
          sx={{ width: isMobile ? '100%' : 'max-content' }}
          disabled={isLoading || !replyFile}
          onClick={handleSendReply}
          variant="contained"
          size="small"
        >
          Send reply
        </Button>
        <Typography
          sx={{
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
          component={'span'}
        >
          You can reply as often as you need to. The review continues once you send.
        </Typography>
      </Box>
    </Box>
  );
};
