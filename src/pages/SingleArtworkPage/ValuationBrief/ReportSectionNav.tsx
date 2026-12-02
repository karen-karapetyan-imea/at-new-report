import { useEffect, useRef, useState } from 'react';

import { type CropBox, CropImg } from './full/CropImg';
import { REPORT_GROUPS } from './full/groups';

const SECTIONS = [
  { id: 'g-work', label: 'The work', title: 'The artwork itself' },
  { id: 'vb-description', label: 'Artwork Description' },
  { id: 'vb-price', label: 'Price Valuation' },
  { id: 'vb-tracking', label: 'LiveTracking' },
  { id: 'full-start', label: 'Full valuation', title: 'The full valuation' },
  ...REPORT_GROUPS.filter(({ id }) => id !== 'work').flatMap(({ id, short, title }) => [
    ...(id === 'next' ? [{ id: 'vb-top', label: 'Summary', title: 'Valuation summary' }] : []),
    { id: `g-${id}`, label: short, title },
  ]),
  { id: 'g-act', label: 'Next steps', title: 'What you can do next' },
];

type Props = {
  hasDescription: boolean;
  crop?: CropBox | null;
  artist?: string;
  title: string;
  image: string;
};

const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

export const ReportSectionNav = ({ hasDescription, artist, image, title, crop }: Props) => {
  const stickyRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const clickedSection = useRef('');
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const sticky = stickyRef.current;
    const bar = barRef.current;
    const report = sticky?.parentElement;
    const overview = report?.querySelector<HTMLElement>('#g-work');
    if (!sticky || !bar || !report || !overview) return;

    const scroller = report.closest('main');
    const sections = SECTIONS.map(({ id }) => report.querySelector<HTMLElement>(`#${id}`))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    let anchorOffset = 0;
    const measureOffset = () => {
      const toolbarSpace = scroller ? parseFloat(getComputedStyle(scroller).paddingTop) : 0;
      anchorOffset = toolbarSpace + bar.offsetHeight + 8;
      report.style.setProperty('--report-anchor-offset', `${anchorOffset}px`);
    };

    const update = () => {
      frame = 0;
      const scrollerTop = scroller?.getBoundingClientRect().top ?? 0;
      const sectionLine = scrollerTop + anchorOffset + 2;
      setVisible(overview.getBoundingClientRect().bottom <= sectionLine);
      let current = '';
      let nearestTop = -Infinity;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top > sectionLine) continue;
        // The Description and Price Valuation cards share a row on desktop.
        if (top > nearestTop || (top === nearestTop && section.id === clickedSection.current)) {
          nearestTop = top;
          current = section.id;
        }
      }
      setActiveId(current);
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const scrollTarget = scroller ?? window;
    scrollTarget.addEventListener('scroll', requestUpdate, { passive: true });
    const resize = new ResizeObserver(() => {
      measureOffset();
      requestUpdate();
    });
    resize.observe(bar);
    resize.observe(report);
    resize.observe(overview);
    if (scroller) resize.observe(scroller);
    measureOffset();
    update();

    return () => {
      scrollTarget.removeEventListener('scroll', requestUpdate);
      resize.disconnect();
      cancelAnimationFrame(frame);
      report.style.removeProperty('--report-anchor-offset');
    };
  }, [hasDescription]);

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector('a[aria-current="location"]');
    if (!visible || !nav || !active) return;
    const link = active.getBoundingClientRect();
    const bounds = nav.getBoundingClientRect();
    if (link.left >= bounds.left && link.right <= bounds.right) return;
    nav.scrollBy({ left: link.left - bounds.left - (nav.clientWidth - link.width) / 2, behavior: scrollBehavior() });
  }, [activeId, visible]);

  return (
    <div className="vb-sticky" ref={stickyRef}>
      <div ref={barRef} className={`minibar${visible ? ' show' : ''}`} inert={!visible}>
        <div className="minibar-in">
          <div className="mb-identity">
            {image && <CropImg style={{ borderRadius: 2, flex: 'none', height: 34, width: 34 }} crop={crop} src={image} fit="cover" />}
            <div className="mb-names">
              <div className="mb-title" title={title}>{title}</div>
              {artist && <div className="mb-artist">{artist}</div>}
            </div>
          </div>
          <nav aria-label="Valuation report sections" className="mb-nav" ref={navRef}>
            {SECTIONS.filter(({ id }) => id !== 'vb-description' || hasDescription).map(({ id, label, title }) => (
              <a
                aria-current={activeId === id ? 'location' : undefined}
                href={`#${id}`}
                key={id}
                title={title}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                  const section = stickyRef.current?.parentElement?.querySelector(`#${id}`);
                  if (!section) return;
                  event.preventDefault();
                  clickedSection.current = id;
                  setActiveId(id);
                  section.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};
