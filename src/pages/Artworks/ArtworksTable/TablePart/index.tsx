import { FirstNameColum } from '../FirstNameColum';
import { TableColumns } from '../../constants';
import { TableColum } from './TableColum';

import { useArtyContext } from '/src/Contexts/ArtyContext';

export const TablePart = () => {
  const { artworksData } = useArtyContext();

  return (
    <>
      <FirstNameColum artworksData={artworksData} />
      {TableColumns.map((columnData) => {
        return <TableColum artworksData={artworksData} columnData={columnData} key={columnData.field} />;
      })}
    </>
  );
};
