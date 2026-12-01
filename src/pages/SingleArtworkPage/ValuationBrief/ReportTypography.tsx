import { TextAaIcon, XIcon } from '@phosphor-icons/react';
import { useEffect, useId, useRef, useState } from 'react';

export const REPORT_FONTS = [
  { id: 'original', name: 'Original', pairing: 'Libre Caslon + Libre Franklin' },
  { id: 'newsreader', name: 'Editorial', pairing: 'Newsreader + Libre Franklin' },
  { id: 'garamond', name: 'Catalogue', pairing: 'EB Garamond + IBM Plex Sans' },
  { id: 'source', name: 'Research', pairing: 'Source Serif 4 + Source Sans 3' },
] as const;

export type ReportFont = (typeof REPORT_FONTS)[number]['id'];
const STORAGE_KEY = 'valuation-report-font';

export function getReportFont(): ReportFont {
  const saved = localStorage.getItem(STORAGE_KEY);
  return REPORT_FONTS.find(({ id }) => id === saved)?.id ?? 'original';
}

const FONT_STYLESHEET =
  'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400&family=IBM+Plex+Sans:wght@400..700&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400&family=Source+Sans+3:wght@400..700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400&display=swap';

export function ReportTypography({ value, onChange }: { value: ReportFont; onChange: (font: ReportFont) => void }) {
  const [open, setOpen] = useState(false);
  const [loadFonts, setLoadFonts] = useState(value !== 'original');
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  return (
    <div className="vb-type-controls" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    }}>
      {loadFonts && <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />}
      <button
        ref={trigger}
        type="button"
        className="vb-type-trigger"
        aria-label="Report typography"
        aria-expanded={open}
        aria-controls={panelId}
        title="Report typography"
        onClick={() => {
          if (open) {
            close();
          } else {
            setLoadFonts(true);
            setOpen(true);
          }
        }}
      >
        <TextAaIcon size={22} aria-hidden="true" />
      </button>
      <aside id={panelId} className="vb-type-panel" aria-label="Report typography" hidden={!open}>
        <div className="vb-type-heading">
          <h2>Report typography</h2>
          <button ref={closeButton} type="button" aria-label="Close typography sidebar" onClick={close}>
            <XIcon size={18} aria-hidden="true" />
          </button>
        </div>
        <fieldset>
          <legend>Preview a font pairing</legend>
          {REPORT_FONTS.map(({ id, name, pairing }) => (
            <label key={id} className="vb-type-option">
              <input
                type="radio"
                name={panelId}
                checked={value === id}
                onChange={() => {
                  localStorage.setItem(STORAGE_KEY, id);
                  onChange(id);
                }}
              />
              <span><strong>{name}</strong><small>{pairing}</small></span>
            </label>
          ))}
        </fieldset>
      </aside>
    </div>
  );
}
