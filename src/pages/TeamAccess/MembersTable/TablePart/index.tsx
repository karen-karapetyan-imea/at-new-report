import { TeamMemberType, TableColumns } from '../../constants';
import { TableColum } from './TableColum';

type Props = {
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  membersData: [] | TeamMemberType[];
};

export const TablePart = ({ setReloadPage, membersData }: Props) => {
  return (
    <>
      {TableColumns.map((columnData) => {
        return (
          <TableColum
            setReloadPage={setReloadPage}
            membersData={membersData}
            columnData={columnData}
            key={columnData.field}
          />
        );
      })}
    </>
  );
};
