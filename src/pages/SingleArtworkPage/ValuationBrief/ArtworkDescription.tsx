import { Box } from '@mui/material';

import { SectionHeader } from '../UI/SectionHeader';
import { safeHTML } from './full/util';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { description?: string; reasoning?: string };

export const ArtworkDescription = ({ description, reasoning }: Props) => (
  <Box
    sx={{ ...BoxShadowStyles, backgroundColor: NewColors().mineBackground }}
    aria-label="Artwork Description"
    className="vb-description"
    component="section"
    id="vb-description"
  >
    <SectionHeader title="Artwork Description" />
    <div className="vb-description-body">
      {description && (
        <div dangerouslySetInnerHTML={{ __html: safeHTML(description) }} className="html-a wk-desc" />
      )}
      {reasoning && (
        <p className="wk-why">
          <span className="eyebrow">What it suggests</span>
          {reasoning}
        </p>
      )}
    </div>
  </Box>
);
