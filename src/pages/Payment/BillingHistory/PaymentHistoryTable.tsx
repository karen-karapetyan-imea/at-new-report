import HighlightOffOutlinedIcon from '@mui/icons-material/HighlightOffOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { CreditCardIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { BillingHistoryType } from '../constants';

import { ScrollBarStylesGenerator, stringCapitalize } from '/src/utils';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { billingHistory: BillingHistoryType[] | null };

export const PaymentHistoryTable = ({ billingHistory }: Props) => {
  const { isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  return (
    <Box sx={{ overflowX: 'auto', width: '100%', ...BoxShadowStyles, mt: '12px' }}>
      <Box
        sx={{
          backgroundColor: colorMode === 'dark' ? NewColors().mineBackground : NewColors().blockBackground,
          minWidth: isMobile ? '1020px' : '720px',
          borderRadius: '16px 16px 0 0',
          p: '12px 12px 12px 24px',
          alignItems: 'center',
          display: 'flex',
          height: '41px',
        }}
      >
        <Typography
          sx={{
            width: isMobile ? '220px' : '25%',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          INVOICE ID
        </Typography>
        <Typography
          sx={{
            width: isMobile ? '160px' : '15%',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          DATE
        </Typography>
        <Typography
          sx={{
            width: isMobile ? '180px' : '15%',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          DESCRIPTION
        </Typography>
        <Typography
          sx={{
            width: isMobile ? '220px' : '15%',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          PAYMENT METHOD
        </Typography>
        <Typography
          sx={{
            width: isMobile ? '120px' : '15%',
            textAlign: 'center',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          AMOUNT
        </Typography>
        <Typography
          sx={{
            width: isMobile ? '120px' : '15%',
            textAlign: 'center',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          STATUS
        </Typography>
      </Box>
      <Box
        sx={{
          ...ScrollBarStylesGenerator('', '480px', '0px'),
          minWidth: isMobile ? '1020px' : '720px',
        }}
      >
        {billingHistory?.map((historyItem, index) => {
          return (
            <Box
              sx={{
                borderBottom:
                  index === billingHistory.length - 1 ? '' : `1px solid ${NewColors().borderColor}`,
                backgroundColor: colorMode === 'dark' ? NewColors().cardBackground + 50 : '',
                p: '12px 12px 12px 24px',
                alignItems: 'center',
                display: 'flex',
                height: '60px',
              }}
              key={index}
            >
              <Typography
                sx={{
                  width: isMobile ? '220px' : '25%',
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {historyItem?.invoice_id}
              </Typography>

              <Typography
                sx={{
                  width: isMobile ? '160px' : '15%',
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                {format(new Date(historyItem?.created_at as string), 'yyyy-MM-dd')}
              </Typography>

              <Typography
                sx={{
                  width: isMobile ? '180px' : '15%',
                  fontWeight: 400,
                  fontSize: 14,
                  pl: '4px',
                }}
                color={NewColors().textSecondary}
              >
                {historyItem.payment_type === 'CREDIT_PURCHASE'
                  ? 'Credits Purchase'
                  : historyItem.payment_type === 'SUBSCRIPTION'
                    ? 'Subscription'
                    : historyItem.payment_type === 'TRANSACTION_VERIFICATION'
                      ? 'Transaction Verification'
                      : 'None'}
              </Typography>

              <Box
                sx={{
                  width: isMobile ? '220px' : '15%',
                  justifyContent: 'start',
                  alignItems: 'center',
                  display: 'flex',
                  height: '24px',
                  gap: '8px',
                  pl: '6px',
                }}
              >
                <CreditCardIcon color={NewColors().textSecondary} size={22} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  {stringCapitalize(historyItem?.card_type)} ••{historyItem?.card_last4}
                </Typography>
              </Box>

              <Typography
                sx={{
                  width: isMobile ? '120px' : '15%',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: 14,
                  pl: '8px',
                }}
              >
                ${historyItem?.amount_cents / 100}
              </Typography>

              <Box
                sx={{
                  width: isMobile ? '120px' : '15%',
                  justifyContent: 'center',
                  display: 'flex',
                  pl: '22px',
                }}
              >
                {historyItem?.status === 'SUCCEEDED' ? (
                  <Box
                    sx={{
                      backgroundColor: NewColors().alternativeColor + 20,
                      color: NewColors().alternativeColor,
                      width: 'max-content',
                      borderRadius: '10px',
                      padding: '4px 8px',
                      display: 'flex',
                      gap: '6px',
                    }}
                  >
                    <TaskAltOutlinedIcon sx={{ fontSize: '16px' }} />
                    <Typography
                      sx={{
                        color: 'inherit',
                        fontWeight: 500,
                        fontSize: 12,
                      }}
                    >
                      Paid
                    </Typography>
                  </Box>
                ) : historyItem?.status === 'FAILED' ? (
                  <Box
                    sx={{
                      backgroundColor: NewColors().invalid + 20,
                      color: NewColors().invalid,
                      width: 'max-content',
                      borderRadius: '10px',
                      padding: '4px 8px',
                      display: 'flex',
                      gap: '6px',
                    }}
                  >
                    <HighlightOffOutlinedIcon sx={{ fontSize: '16px' }} />
                    <Typography
                      sx={{
                        color: 'inherit',
                        fontWeight: 700,
                        fontSize: 12,
                      }}
                    >
                      Failed
                    </Typography>
                  </Box>
                ) : null}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
