import { ArrowSquareOutIcon } from '@phosphor-icons/react';
import { type CSSProperties, type ReactNode, useState } from 'react';

import { rkA, rkB, rkC, rkN } from '../ramp';
import { SectionHeader, ShowMoreBar, SectionBox, Icon } from './shared';

type Venue = { name: string; role: string; url?: string };
type ColumnKey = 'galleries' | 'auctions' | 'museums' | 'online_marketplaces';
type Channels = Partial<Record<ColumnKey, Venue[]>> & {
  official_website?: { url?: string };
  wikipedia?: { found?: boolean; url?: string };
};
type Column = {
  roles: [key: string, label: string][];
  color: (index: number, count: number) => string;
  title: string;
  key: ColumnKey;
};

// The first role in each list is the one counted in the overview.
const COLUMNS: Column[] = [
  {
    roles: [
      ['represents', 'Represents the artist'],
      ['gallery', 'Other gallery'],
      ['secondary', 'Secondary dealer'],
      ['publisher', 'Print publisher'],
    ],
    color: rkA,
    title: 'Galleries',
    key: 'galleries',
  },
  {
    roles: [
      ['house', 'Auction house'],
      ['database', 'Price database'],
    ],
    color: rkB,
    title: 'Auctions',
    key: 'auctions',
  },
  {
    roles: [
      ['collection', 'In the collection'],
      ['exhibited', 'Exhibited'],
      ['foundation', 'Foundation'],
      ['public_art', 'Public art'],
    ],
    color: rkC,
    title: 'Museums & institutions',
    key: 'museums',
  },
  {
    roles: [
      ['marketplace', 'Marketplace'],
      ['editions', 'Editions shop'],
    ],
    color: rkN,
    title: 'Online marketplaces',
    key: 'online_marketplaces',
  },
];

const WikiMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" height="19" width="19">
    <circle strokeWidth="1.6" stroke="currentColor" fill="none" cx="12" cy="12" r="11" />
    <text fontFamily="Georgia, 'Times New Roman', serif" textAnchor="middle" fontWeight="700" fontSize="12.5" fill="currentColor" y="16.3" x="12">
      W
    </text>
  </svg>
);

const SourceLink = ({ unavailable, children, label, url }: {
  unavailable: string;
  children: ReactNode;
  label: string;
  url?: string;
}) => (
  url ? (
    <a rel="noopener noreferrer" target="_blank" className="bs mc-source" href={url}>
      {children}
      <span>{label}</span>
      <Icon color="currentColor" name="arrowRight" size={15} />
    </a>
  ) : (
    <span className="bs mc-source">
      {children}
      <span>{unavailable}</span>
    </span>
  )
);

const PREVIEW_COUNT = 5;

const VenueList = ({ column, venues }: { column: Column; venues: Venue[] }) => {
  const [expanded, setExpanded] = useState(false);
  const { roles, color, title } = column;
  const ranked = venues.map((venue) => {
    const index = roles.findIndex(([key]) => key === venue.role);
    return { venue, rank: index === -1 ? roles.length : index };
  }).sort((a, b) => a.rank - b.rank);
  const visible = expanded ? ranked : ranked.slice(0, PREVIEW_COUNT);

  return (
    <div className="bs mc-column">
      <h3>{title}</h3>
      {visible.length ? (
        <ul className="mc-venues">
          {visible.map(({ venue, rank }, i) => (
            <li key={`${venue.name}-${venue.url}-${i}`} className="mc-venue">
              {venue.url ? (
                <a rel="noopener noreferrer" target="_blank" className="mc-name" href={venue.url}>
                  <span>{venue.name}</span>
                  <ArrowSquareOutIcon size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="mc-name">{venue.name}</span>
              )}
              {roles[rank] && (
                <span className="mc-role" style={{ '--mc-role-color': color(rank, roles.length) } as CSSProperties}>
                  {roles[rank][1]}
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mc-empty">None</p>
      )}
      {ranked.length > PREVIEW_COUNT && (
        <ShowMoreBar total={ranked.length} open={expanded} onToggle={() => setExpanded(!expanded)} />
      )}
    </div>
  );
};

export const MarketChannels = ({ channels }: { channels: Channels }) => (
  <SectionBox>
    <SectionHeader title="Market channels" />
    <div className="mc-content">
      <div className="mc-overview">
        <div className="mc-sources">
          <SourceLink unavailable="No official website" label="Official website" url={channels.official_website?.url}>
            <Icon color="currentColor" name="globe" size={19} />
          </SourceLink>
          <SourceLink
            unavailable="No Wikipedia page"
            label="Wikipedia"
            url={channels.wikipedia?.found ? channels.wikipedia.url : undefined}
          >
            <WikiMark />
          </SourceLink>
        </div>
        <dl className="mc-counts">
          {COLUMNS.map(({ key, title, roles }) => (
            <div className="bs mc-count" key={key}>
              <dt>{title}</dt>
              <dd>{(channels[key] ?? []).filter(({ role }) => role === roles[0][0]).length}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mc-columns">
        {COLUMNS.map((column) => (
          <VenueList key={column.key} column={column} venues={channels[column.key] ?? []} />
        ))}
      </div>
    </div>
  </SectionBox>
);
