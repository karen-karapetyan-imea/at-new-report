import { Typography, Avatar, Box } from '@mui/material';
import { UserIcon } from '@phosphor-icons/react';

import { TeamMemberType } from '../../constants';
import { ActionsCell } from './ActionsCell';
import { StatusCell } from './StatusCell';
import { TableCell } from './TableCell';

import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  columnData: {
    headerName: string;
    width: string;
    field: string;
  };
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  membersData: [] | TeamMemberType[];
};

export const TableColum = ({ setReloadPage, membersData, columnData }: Props) => {
  const { setHoveredArtworkId, hoveredArtworkId, isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  return (
    <Box
      sx={{
        width: isMobile ? (columnData.headerName === 'Member' ? '220px' : '180px') : columnData.width,
        flexDirection: 'column',
        height: '100%',
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          backgroundColor: colorMode === 'dark' ? NewColors().mineBackground : NewColors().blockBackground,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          height: '40px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          {columnData.headerName}
        </Typography>
      </Box>
      {membersData.map((member) => {
        return columnData.field === 'member' ? (
          <Box
            sx={{
              backgroundColor:
                hoveredArtworkId === member.memberId
                  ? colorMode === 'dark'
                    ? '#2e2f2f46'
                    : '#F1F5F9'
                  : colorMode === 'dark'
                    ? NewColors().cardBackground + 50
                    : '',
              borderBottom: `1px solid ${NewColors().borderColor}`,
              alignItems: 'center',
              display: 'flex',
              height: '70px',
              width: '100%',
              gap: '12px',
              pl: '12px',
            }}
            onMouseOver={() => {
              setHoveredArtworkId(member.memberId);
            }}
            onMouseLeave={() => {
              setHoveredArtworkId(null);
            }}
            key={member.memberId}
          >
            <Avatar
              sx={{
                bgcolor: NewColors().primary,
                height: 36,
                width: 36,
              }}
              src={member.profilePhotoS3Url}
            >
              {member.profilePhotoS3Url ? null : <UserIcon size={24} />}
            </Avatar>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {member.firstName ? member.firstName || '' + ' ' + member.lastName || '' : ''}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                {member.email}
              </Typography>
            </Box>
          </Box>
        ) : columnData.field === 'actions' ? (
          <ActionsCell setReloadPage={setReloadPage} key={member.memberId} member={member} />
        ) : columnData.field === 'status' ? (
          <StatusCell memberId={member.memberId} status={member.status} key={member.memberId} />
        ) : (
          <Box
            sx={{
              backgroundColor:
                hoveredArtworkId === member.memberId
                  ? colorMode === 'dark'
                    ? '#2e2f2f46'
                    : '#F1F5F9'
                  : colorMode === 'dark'
                    ? NewColors().cardBackground
                    : '',
              display: 'flex',
              height: '70px',
            }}
            onMouseOver={() => {
              setHoveredArtworkId(member.memberId);
            }}
            onMouseLeave={() => {
              setHoveredArtworkId(null);
            }}
            key={member.memberId}
          >
            <TableCell
              content={member[columnData.field as keyof typeof member]}
              field={columnData.field}
              key={member.memberId}
            />
          </Box>
        );
      })}
    </Box>
  );
};
