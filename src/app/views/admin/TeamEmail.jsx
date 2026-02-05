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
  Typography,
  Grid,
  TextField,
  Snackbar,
  Alert
} from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import { CreateTeamEmail, DeleteTeamEmail, GetTeamEmails } from 'app/common/api';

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

const addBtnStyle = {
  position: "absolute",
  top: 12,
  right: 16,
};

const formBoxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  borderRadius: 2,
  p: 5,
};

const TeamEmail = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [teamEmails, setTeamEmails] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [email, setEmail] = useState();
  const [modalRemove, setModalRemove] = useState(false);
  const [removeUser, setRemoveUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadData().then();
  }, [])

  const loadData = async () => {
    const response = await GetTeamEmails();
    response && setTeamEmails(response);
  }

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const formatDate = (isoDateString) => {
    const options = { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' };
    const date = new Date(isoDateString);
    return date.toLocaleString('en-US', options);
  }

  const onAdd = async () => {
    const response = await CreateTeamEmail({ email });
    if (response) {
      setModalVisible(false);
      setEmail("");
      loadData();
    }
  }

  const onRemove = async () => {
    const response = await DeleteTeamEmail({ _id: removeUser?._id });
    response && setModalVisible(false);
    setMessage('Remove Successful!');
    setOpen(true);
    setModalRemove(false);
    loadData();
  }

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  return (
    <Container>

      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Admin', path: '/admin/admins' }, { name: 'Team Emails' }]} />
      </Box>

      <SimpleCard title='Team Emails'>

        <Button
          variant="outlined"
          sx={addBtnStyle}
          onClick={() => setModalVisible(true)}
        >
          Add
        </Button>

        <Box width='100%' overflow='auto'>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell width={80} align='center'>No</TableCell>
                <TableCell align='center'>Email</TableCell>
                <TableCell align='center'>Created</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {teamEmails
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={index}>
                    <TableCell align='center'>{index + 1}</TableCell>
                    <TableCell align='center' sx={{ textTransform: 'none !important' }}>{item?.email}</TableCell>
                    <TableCell align='center'>{formatDate(item?.createdAt)}</TableCell>
                    <TableCell align="center">
                      <Button
                        variant="contained"
                        onClick={() => {
                          setRemoveUser(item);
                          setModalRemove(true);
                        }}
                        type="button"
                        color="error"
                      >
                        Remove
                      </Button>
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
            count={teamEmails.length}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[10, 25, 50]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Modal open={modalVisible} onClose={() => setModalVisible(false)}>
        <Box sx={formBoxStyle}>
          <Typography variant="h4" textAlign="center">
            Add Email
          </Typography>
          <Grid container>
            <Grid item xs={12} mt={2}>
              <Typography mb={1} fontWeight={600}>
                Email
              </Typography>
              <TextField
                size="small"
                sx={{ width: "100%" }}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Grid>
          </Grid>
          <Box pt={5} sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="outlined"
              sx={{ minWidth: "25%" }}
              disabled={!email}
              onClick={() => onAdd()}
            >
              Add
            </Button>
          </Box>
        </Box>
      </Modal>

      <Modal open={modalRemove} onClose={() => setModalRemove(false)}>
        <Box sx={formBoxStyle}>

          <Typography variant="h4" textAlign="center">
            Remove {removeUser?.name}
          </Typography>

          <Grid container>
            <Grid item xs={12} mt={2}>
              <Typography mb={1} fontWeight={600}>
                Are you sure you would like to delete this account?
              </Typography>
            </Grid>
          </Grid>

          <Box pt={5} sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="outlined"
              sx={{ minWidth: "25%", marginRight: 20 }}
              onClick={() => setModalRemove(false)}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{ minWidth: "25%" }}
              onClick={onRemove}
              color="error"
            >
              Remove
            </Button>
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
            message === "Remove Successful!"
              ? "success"
              : "warning"
          }
          sx={{ width: "100%" }}
          onClose={handleClose}
        >
          {message}
        </Alert>
      </Snackbar>

      <Box py={12} />
    </Container>
  );
};

export default TeamEmail;
