import { useEffect, useState } from "react";
import { Box, styled, Table, TableBody, TableCell, TableHead, TableRow, Button, colors } from "@mui/material";
import { SimpleCard } from "app/components";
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

export const SupportRequestCard = () => {

  const [reports, setReports] = useState([]);

  useEffect(() => {
    (async () => {
      const response = await GetSupportRequests(0 + 1, 10);
      if (response) {
        setReports(response.data ?? []);
      }
    })();
  }, []);

  const onRowClicked = (url) => {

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

  return (

    <SimpleCard title="Support Requests">
      <Box width="100%" overflow="auto">
        <StyledTable>

          <TableHead>
            <TableRow>

              <TableCell width={40}>No</TableCell>
              <TableCell>Topic</TableCell>
              <TableCell >Content</TableCell>
              <TableCell width={200}>Attachments</TableCell>
              <TableCell width={300}>Reporter</TableCell>
              <TableCell width={100} align="center">Resolved</TableCell>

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
                        color: colors.blue[700]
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
      </Box>
    </SimpleCard>
  );
};
