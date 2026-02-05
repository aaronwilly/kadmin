import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  colors,
  Snackbar,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
} from '@mui/material';
import Papa from 'papaparse';
import { Breadcrumb, SimpleCard } from 'app/components';
import { GetReports, UpdateReport } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import moment from 'moment';
import { NavLink } from 'react-router-dom';

const StyledTable = styled(Table)(() => ({
  whiteSpace: 'pre',
  '& thead': {
    '& tr': { '& th': { paddingLeft: 0, paddingRight: 0 } },
  },
  '& tbody': {
    '& tr': { '& td': { paddingLeft: 0, textTransform: 'capitalize' } },
  },
}));

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' },
  },
}));

const Img = styled('img')(() => ({
  width: '70px',
  height: '70px',
  borderRadius: '35px',
  backgroundColor: '#000',
  alignSelf: 'center'
}));

const ImgBox = styled('img')(() => ({
  width: '80px',
  height: '130px',
}));

const exportBtnStyle = {
  position: 'absolute',
  top: 12,
  right: 16,
};

const Report = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [reports, setReports] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const response = await GetReports();
      response && setReports(response);
    }

    loadData().then();
  }, [])

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleResolve = async (item) => {
    const response = await UpdateReport({ _id: item?._id, resolved: true })
    response && updateReports(response?.data)
  }

  const updateReports = (report) => {
    let newReports = reports.map((item) => {
      if (item?._id === report?._id) {
        return { ...item, resolved: true }
      }
      return item
    })
    setReports(newReports)
  }

  const handleClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  }

  const getItemInfo = (item) => {
    switch (item?.type) {
      case 'video':
        return { thumbnail: ConvertImg(item?.video?.uploadcare_thumbnail), title: item?.video?.title }
      case 'image':
        return { thumbnail: ConvertImg(item?.image?.imageUrl), title: item?.image?.title }
      default:
        return { thumbnail: '', title: '' }
    }
  }

  const handleExportCSV = () => {
    const csv = Papa.unparse(reports);
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'reports.csv';
    link.click();
  };

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Contents', path: '/contents/guide' }, { name: 'Reports' }]} />
      </Box>

      <SimpleCard title='Reports'>
        <Button variant='outlined' size='small' style={exportBtnStyle} onClick={handleExportCSV}>
          Export CSV
        </Button>
        <Box width='100%' overflow='auto'>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell width={40}>No</TableCell>
                <TableCell>Reporter</TableCell>
                <TableCell width={120}>Item</TableCell>
                <TableCell width={180}>Date</TableCell>
                <TableCell width={80}>Type</TableCell>
                <TableCell>Content</TableCell>
                <TableCell> Creator</TableCell>
                <TableCell width={100} align='center'>Resolved</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={index}>

                    <TableCell>{index + 1}</TableCell>

                    <TableCell>
                      <NavLink to={`/contents/users/${item?.reporter?.account}`}>
                        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Img src={ConvertImg(item?.reporter?.avatar)} loading='lazy' alt='' />
                          <div style={{ color: colors.blue[600], textAlign: 'center' }}>
                            {item?.reporter?.username}
                          </div>
                        </Box>
                      </NavLink>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                        <ImgBox src={getItemInfo(item)?.thumbnail} loading='lazy' alt='' />
                        <span>{getItemInfo(item)?.title}</span>
                      </Box>
                    </TableCell>

                    <TableCell>{moment(item?.createdAt).fromNow()}</TableCell>

                    <TableCell>{item?.type}</TableCell>

                    <TableCell>
                      <Chip label={item?.content} color="secondary" />
                    </TableCell>

                    <TableCell>
                      <NavLink to={`/contents/users/${item?.creator?.account}`}>
                        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Img src={ConvertImg(item?.creator?.avatar)} loading='lazy' alt='' />
                          <div style={{ color: colors.blue[600], textAlign: 'center' }}>
                            {item?.creator?.username}
                          </div>
                        </Box>
                      </NavLink>

                    </TableCell>

                    <TableCell align='center'>
                      {item.resolved ?
                        <img src={'/assets/images/icons/approval.png'} loading='lazy' width={30} alt='' />
                        :
                        <Button variant='outlined' color='primary' onClick={() => handleResolve(item)}>Resolve</Button>}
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
            count={reports.length}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[10, 25, 50]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Box py={12} />

      <Snackbar open={open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }} onClose={handleClose}>
        <Alert variant='filled' severity='success' sx={{ width: '100%' }} onClose={handleClose}>
          This is a success message!
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Report;
