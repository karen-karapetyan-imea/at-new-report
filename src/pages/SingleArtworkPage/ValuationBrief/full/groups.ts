/** The full valuation's groups: the work, then the summary's four questions (ids are g-<id> on the page). */
export const REPORT_GROUPS = [
  { title: 'The artwork itself', eyebrow: 'The work', short: 'The work', id: 'work' },
  { title: 'Is the artist established?', short: 'The artist', group: 'artist', id: 'artist', q: 1 },
  { title: 'Is the price level right?', short: 'Price level', group: 'artwork', id: 'level', q: 2 },
  { title: 'Is the market healthy?', short: 'The market', group: 'market', id: 'market', q: 3 },
  { title: 'What happens next?', short: 'Outlook', id: 'next', q: 4 },
];
