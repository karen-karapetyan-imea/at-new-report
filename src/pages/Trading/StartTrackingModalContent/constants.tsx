import { ImagesSquareIcon, ImageSquareIcon } from '@phosphor-icons/react';

export const Steps = ['Name', 'Type', 'Select', 'Confirm'];

export const HeaderStepDescriptions = [
  'Name your tracking session',
  'Select tracking type',
  'Select artwork or collection',
  'Confirm and Create',
];

export const TrackingTypeOptions = [
  {
    description: "Track an individual artwork's performance",
    icon: <ImageSquareIcon color="white" size={32} />,
    label: 'Single Artwork',
    value: 'ARTWORK',
  },
  {
    icon: <ImagesSquareIcon color="white" size={32} />,
    description: 'Track multiple artworks together',
    label: 'Collection',
    value: 'COLLECTION',
  },
];
