import React, { useEffect, useState } from 'react';
import { Box, Button, styled, Table, TableBody, TableCell, TableHead, TablePagination, TableRow, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Breadcrumb, SimpleCard } from 'app/components';
import { GetBlogs } from 'app/common/api';

const Container = styled('div')(({ theme }) => ({
  margin: 30,
  [theme.breakpoints.down('sm')]: { margin: 16 },
  '& .breadcrumb': {
    marginBottom: 30,
    [theme.breakpoints.down('sm')]: { marginBottom: 16 },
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

const exportBtnStyle = {
  position: 'absolute',
  top: 12,
  right: 16,
};

const Blogs = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const response = await GetBlogs();
      response && setBlogs(response);
    }

    fetchBlogs();
  }, [])

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Blogs', path: '/upload/blogs' }, { name: 'Blogs' }]} />
      </Box>

      <SimpleCard title='Blogs'>
        <Typography>All the blogs will post here - <a href='https://metasalt.io' target='_blank' rel="noreferrer" style={{ color: 'blue', textDecoration: 'underline', cursor: 'pointer'}}>https://metasalt.io</a></Typography><br/>
        <Button variant='outlined' sx={exportBtnStyle} onClick={() => navigate(`./new`)}>New</Button>
        <Box width='100%' overflow='auto'>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell width={80} align='center'>No</TableCell>
                <TableCell align='center'>Image</TableCell>
                <TableCell align='center'>Category</TableCell>
                <TableCell align='center'>Title</TableCell>
                <TableCell align='center'>Note</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {blogs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => (
                <TableRow key={index} onClick={() => navigate(`./${item._id}`)}>
                  <TableCell align='center'>{index + 1}</TableCell>
                  <TableCell align='center' ><img src={item.image} alt='' style={{ width: 'auto', height: 130 }}/></TableCell>
                  <TableCell align='center'>{item.category}</TableCell>
                  <TableCell align='center' sx={{ textTransform: 'none !important' }}>{item.title}</TableCell>
                  <TableCell align='center' sx={{ textTransform: 'none !important' }}>{item.note}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </StyledTable>

          <TablePagination
            sx={{ px: 2 }}
            page={page}
            component='div'
            rowsPerPage={rowsPerPage}
            count={blogs.length}
            onPageChange={(event, page) => setPage(page)}
            rowsPerPageOptions={[10, 25, 50]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Box py={12} />
    </Container>
  )
}

export default Blogs;