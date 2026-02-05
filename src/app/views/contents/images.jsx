import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  colors,
  IconButton,
  Modal,
  Snackbar,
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
import { Breadcrumb, SimpleCard } from 'app/components';
import { DeleteImage, GetImageAnalytics } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import UtilService from 'app/utils/utilService';
import DeleteIcon from '@mui/icons-material/Delete';
import CabinSharp from '@mui/icons-material/CabinSharp';
import { uploadcareConvertImage } from 'app/common/thirdparty';
import Loading from 'app/components/MatxLoading';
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

const Avatar = styled('img')(() => ({
  width: '70px',
  height: '70px',
  borderRadius: '35px',
  marginRight: '4px',
  backgroundColor: '#000',
  objectFit: 'cover',
}));

const Img = styled('img')(() => ({
  width: '80px',
  height: '143px',
  marginRight: '4px',
  objectFit: 'contain',
  background: '#000'
}));

const playerBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 1,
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

const AppImages = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [allImages, setAllImages] = useState([]);
  const [orderBy, setOrderBy] = useState(null);
  const [order, setOrder] = useState('asc');
  const [modalVisible, setModalVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [selectImage, setSelectImage] = useState(null);
  const [isDelModalVisible, setIsDelModalVisible] = useState(false);

  useEffect(() => {
    loadImages().then()
  }, [])

  const loadImages = async () => {
    const response = await GetImageAnalytics();
    response && setAllImages(response);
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

  const onDelete = async () => {
    await DeleteImage({ _id: selectImage?._id });
    setModalVisible(false);
    setIsDelModalVisible(false);
    loadImages();
  }

  const sortedData = orderBy
    ? allImages.sort((a, b) => {
      if (order === 'asc') {
        return a[orderBy] > b[orderBy] ? 1 : -1;
      } else {
        return a[orderBy] < b[orderBy] ? 1 : -1;
      }
    })
    : allImages;

  const onRowClicked = (item) => {
    setImageUrl(item?.uploadcare_url || item?.imageUrl)
    setModalVisible(true);
  }

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  const onUploadcareConvert = async (x) => {

    setIsLoading(true);
    const response = await uploadcareConvertImage(x);

    setOpen(true);

    if (response?.success) {
      setMessage('Update Successful!');
      loadImages();
    } else {
      setMessage('Sorry, failed!')
    }
    setIsLoading(false);
  }

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Contents', path: '/contents/images' }, { name: 'Images' }]} />
      </Box>

      <SimpleCard title='Images'>
        <Box width='100%' overflow='auto'>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell align='left'>Title</TableCell>
                <TableCell align='left'>Description</TableCell>
                <TableCell align='left'>Size</TableCell>
                <TableCell align='left'>Url</TableCell>
                <TableCell align='center'>Creator</TableCell>
                <TableCell align='center' width={150}>
                  <TableSortLabel
                    active={orderBy === 'createdAt'}
                    direction={orderBy === 'createdAt' ? order : 'asc'}
                    onClick={() => handleSortRequest('createdAt')}>
                    Created Date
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
                    <TableCell align='left' onClick={() => onRowClicked(item)}>
                      <Box width='100%' display='flex' alignItems='center'>
                        <Img src={item?.uploadcare_url || item?.imageUrl} alt='' loading='lazy' width='30' height={30} />
                        <span>{item?.title}</span>
                      </Box>
                    </TableCell>
                    <TableCell align='left'>{item?.description}</TableCell>
                    <TableCell align='left'>{item?.size} MB</TableCell>

                    <TableCell align='left'>{item?.uploadcare_url || item?.imageUrl}</TableCell>

                    <TableCell align='center'>
                      <NavLink to={`/contents/users/${item?.creator?.account}`}>
                        <Avatar src={item?.creator?.avatar} alt='' loading='lazy' /> <br />
                        <div style={{ color: colors.blue[600]}}>
                          {UtilService.fullName(item?.creator)}
                        </div>
                      </NavLink>
                    </TableCell>

                    <TableCell align='center'>{moment(item?.createdAt).fromNow()}</TableCell>

                    <TableCell align='center'>
                      <IconButton onClick={() => { setSelectImage(item); setIsDelModalVisible(true) }}>
                        <DeleteIcon />
                      </IconButton>
                      {!item?.uploadcare_url && <IconButton onClick={() => onUploadcareConvert(item)}>
                        <CabinSharp />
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
            count={allImages.length}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[5, 10, 25]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Modal open={modalVisible} onClose={() => setModalVisible(false)}>
        <Box sx={playerBoxStyle}>
          <img src={ConvertImg(imageUrl)} alt='' loading='lazy' width={400} height={700} />
        </Box>
      </Modal>

      <Modal open={isDelModalVisible} onClose={() => { setSelectImage(null); setIsDelModalVisible(false) }}>
        <Box sx={deleteModalStyle}>
          <Typography p={2} fontSize={20} fontWeight={500}>Are you sure to delete this image?</Typography>
          <Box p={2} display='flex' alignItems='center' justifyContent='space-between'>
            <Button variant='outlined' size='large' color='info' onClick={() => { setSelectImage(null); setIsDelModalVisible(false) }}>No</Button>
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

export default AppImages;
