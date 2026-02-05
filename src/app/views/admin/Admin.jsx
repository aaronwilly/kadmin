import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Modal,
  Select,
  Snackbar,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { GetAdmins, CreateAdmin, DeleteAdmin } from "app/common/api";

const Container = styled("div")(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  "& thead": {
    "& tr": { "& th": { paddingLeft: 0, paddingRight: 0 } },
  },
  "& tbody": {
    "& tr": { "& td": { paddingLeft: 0, textTransform: "capitalize" } },
  },
}));

const exportBtnStyle = {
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

const Admin = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [admins, setAdmins] = useState([]);
  const [trigger, setTrigger] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalRemove, setModalRemove] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("normal");
  const [email, setEmail] = useState("");
  const [removeUser, setRemoveUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchAdmins();
  }, [trigger]);

  const fetchAdmins = async () => {
    const response = await GetAdmins();
    response && setAdmins(response);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const onAdd = async () => {
    const response = await CreateAdmin({ name, role, email });
    response && setModalVisible(false);
    setTrigger(trigger + 1);
    setName("");
    setRole("normal");
    setEmail("");
  };

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  const onRemove = async () => {
    if(removeUser?.email === 'rhahn@metasalt.io' || removeUser?.email === 'chrisiancuya@gmail.com'){
      setMessage('This user can\'t be removed');
      setOpen(true);
      setModalRemove(false);
    }else{
      const response = await DeleteAdmin({ _id: removeUser?._id});
      response && setModalVisible(false);
      setMessage('Remove Successful!');
      setOpen(true);
      setModalRemove(false);
      fetchAdmins();
    }
  }

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Admin" }, { name: "Admins" }]} />
      </Box>

      <SimpleCard title="Admins">

        <Button
          variant="outlined"
          sx={exportBtnStyle}
          onClick={() => setModalVisible(true)}
        >
          Add
        </Button>

        <Box width="100%" overflow="auto">
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell width={80} align="center">
                  No
                </TableCell>
                <TableCell align="center">Name</TableCell>
                <TableCell align="center">Role</TableCell>
                <TableCell align="center">Email</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {admins
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={index}>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{item?.name}</TableCell>
                    <TableCell align="center">{item?.role}</TableCell>
                    <TableCell
                      align="center"
                      sx={{ textTransform: "none !important" }}
                    >
                      {item?.email}
                    </TableCell>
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
            component="div"
            rowsPerPage={rowsPerPage}
            count={admins.length}
            onPageChange={(event, page) => setPage(page)}
            rowsPerPageOptions={[10, 25, 50]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>

      </SimpleCard>

      <Modal open={modalVisible} onClose={() => setModalVisible(false)}>
        <Box sx={formBoxStyle}>
          <Typography variant="h4" textAlign="center">
            Add Admin Info
          </Typography>
          <Grid container>
            <Grid item xs={12} mt={2}>
              <Typography mb={1} fontWeight={600}>
                Name
              </Typography>
              <TextField
                size="small"
                sx={{ width: "100%" }}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Grid>
            <Grid item xs={12} mt={2}>
              <Typography mb={1} fontWeight={600}>
                Role
              </Typography>
              <Select
                size="small"
                value={role}
                sx={{ width: "100%" }}
                onChange={(event) => setRole(event.target.value)}
              >
                <MenuItem value={"super"}>Super</MenuItem>
                <MenuItem value={"normal"}>Normal</MenuItem>
              </Select>
            </Grid>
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
              disabled={name === "" || email === ""}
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
              onClick={()=>setModalRemove(false)}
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

    </Container>
  );
};

export default Admin;
