import { ArticleIcon, MoneyIcon, BankIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenDocumentsCountModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const DocumentsCountModalContent = ({ setOpenDocumentsCountModal }: Props) => {
  const handleCloseModal = () => {
    setOpenDocumentsCountModal(false);
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px' }}>
      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Documents
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Libre Caslon Display',
          fontWeight: 400,
          fontSize: 36,
        }}
      >
        Missing a document?
      </Typography>
      <Typography
        sx={{
          fontSize: 14,
          mt: '12px',
        }}
        color={NewColors().textSecondary}
      >
        Most artists find what they need in a few minutes:
      </Typography>

      <Box
        sx={{
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '12px',
        }}
      >
        <BankIcon color={NewColors().primary} size={20} />
        <Typography
          sx={{
            width: 'calc(100% - 28px)',
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
            color={NewColors().textPrimary}
            component={'span'}
          >
            Sold through a gallery or marketplace?
          </Typography>{' '}
          Ask for the sales statement or payout report for this work.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '24px',
        }}
      >
        <MoneyIcon color={NewColors().primary} size={20} />
        <Typography
          sx={{
            width: 'calc(100% - 28px)',
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
            color={NewColors().textPrimary}
            component={'span'}
          >
            Paid by transfer, card or PayPal?
          </Typography>{' '}
          Download the confirmation from your banking or PayPal app. A screenshot is fine if the amount, date
          and names are readable.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '12px',
        }}
      >
        <ArticleIcon color={NewColors().primary} size={20} />
        <Typography
          sx={{
            width: 'calc(100% - 28px)',
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
            color={NewColors().textPrimary}
            component={'span'}
          >
            Paid in cash?
          </Typography>{' '}
          A receipt signed by the buyer can be your record of payment.
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: `${NewColors().borderColor + 60}`,
          border: `1px solid ${NewColors().borderColor}`,
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '12px',
          mb: '12px',
        }}
      >
        <InfoIcon color={NewColors().textSecondary} size={16} />
        <Typography
          sx={{
            width: 'calc(100% - 24px)',
            fontSize: 14,
            mt: '-2px',
          }}
          color={NewColors().textSecondary}
        >
          Two copies of the same file, or files from a different sale, can’t be used to verify this sale.
        </Typography>
      </Box>
      <Box
        sx={{
          borderTop: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'space-between',
          display: 'flex',
          pt: '12px',
        }}
      >
        <Box></Box>
        <Button onClick={handleCloseModal} variant="contained">
          Back to documents
        </Button>
      </Box>
    </Box>
  );
};
