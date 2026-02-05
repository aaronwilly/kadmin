import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  colors,
  IconButton,
  Modal,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import Papa from 'papaparse';
import { Breadcrumb, SimpleCard } from 'app/components';
import { DeleteUser, GetUserAnalytics } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import { DEMO_AVATAR } from '../../../keys';
import moment from 'moment';
import { NavLink } from 'react-router-dom';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },

  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' },
  },
}));

const StyledTable = styled(Table)(() => ({
  whiteSpace: 'pre',

  '& thead': {
    '& tr': { '& th': { paddingLeft: 0, paddingRight: 0 } },
  },

  '& tbody': {
    '& tr': { '& td': { paddingLeft: 0, textTransform: 'capitalize' } },
  },
}));

const Img = styled('img')(() => ({
  width: '30px',
  height: '30px',
  borderRadius: '30px',
  marginRight: '4px',
  backgroundColor: '#000'
}));

const exportBtnStyle = {
  position: 'absolute',
  top: 12,
  right: 16,
};

const deleteModalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-30%, -50%)',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 2,
};

const AppUsers = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [allUsers, setAllUsers] = useState([]);
  const [orderBy, setOrderBy] = useState(null);
  const [order, setOrder] = useState('asc');
  const [selectUser, setSelectUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const loadUsers = async () => {
    const response = await GetUserAnalytics()
    if (response) {
      const sortedUsers = response.map(item => {
        return {
          ...item,
          id: item?._id,
          displayName: item?.firstName ? `${item?.firstName} ${item?.lastName}` : item?.username,
          avatar: item?.avatar || DEMO_AVATAR,
          lastOnline: null,
        }
      })
      setAllUsers(sortedUsers)
    }
  }

  useEffect(() => {
    loadUsers();
  }, [])

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleSortRequest = (property) => {
    const isAscending = orderBy === property && order === 'asc';
    setOrder(isAscending ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const sortedData = orderBy
    ? allUsers.sort((a, b) => {
      if (order === 'asc') {
        return a[orderBy] > b[orderBy] ? 1 : -1;
      } else {
        return a[orderBy] < b[orderBy] ? 1 : -1;
      }
    })
    : allUsers;

  const exportCSVUsers = () => {
    const csv = Papa.unparse(allUsers);
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'users.csv';
    link.click();
  };

  const onDelete = async () => {
    await DeleteUser({ _id: selectUser?._id });
    setModalVisible(false);
    loadUsers();
  }

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Admin', path: '/admin/admins' }, { name: 'Users' }]} />
      </Box>

      <SimpleCard title='Users'>

        <Button variant='outlined' sx={exportBtnStyle} onClick={exportCSVUsers}>Export CSV</Button>

        <Box width='100%' overflow='auto'>

          <StyledTable>

            <TableHead>

              <TableRow>

                <TableCell align='left'>Name</TableCell>

                <TableCell align='left'>Email</TableCell>

                <TableCell align='center' width={360}>Wallet</TableCell>

                <TableCell align='center' width={130}>
                  <TableSortLabel
                    active={orderBy === 'createdAt'}
                    direction={orderBy === 'createdAt' ? order : 'asc'}
                    onClick={() => handleSortRequest('createdAt')}>
                    Date Joined
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={130}>
                  <TableSortLabel
                    active={orderBy === 'updatedAt'}
                    direction={orderBy === 'updatedAt' ? order : 'asc'}
                    onClick={() => handleSortRequest('updatedAt')}>
                    Last activity
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={70}>
                  <TableSortLabel
                    active={orderBy === 'balance'}
                    direction={orderBy === 'balance' ? order : 'asc'}
                    onClick={() => handleSortRequest('balance')}>
                    Coins
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={70}>
                  <TableSortLabel
                    active={orderBy === 'credit'}
                    direction={orderBy === 'credit' ? order : 'asc'}
                    onClick={() => handleSortRequest('credit')}>
                    Credits
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={70}>
                  <TableSortLabel
                    active={orderBy === 'klikPassCount'}
                    direction={orderBy === 'klikPassCount' ? order : 'asc'}
                    onClick={() => handleSortRequest('klikPassCount')}>
                    Keys
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={100}>
                  <TableSortLabel
                    active={orderBy === 'auctionDollar'}
                    direction={orderBy === 'auctionDollar' ? order : 'asc'}
                    onClick={() => handleSortRequest('auctionDollar')}>
                    Auction $
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={60}>Actions</TableCell>

              </TableRow>

            </TableHead>

            <TableBody>
              {sortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={index}>
                    <TableCell align='left' style={{ color: colors.blue[700]}}>
                      <NavLink to={`${item.account}`}>
                        <Box width='100%' display='flex' alignItems='center'>
                          <Img src={ConvertImg(item?.avatar || DEMO_AVATAR)} alt='' loading='lazy' width={30} height={30} />
                          <span>{item?.displayName}</span>
                        </Box>
                      </NavLink>
                    </TableCell>
                    <TableCell align='left' sx={{ textTransform: 'none !important' }}>{item?.email}</TableCell>
                    <TableCell align='center'>{item?.account}</TableCell>
                    <TableCell align='center'>{moment(item?.createdAt).fromNow()}</TableCell>
                    <TableCell align='center'>{moment(item?.updatedAt).fromNow()}</TableCell>
                    <TableCell align='center'>{item?.balance}</TableCell>
                    <TableCell align='center'>{item?.credit || 0}</TableCell>
                    <TableCell align='center'>{item?.klikPassCount}</TableCell>
                    <TableCell align='center'>{item?.auctionDollar}</TableCell>
                    <TableCell align='center'>
                      <IconButton onClick={() => { setSelectUser(item); setModalVisible(true) }}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </StyledTable>

          <TablePagination
            sx={{ px: 2 }}
            page={page}
            component='div'
            rowsPerPage={rowsPerPage}
            count={allUsers.length}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[5, 10, 25]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Modal open={modalVisible} onClose={() => { setSelectUser(null); setModalVisible(false) }}>
        <Box sx={deleteModalStyle}>
          <Typography p={2} fontSize={20} fontWeight={500}>Are you sure to delete this user?</Typography>
          <Box p={2} display='flex' alignItems='center' justifyContent='space-between'>
            <Button variant='outlined' size='large' color='info' onClick={() => { setSelectUser(null); setModalVisible(false) }}>No</Button>
            <Button variant='outlined' size='large' color='error' onClick={onDelete}>Yes</Button>
          </Box>
        </Box>
      </Modal>
    </Container>
  );
};

export default AppUsers;
