import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Modal,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
  IconButton,
  Snackbar,
  Alert,
  colors
} from '@mui/material';
import CabinSharp from '@mui/icons-material/CabinSharp';
import TextSnippet from '@mui/icons-material/TextSnippet';
import { Breadcrumb, SimpleCard } from 'app/components';
import { DeleteKeysByTokenId, GetNFTAnalytics, GetNFTOwners } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import moment from 'moment';
import UtilService from 'app/utils/utilService';
import { uploadcareConvertKey, uploadcareGetInfoKey } from 'app/common/thirdparty';
import Loading from 'app/components/MatxLoading';
import DeleteIcon from '@mui/icons-material/Delete';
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
  width: '80px',
  height: '120px',
  marginRight: '12px',
}));

const Avatar = styled('img')(() => ({
  width: '50px',
  height: '50px',
  borderRadius: '25px',
}));

const UserName = styled('div')(() => ({
  color: colors.blue[700],
  // textDecoration: 'underline',
}));

const playerBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 3,
};

const Load = styled('div')(() => ({
  top: 50,
  width: '80%',
  height: '100%',
  zIndex: 999,
  position: 'fixed',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const deleteModalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-30%, -50%)',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 2,
};

const KlikPasses = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [klikPasses, setKlikPasses] = useState([]);
  const [orderBy, setOrderBy] = useState(null);
  const [order, setOrder] = useState('asc');
  const [modalVisible, setModalVisible] = useState(false);
  const [owners, setOwners] = useState([]);
  const [searchKey, setSearchKey] = useState(null);
  const [initResponse, setInitResponse] = useState([]);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDelModalVisible, setIsDelModalVisible] = useState(false);
  const [selectKey, setSelectKey] = useState(null);

  useEffect(() => {
    setKlikPasses(initResponse?.filter(x => x.title?.toLowerCase().includes(searchKey?.toLowerCase()) ||
      UtilService.fullName(x?.creator)?.toLowerCase().includes(searchKey?.toLowerCase())
    ))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchKey])

  useEffect(() => {
    loadKeys().then()
  }, [])

  const loadKeys = async () => {
    const response = await GetNFTAnalytics();
    response && setKlikPasses(response);
    response && setInitResponse(response);
  }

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
    ? klikPasses.sort((a, b) => {
      if (order === 'asc') {
        return a[orderBy] > b[orderBy] ? 1 : -1;
      } else {
        return a[orderBy] < b[orderBy] ? 1 : -1;
      }
    })
    : klikPasses;

  const onItemSelected = async (token_id) => {
    setModalVisible(true);
    const response = await GetNFTOwners({ token_id });
    response && setOwners(response);
  }

  const onUploadcareConvert = async (x) => {

    const url = ConvertImg(JSON.parse(x?.metadata)?.image);
    setIsLoading(true);
    const response = await uploadcareConvertKey(x.token_id, url);

    setOpen(true);

    if (response?.success) {
      setMessage('Update Successful!');
      loadKeys();
    } else {
      setMessage('Sorry, failed!')
    }
    setIsLoading(false);
  }

  const onUploadcareInfo = async (x) => {
    setIsLoading(true);
    const keyUUId = UtilService.getUUID(x.thumbnail);
    const response = await uploadcareGetInfoKey(x.token_id, keyUUId);
    setOpen(true);

    if (response?.success) {
      setMessage('Update Successful!');
      loadKeys();
    } else {
      setMessage('Sorry, failed!')
    }
    setIsLoading(false);
    loadKeys();
  }

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  const onDelete = async () => {
    await DeleteKeysByTokenId({ token_id: selectKey?.token_id });
    setModalVisible(false);
    setIsDelModalVisible(false);
    loadKeys();
  }

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Contents', path: '/contents/guide' }, { name: 'Keys' }]} />
      </Box>

      <SimpleCard>

        <TextField
          value={searchKey}
          onChange={(event) => setSearchKey(event.target.value)}
          sx={{ width: 300, height: 50 }}
          label={<Typography fontSize={12}>Search</Typography>}
          placeholder='title and minter search'
        />

        <Box width='100%' overflow='auto'>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell align='left' width={450}>Title</TableCell>

                <TableCell align='left'>Url</TableCell>

                <TableCell align='center' width={200}>Minter</TableCell>

                <TableCell align='center' width={150}>
                  <TableSortLabel
                    active={orderBy === 'createdAt'}
                    direction={orderBy === 'createdAt' ? order : 'asc'}
                    onClick={() => handleSortRequest('createdAt')}>
                    Date Created
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={80}>QTY</TableCell>

                <TableCell align='center' width={80}>Price</TableCell>

                <TableCell align='center' width={80}>Type</TableCell>

                <TableCell align='center' width={80}>
                  <TableSortLabel
                    active={orderBy === 'salesCount'}
                    direction={orderBy === 'salesCount' ? order : 'asc'}
                    onClick={() => handleSortRequest('salesCount')}>
                    Sales
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={80}>
                  <TableSortLabel
                    active={orderBy === 'ownersCount'}
                    direction={orderBy === 'ownersCount' ? order : 'asc'}
                    onClick={() => handleSortRequest('ownersCount')}>
                    Owners
                  </TableSortLabel>
                </TableCell>

                <TableCell align='center' width={150}>Action</TableCell>

              </TableRow>
            </TableHead>

            <TableBody>
              {sortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={index}>

                    <TableCell align='left'>
                      <Box width='100%' display='flex' alignItems='center'>
                        <Img src={item?.thumbnail || ConvertImg(JSON.parse(item?.metadata)?.image)} alt='' loading='lazy' />
                        {/* <span>{JSON.parse(item?.metadata)?.name || ''}</span> */}
                        <span>{item?.token_id}</span>
                      </Box>
                    </TableCell>

                    <TableCell align='left'>
                      {item?.thumbnail || ConvertImg(JSON.parse(item?.metadata)?.image)}
                      {/* <Typography component='div' dangerouslySetInnerHTML={{ __html: JSON.parse(item?.metadata)?.description || '' }} /> */}
                    </TableCell>

                    <TableCell align='center'>
                      <NavLink to={`/contents/users/${item?.creator?.account}`}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Avatar src={ConvertImg(item?.creator?.avatar)} alt='' loading='lazy' />
                          <UserName>{UtilService.fullName(item?.creator)}</UserName>
                        </div>
                      </NavLink>
                    </TableCell>

                    <TableCell align='center'>{moment(item?.createdAt).fromNow()}</TableCell>

                    <TableCell align='center'>{item?.totalSupply || 1}</TableCell>

                    <TableCell align='center'>{item?.price}</TableCell>

                    <TableCell align='center'>{item?.type}</TableCell>

                    <TableCell align='center'>{item?.salesCount}</TableCell>

                    <TableCell align='center'>
                      <Button variant='outlined' onClick={() => onItemSelected(item?.token_id)}>
                        {item?.ownersCount}
                      </Button>
                    </TableCell>

                    <TableCell align='center'>

                      <IconButton onClick={() => { setSelectKey(item); setIsDelModalVisible(true) }}>
                        <DeleteIcon />
                      </IconButton>

                      {!item?.thumbnail?.includes('ucarecdn') && <IconButton onClick={() => onUploadcareConvert(item)}>
                        <CabinSharp />
                      </IconButton>}

                      {!item?.aspectRatio_thumb && <IconButton onClick={() => onUploadcareInfo(item)}>
                        <TextSnippet />
                      </IconButton>}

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
            count={klikPasses.length}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[5, 10, 25]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Modal open={modalVisible} onClose={() => setModalVisible(false)}>
        <Box sx={playerBoxStyle}>
          <Box mb={1.25} display='flex' justifyContent='center'>
            <Typography variant='h5'>Owners</Typography>
          </Box>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell align='center'>Name</TableCell>
                <TableCell align='center'>Email</TableCell>
                <TableCell align='center'>QTY</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {owners.map((item, index) => (
                <TableRow key={index}>
                  <TableCell align='center'>{item?.owner_of?.username}</TableCell>
                  <TableCell align='center'>{item?.owner_of?.email}</TableCell>
                  <TableCell align='center' width={80}>{item?.supply}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </StyledTable>
          {/* <Box mt={1.25} display='flex' justifyContent='flex-end'>
            <Button variant='outlined' onClick={exportCSVOwners}>Export CSV</Button>
          </Box> */}
        </Box>
      </Modal>

      <Modal open={isDelModalVisible} onClose={() => { setSelectKey(null); setIsDelModalVisible(false) }}>
        <Box sx={deleteModalStyle}>
          <Typography p={2} fontSize={20} fontWeight={500}>Are you sure to delete this key?</Typography>
          <Box p={2} display='flex' alignItems='center' justifyContent='space-between'>
            <Button variant='outlined' size='large' color='info' onClick={() => { setSelectKey(null); setIsDelModalVisible(false) }}>No</Button>
            <Button variant='outlined' size='large' color='error' onClick={onDelete}>Yes</Button>
          </Box>
        </Box>
      </Modal>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={handleClose}
      >
        <Alert
          variant="filled"
          severity={
            message === "Update Successful!"
              ? "success"
              : "warning"
          }
          sx={{ width: "100%" }}
          onClose={handleClose}
        >
          {message}
        </Alert>
      </Snackbar>

      {isLoading && <Load>
        <Loading />
      </Load>}

    </Container>
  );
};

export default KlikPasses;
