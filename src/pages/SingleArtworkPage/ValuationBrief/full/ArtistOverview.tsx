import { ReactNode, Fragment } from 'react';

import type { OverviewSource } from '../adapters';

import { SectionHeader, SectionBox, NoInfo, Icon } from './shared';
import { useSourcePop } from './sourcePopContext';
import { useM, A, C } from './util';

type Props = { items: { title: string; text: string; key: string }[]; sources: OverviewSource[]; galleries: string[]; take?: string; facts?: any; };

const citedIn = (t: string) => [...new Set((t.match(/\[(\d+(?:\s*,\s*\d+)*)\]/g) || []).flatMap((m) => (m.match(/\d+/g) || []).map(Number)))];
const domainOf = (u: string) => (u.match(/^https?:\/\/(?:www\.)?([^/]+)/) || [])[1] || '';

export const ArtistOverview = ({ galleries, sources, facts, items, take }: Props) => {
  const M = useM();
  const pop = useSourcePop();
  const srcBy = Object.fromEntries(sources.map((s) => [s.n, s]));

  const cite = (ns: number[]) => (
    <sup className="bio-cite">
      [
      {ns.map((n, i) => {
        const source = srcBy[n];
        return (
          <Fragment key={n}>
            {i > 0 && ', '}
            {source ? (
              <a
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                  e.preventDefault();
                  pop(e.currentTarget, { meta: domainOf(source.url), title: source.name, link: source.url, n });
                }}
                aria-label={`Source ${n}: ${source.name}`}
                rel="noopener noreferrer"
                title={source.name}
                target="_blank"
                href={source.url}
              >
                {n}
              </a>
            ) : n}
          </Fragment>
        );
      })}
      ]
    </sup>
  );

  // plain text -> paragraphs with *italic titles* and [n] markers
  const rich = (t: string) =>
    t.split(/\n{2,}/).map((para, pi) => {
      const parts: ReactNode[] = [];
      const re = /\*([^*]+)\*|\s*\[(\d+(?:\s*,\s*\d+)*)\]/g;
      let last = 0;
      let m: null | RegExpExecArray;
      while ((m = re.exec(para))) {
        if (m.index > last) parts.push(para.slice(last, m.index));
        parts.push(
          m[1] ? (
            <em style={{ color: C.tp }} key={m.index}>
              {m[1]}
            </em>
          ) : (
            <Fragment key={m.index}>{cite(m[2].split(/\s*,\s*/).map(Number))}</Fragment>
          ),
        );
        last = re.lastIndex;
      }
      parts.push(para.slice(last));
      return (
        <p key={pi}>
          {parts}
        </p>
      );
    });

  const head = (icon: string, label: string) => (
    <div style={{ alignItems: 'center', marginBottom: 8, display: 'flex', gap: 8 }}>
      <div style={{ backgroundColor: A(C.ts, '1c'), justifyContent: 'center', alignItems: 'center', borderRadius: '50%', display: 'flex', flex: 'none', height: 28, width: 28 }}>
        <Icon color={C.ts} name={icon} size={15} />
      </div>
      <p style={{ textTransform: 'uppercase', letterSpacing: '.06em', fontWeight: 600, fontSize: 11, color: C.ts, margin: 0 }}>{label}</p>
    </div>
  );
  const line = (main: ReactNode, detail: string, last: boolean, key: number) => (
    <div style={{ borderBottom: last ? 'none' : `1px dashed ${C.border}`, justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0', display: 'flex', gap: 10 }} key={key}>
      <p style={{ fontSize: M ? 13 : 14, lineHeight: 1.35, fontWeight: 600, minWidth: 0, margin: 0 }}>{main}</p>
      {detail && <p style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', flex: 'none', fontSize: 12, color: C.ts, margin: 0 }}>{detail}</p>}
    </div>
  );
  const col = (inner: ReactNode, i: number) => (
    <div style={{ borderTop: M && i > 1 ? `1px solid ${C.border}` : 'none', borderLeft: !M && i ? `1px solid ${C.border}` : 'none', padding: M ? 12 : '16px 20px', minWidth: 0 }} key={i}>
      {inner}
    </div>
  );
  const edu: any[] = facts?.education || [];
  const hasFacts = !!(facts?.born || facts?.lives || edu.length);
  const [livesCity, ...livesRest] = String(facts?.lives || '').split(', ');

  return (
    <SectionBox style={{ overflow: 'hidden' }}>
      <SectionHeader title="Artist overview" take={take} />
      {(hasFacts || galleries.length > 0) && (
        <div style={{ padding: M ? '0 12px 12px' : '0 24px 16px' }}>
          <div style={{ gridTemplateColumns: M ? '1fr 1fr' : hasFacts ? (galleries.length ? '0.8fr 0.9fr 1.7fr 1.3fr' : '0.8fr 0.9fr 1.7fr') : '1fr', backgroundColor: C.card, display: 'grid' }} className="bs">
            {hasFacts && [
              col(
                <>
                  {head('calendar', 'Born')}
                  {facts?.born && (
                    <>
                      <p style={{ fontSize: M ? 20 : 24, fontWeight: 700, lineHeight: 1.1, color: C.tp, margin: 0 }}>{facts.born.year}</p>
                      <p style={{ marginBottom: 0, fontSize: 13, marginTop: 4, color: C.ts }}>{facts.born.place}</p>
                    </>
                  )}
                </>,
                0,
              ),
              col(
                <>
                  {head('mapPin', 'Lives and works')}
                  <p style={{ fontSize: M ? 16 : 18, fontWeight: 700, lineHeight: 1.2, margin: 0 }}>{livesCity}</p>
                  <p style={{ marginBottom: 0, fontSize: 13, marginTop: 4, color: C.ts }}>{livesRest.join(', ')}</p>
                </>,
                1,
              ),
              col(
                <>
                  {head('gradCap', 'Education')}
                  {edu.map((e, i) =>
                    line(
                      <>
                        {e.degree && <span style={{ color: C.ts }}>{e.degree} · </span>}
                        {e.school}
                      </>,
                      e.year ? String(e.year) : '',
                      i === edu.length - 1,
                      i,
                    ),
                  )}
                </>,
                2,
              ),
            ]}
            {galleries.length > 0 &&
              col(
                <>
                  {head('buildings', 'Galleries')}
                  {galleries.map((g, i) => line(g, '', i === galleries.length - 1, i))}
                </>,
                3,
              )}
          </div>
        </div>
      )}
      <div className="bio-overview-content">
        {items.length ? (
          <div className="bs bio-topics">
            {items.map((item) => {
              const references = citedIn(item.text).map((n) => srcBy[n]).filter(Boolean);
              return (
                <section className="bio-topic" key={item.key}>
                  <h3>{item.title}</h3>
                  <div className="bio-topic-text">{rich(item.text)}</div>
                  {references.length > 0 && (
                    <details className="bio-sources">
                      <summary>
                        <span className="bio-show-sources">Show sources</span>
                        <span className="bio-hide-sources">Hide sources</span>
                        <span>· {references.length}</span>
                        <Icon name="caretDown" color="currentColor" size={14} />
                      </summary>
                      <ul>
                        {references.map(({ n, name, url }) => (
                          <li className="bio-src" key={n}>
                            <span className="bio-source-number">{n}</span>
                            <span>
                              <a rel="noopener noreferrer" target="_blank" className="u" href={url}>{name}</a>{' '}
                              <span className="bio-source-domain">{domainOf(url)}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </section>
              );
            })}
          </div>
        ) : <NoInfo />}
      </div>
    </SectionBox>
  );
};
