/**
 * The small card that opens on a citation marker ([n]): the source's name, its domain or year and
 * pages, and a link to it. One card for the whole page; Escape, a click elsewhere or scrolling close it.
 */
import { useCallback, ReactNode, useEffect, useState, useRef } from 'react';

import { PopContext, type Card } from './sourcePopContext';
import { Icon } from './shared';

type Pop = { left: number; top: number; card: Card; };



export const SourcePopProvider = ({ children }: { children: ReactNode }) => {
  const [pop, setPop] = useState<null | Pop>(null);
  const ref = useRef<HTMLDivElement>(null);

  const open = useCallback((anchor: HTMLElement, card: Card) => {
    const r = anchor.getBoundingClientRect();
    const w = Math.min(300, window.innerWidth - 24);
    setPop({ left: Math.max(12, Math.min(r.left - w / 2 + r.width / 2, window.innerWidth - w - 12)), top: r.bottom + 8, card });
  }, []);

  useEffect(() => {
    if (!pop) return undefined;
    ref.current?.querySelector('a')?.focus({ preventScroll: true });
    const close = () => setPop(null);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!ref.current?.contains(t) && !t.closest('.bio-cite a, .ir-cite a')) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('scroll', close, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('scroll', close);
    };
  }, [pop]);

  return (
    <PopContext.Provider value={open}>
      {children}
      {pop && (
        <div style={{ width: Math.min(300, window.innerWidth - 24), position: 'fixed', left: pop.left, top: pop.top }} role="dialog" id="bio-pop" ref={ref}>
          <div style={{ alignItems: 'flex-start', marginBottom: 6, display: 'flex', gap: 8 }}>
            <span style={{ color: 'var(--alt)', lineHeight: '20px', fontWeight: 700, fontSize: 12 }}>{pop.card.n}</span>
            <b style={{ lineHeight: '20px', fontSize: 14 }}>{pop.card.title}</b>
          </div>
          {pop.card.meta && <div style={{ overflowWrap: 'anywhere', color: 'var(--ts)', marginBottom: 10, fontSize: 12 }}>{pop.card.meta}</div>}
          {pop.card.link ? (
            <a
              style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--alt)', fontWeight: 600, fontSize: 13, gap: 6 }}
              rel="noopener noreferrer"
              href={pop.card.link}
              target="_blank"
            >
              Open source <Icon color="var(--alt)" name="arrowRight" size={14} />
            </a>
          ) : (
            <span style={{ color: 'var(--ts)', fontWeight: 600, fontSize: 12 }}>Arty Traders data · no link</span>
          )}
        </div>
      )}
    </PopContext.Provider>
  );
};
