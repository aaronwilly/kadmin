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
import ReactPlayer from 'react-player'
import Papa from 'papaparse';
import { Breadcrumb, SimpleCard } from 'app/components';
import { DeleteVideo, GetVideoAnalytics } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import DeleteIcon from '@mui/icons-material/Delete';
import CabinSharp from '@mui/icons-material/CabinSharp';
import UtilService from 'app/utils/utilService';
import { uploadcareConvertVideo } from 'app/common/thirdparty';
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

const Img = styled('img')(() => ({
  width: '80px',
  height: '120px',
  marginRight: '4px',
  objectFit: 'contain',
  background: '#000'
}));

const TableLink = styled(TableCell)(() => ({
  textTransform: 'lowercase !important',
  color: 'blue',
  cursor: 'pointer', // Ensures the mouse pointer changes on hover
  '&:hover': {
    color: 'darkblue', // Change to a darker shade on hover
    textDecoration: 'underline', // Add an underline effect on hover
  },
}));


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
const Avatar = styled('img')(() => ({
  width: '70px',
  height: '70px',
  borderRadius: '35px',
  marginRight: '4px',
  backgroundColor: '#000'
}));

const playerBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: '#000',
  borderRadius: 2,
  p: 1,
};

const exportBtnStyle = {
  position: 'absolute',
  top: 12,
  right: 16,
};

const AppVideos = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [allVideos, setAllVideos] = useState([]);
  const [orderBy, setOrderBy] = useState(null);
  const [order, setOrder] = useState('asc');
  const [modalVisible, setModalVisible] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [selectVideo, setSelectVideo] = useState(null);
  const [isDelModalVisible, setIsDelModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadVideos().then()
  }, [])

  const loadVideos = async () => {
    const response = await GetVideoAnalytics();
    response && setAllVideos(response);
  }

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const onDelete = async () => {
    await DeleteVideo({ _id: selectVideo?._id });
    setModalVisible(false);
    setIsDelModalVisible(false);
    loadVideos();
  }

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
    ? allVideos.sort((a, b) => {
      if (order === 'asc') {
        return a[orderBy] > b[orderBy] ? 1 : -1;
      } else {
        return a[orderBy] < b[orderBy] ? 1 : -1;
      }
    })
    : allVideos;

  const onRowClicked = (x) => {
    setVideoUrl(x?.uploadcare_url || (x?.videoUrl ? ConvertImg(x?.videoUrl) : 'https://d2dpawrikb755t.cloudfront.net/video/' + x.videoId))
    setModalVisible(true);
  }

  const exportCSVVideos = () => {
    const csv = Papa.unparse(allVideos);
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'videos.csv';
    link.click();
  };

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  const onUploadcareConvert = async (x) => {

    setIsLoading(true);
    const response = await uploadcareConvertVideo({
      body: x,
      url: x?.uploadcare_url || (x?.videoUrl ? ConvertImg(x?.videoUrl) : 'https://d2dpawrikb755t.cloudfront.net/video/' + x.videoId)
    });

    setOpen(true);

    if (response?.success) {
      setMessage('Update Successful!');
      loadVideos();
    } else {
      setMessage('Sorry, failed!')
    }
    setIsLoading(false);
  }

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Contents', path: '/contents/guide' }, { name: 'Videos' }]} />
      </Box>

      <SimpleCard title='Videos'>
        <Button variant='outlined' sx={exportBtnStyle} onClick={exportCSVVideos}>Export CSV</Button>
        <Box width='100%' overflow='auto'>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell align='left' width={100}>Video</TableCell>

                <TableCell align='center' width={200}>Duration</TableCell>

                <TableCell align='center' width={200}>Origin Size</TableCell>

                <TableCell align='center' width={150}>
                  <TableSortLabel
                    active={orderBy === 'createdAt'}
                    direction={orderBy === 'createdAt' ? order : 'asc'}
                    onClick={() => handleSortRequest('createdAt')}>
                    Created Date
                  </TableSortLabel>
                </TableCell>

                <TableCell align='left'>Url</TableCell>

                <TableCell align='center'>Creator</TableCell>

                <TableCell align='center' width={80}>
                  <TableSortLabel
                    active={orderBy === 'likesCount'}
                    direction={orderBy === 'likesCount' ? order : 'asc'}
                    onClick={() => handleSortRequest('likesCount')}>
                    Likes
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
                        <Img src={item?.uploadcare_thumbnail || ConvertImg(item?.thumbnail)} alt='' loading='lazy' />
                      </Box>
                    </TableCell>

                    <TableCell align='center'>{parseInt(item?.duration) || '-'}s</TableCell>
                    <TableCell align='center'>{Math.ceil(item?.size) || '-'} MB</TableCell>
                    <TableCell align='center'>{moment(item?.createdAt).fromNow()}</TableCell>

                    <TableLink align='left'>
                      <a
                        href={item?.uploadcare_url || item?.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: colors.blue[600], textDecoration: 'none' }}
                      >
                        {item?.uploadcare_url || item?.videoUrl}
                      </a>
                    </TableLink>

                    <TableCell align='center'>
                      <NavLink to={`/contents/users/${item?.creator?.account}`}>
                        <Avatar src={item?.creator?.avatar} alt='' loading='lazy' width='30' height={30} /> <br />
                        <div style={{ color: colors.blue[600] }}>
                          {UtilService.fullName(item?.creator)}
                        </div>
                      </NavLink>
                    </TableCell>

                    <TableCell align='center'>{item?.likesCount}</TableCell>

                    <TableCell align='center'>
                      <IconButton onClick={() => { setSelectVideo(item); setIsDelModalVisible(true) }}>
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
            count={allVideos.length}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[5, 10, 25]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Modal open={modalVisible} onClose={() => setModalVisible(false)}>
        <Box sx={playerBoxStyle}>
          <ReactPlayer controls url={videoUrl} playing={true} width={360} height={640} />
        </Box>
      </Modal>

      <Modal open={isDelModalVisible} onClose={() => { setSelectVideo(null); setIsDelModalVisible(false) }}>
        <Box sx={deleteModalStyle}>
          <Typography p={2} fontSize={20} fontWeight={500}>Are you sure to delete this video?</Typography>
          <Box p={2} display='flex' alignItems='center' justifyContent='space-between'>
            <Button variant='outlined' size='large' color='info' onClick={() => { setSelectVideo(null); setIsDelModalVisible(false) }}>No</Button>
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

export default AppVideos;
