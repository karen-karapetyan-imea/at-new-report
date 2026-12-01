import { Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

import { C } from './util';
import { CropImg } from './CropImg';

const CONDITIONS: [string, string][] = [
  ['Poor', C.invalid],
  ['Fair', C.primary],
  ['Good', C.alt],
  ['Excellent', C.alt],
];

export const WorkSection = ({ title, image, d }: { title: string; image: string; d: any }) => {
  const ad = d.artworkDetails || {};
  const ci = CONDITIONS.findIndex((c) => c[0] === ad.condition);
  const cc = ci >= 0 ? CONDITIONS[ci][1] : C.ts;
  const dims = d.inputDimensions?.width && d.inputDimensions?.height ? `${d.inputDimensions.width} × ${d.inputDimensions.height} cm` : '–';
  const photo = <span className="wk-note">from the photo</span>;
  const Row = ({ children, label }: { children: React.ReactNode; label: string }) => (
    <div className="wk-row">
      <span className="wk-l">{label}</span>
      <div className="wk-v">{children}</div>
    </div>
  );
  return (
    <Box
      sx={{ ...BoxShadowStyles, backgroundColor: NewColors().mineBackground }}
      aria-labelledby="artwork-report-title"
      className="vb-work"
      component="section"
      id="g-work"
    >
      <div className="wk">
        {image && (
          <figure className="wk-img">
            <div className="wk-plain">
              <CropImg alt={d.artist ? `${title} by ${d.artist}` : title} crop={d.inputImageCrop} fit="contain" src={image} />
            </div>
          </figure>
        )}
        <div>
          <header className="wk-identity">
            <h2 id="artwork-report-title" className="wk-title">{title}</h2>
            {d.artist && <div className="wk-artist">{d.artist}</div>}
          </header>
          <div className="wk-facts">
            <Row label="Year">{d.inputYear || '–'}</Row>
            <Row label="Size">{dims}</Row>
            <Row label="Medium">{ad.medium}</Row>
            <Row label="Style">{ad.style}</Row>
            <Row label="Condition">
              <span aria-label={`Condition: ${ad.condition} of Poor, Fair, Good, Excellent`} className="wk-cond" role="img">
                {CONDITIONS.map((c, i) => (
                  <i style={{ background: i <= ci ? cc : 'var(--rule)' }} key={c[0]} />
                ))}
              </span>
              <span style={{ fontWeight: 600, color: cc }}>{ad.condition || '–'}</span>
              {photo}
            </Row>
            <Row label="Signature">
              {ad.signature}
              {photo}
            </Row>
          </div>
        </div>
      </div>
    </Box>
  );
};
