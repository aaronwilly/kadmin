import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  colors,
  Modal,
  Snackbar,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import Papa from "papaparse";
import { Breadcrumb, SimpleCard } from "app/components";
import { GetSupportRequests, UpdateSupportRequest } from "app/common/api";
import { ConvertImg, getDisplayName } from "app/common/function";
import { NavLink } from "react-router-dom";

const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  "& thead": {
    "& tr": { "& th": { paddingLeft: 0, paddingRight: 0 } },
  },
  "& tbody": {
    "& tr": { "& td": { paddingLeft: 0, textTransform: "capitalize" } },
  },
}));

const boxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  borderRadius: 2,
  width: "auto",
  height: "auto",
  maxHeight: "100%",
  p: 1,
};

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const Img = styled("img")(() => ({
  width: "30px",
  height: "30px",
  borderRadius: "30px",
  marginRight: "4px",
}));

const AttachmentImage = styled("img")(({ variant }) => ({
  width: "auto",
  height: variant === "small" ? "30px" : "100%",
  marginRight: "4px",
  cursor: "pointer",
  maxHeight: "80vh",
}));

const exportBtnStyle = {
  position: "absolute",
  top: 12,
  right: 16,
};

export const SupportRequest = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [reports, setReports] = useState([]);
  const [open, setOpen] = useState(false);
  const [total, setTotal] = useState(0);
  const [fileUrl, setFileUrl] = useState("");

  useEffect(() => {
    (async () => {
      const response = await GetSupportRequests(page + 1, rowsPerPage);
      if (response) {
        setReports(response.data ?? []);
        setTotal(response.total ?? 0);
      }
    })();
  }, [page, rowsPerPage]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleResolve = async (item) => {
    const response = await UpdateSupportRequest(item?._id, { resolved: true });
    response && updateReports({ ...item, resolved: true });
  };

  const updateReports = (report) => {
    let newReports = reports.map((item) => {
      if (item?._id === report?._id) {
        return { ...item, resolved: true };
      }
      return item;
    });
    setReports(newReports);
  };

  const handleClose = (_, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  const handleExportCSV = () => {
    const csv = Papa.unparse(reports);
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = "support requests.csv";
    link.click();
  };

  const onRowClicked = (url) => {
    setFileUrl(ConvertImg(url));
  };

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Admin", path: "/admin/admins" },
            { name: "Support Requests" },
          ]}
        />
      </Box>

      <SimpleCard title="Support Requests">
        <Button
          variant="outlined"
          size="small"
          style={exportBtnStyle}
          onClick={handleExportCSV}
        >
          Export CSV
        </Button>
        <Box width="100%" overflow="auto">
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell width={40}>No</TableCell>
                <TableCell>Topic</TableCell>
                <TableCell>Content</TableCell>
                <TableCell>Attachments</TableCell>
                <TableCell>Reporter</TableCell>
                <TableCell width={100} align="center">
                  Resolved
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    {item?.topic?.title}
                    {item.subtopic ? `(${item.subtopic})` : ""}
                  </TableCell>
                  <TableCell>{item?.content}</TableCell>
                  <TableCell>
                    {item?.files.map((fileUrl, index) => (
                      <AttachmentImage
                        key={`${index}`}
                        src={ConvertImg(fileUrl)}
                        onClick={() => onRowClicked(fileUrl)}
                        variant="small"
                      />
                    ))}
                  </TableCell>
                  <TableCell>
                    <NavLink to={`/contents/users/${item?.reporter?.account}`}>
                      <Box
                        sx={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          color: colors.blue[600]
                        }}
                      >
                        <Img
                          src={ConvertImg(item?.reporter?.avatar)}
                          loading="lazy"
                          width={30}
                          height={30}
                          alt=""
                        />
                        <span>{getDisplayName(item?.reporter)}</span>
                      </Box>
                    </NavLink>
                  </TableCell>
                  <TableCell align="center">
                    {item.resolved ? (
                      <img
                        src={"/assets/images/icons/approval.png"}
                        loading="lazy"
                        width={30}
                        alt=""
                      />
                    ) : (
                      <Button
                        variant="outlined"
                        color="primary"
                        onClick={() => handleResolve(item)}
                      >
                        Resolve
                      </Button>
                    )}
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
            count={total}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[10, 25, 50]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </SimpleCard>

      <Box py={12} />
      <Modal open={!!fileUrl} onClose={() => setFileUrl("")}>
        <Box sx={boxStyle}>
          <AttachmentImage src={fileUrl} />
        </Box>
      </Modal>

      <Snackbar
        open={open}
        autoHideDuration={6000}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={handleClose}
      >
        <Alert
          variant="filled"
          severity="success"
          sx={{ width: "100%" }}
          onClose={handleClose}
        >
          This is a success message!
        </Alert>
      </Snackbar>
    </Container>
  );
};
