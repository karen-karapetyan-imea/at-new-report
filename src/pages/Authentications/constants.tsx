export type AuthenticationDataType = {
  artworkTitle: string;
  artistName: string;
  createdAt: string;
  updatedAt: string;
  service: string;
  status: string;
  id: string;
};

export const TableColumns = [
  {
    headerName: 'ARTWORK',
    field: 'artworkTitle',
    width: '22%',
  },
  {
    headerName: 'ARTIST',
    field: 'artistName',
    width: '22%',
  },
  {
    headerName: 'Service',
    field: 'service',
    width: '16%',
  },
  {
    headerName: 'SUBMITTED',
    field: 'createdAt',
    width: '12%',
  },
  {
    headerName: 'STATUS',
    field: 'status',
    width: '18%',
  },
  {
    headerName: 'ACTIONS',
    field: 'actions',
    width: '10%',
  },
];
