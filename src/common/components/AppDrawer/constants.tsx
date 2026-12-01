import { CheckCircleIcon } from '@phosphor-icons/react';

import { Verifications_01, Dashboard, Artworks, Trading, Folder, Doller, Card } from '/src/assets';

export const ProPlanDrawerMenu = [
  {
    icon: <Dashboard />,
    route: '/dashboard',
    name: 'Dashboard',
    id: '1',
  },
  {
    route: '/trading',
    icon: <Trading />,
    name: 'Tracking',
    id: '2',
  },
  {
    icon: <Artworks />,
    route: '/artworks',
    name: 'Artworks',
    id: '3',
  },
  {
    route: '/valuations',
    name: 'Valuations',
    icon: <Doller />,
    id: '4',
  },
  {
    route: '/collections',
    name: 'Collections',
    icon: <Folder />,
    id: '5',
  },
  {
    icon: <Verifications_01 />,
    route: '/verifications',
    name: 'Verifications',
    id: '6',
  },
  {
    icon: <CheckCircleIcon size={16} />,
    route: '/authentications',
    name: 'Authentications',
    id: '7',
  },
  {
    route: '/payment',
    name: 'Payment',
    icon: <Card />,
    id: '8',
  },
];
