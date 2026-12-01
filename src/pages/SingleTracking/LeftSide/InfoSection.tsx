import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import { ImagesSquareIcon, ChartBarIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { CollectionItemType } from '../../Collections/constants';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { singleCollection: CollectionItemType | null };

export const InfoSection = ({ singleCollection }: Props) => {
  const navigate = useNavigate();

  const handleGoToCollectionPage = () => {
    navigate(`/collections/collection/${singleCollection?.id}`);
  };

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().dividerColor}`,
        flexDirection: 'column',
        paddingBottom: '12px',
        display: 'flex',
        width: '100%',
        gap: '12px',
        mb: '12px',
      }}
    >
      <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
        <ImagesSquareIcon color={NewColors().alternativeColor} size={18} />
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          Modern Art Collection
        </Typography>
      </Box>

      <Box
        sx={{
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
          <ChartBarIcon color={NewColors().alternativeColor} size={16} />
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Collection Overview
          </Typography>
        </Box>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 12,
            mt: '12px',
            mb: '8px',
          }}
        >
          Performance Metrics
        </Typography>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Total Value
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
            color={NewColors().alternativeColor}
            component={'span'}
          >
            {singleCollection?.value ? `$${singleCollection?.value.toFixed(2)}` : '-'}
          </Typography>
        </Box>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', marginY: '12px' }}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Artworks Count
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
            component={'span'}
          >
            {singleCollection?.artworksCount}
          </Typography>
        </Box>
        <Box
          sx={{
            borderBottom: `1px solid ${NewColors().dividerColor}`,
            justifyContent: 'space-between',
            paddingBottom: '16px',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Avg per Artwork
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
            color={NewColors().alternativeColor}
            component={'span'}
          >
            {singleCollection?.avgPerArtwork ? `$${singleCollection?.avgPerArtwork.toFixed(2)}` : '-'}
          </Typography>
        </Box>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 12,
            mt: '12px',
            mb: '8px',
          }}
        >
          Evaluation Status
        </Typography>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Evaluated
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
            color={NewColors().alternativeColor}
            component={'span'}
          >
            {singleCollection?.evaluatedCount || 0}
          </Typography>
        </Box>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', marginY: '12px' }}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Not Evaluated
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
            color={NewColors().primary}
            component={'span'}
          >
            {singleCollection?.notEvaluatedCount || 0}
          </Typography>
        </Box>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Evaluation Rate
          </Typography>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
            color={NewColors().primary}
            component={'span'}
          >
            {isNaN(
              (100 * singleCollection!.evaluatedCount) /
                (singleCollection!.evaluatedCount + singleCollection!.notEvaluatedCount),
            )
              ? 0
              : (
                  (100 * singleCollection!.evaluatedCount) /
                  (singleCollection!.evaluatedCount + singleCollection!.notEvaluatedCount)
                ).toFixed(0)}
            %
          </Typography>
        </Box>
      </Box>
      <Button
        startIcon={<RemoveRedEyeOutlinedIcon />}
        onClick={handleGoToCollectionPage}
        variant="contained"
        size="small"
      >
        View Collection
      </Button>
    </Box>
  );
};
