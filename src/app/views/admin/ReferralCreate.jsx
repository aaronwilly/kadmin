import React, { useEffect, useMemo, useState } from "react";
import { Alert, Avatar, Box, Button, Snackbar, styled, TextField, Typography } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import SimpleLoadingDialog from "app/views/contents/dialog/SimpleLoadingDialog";
import { GetUsers, CreateReferral } from "app/common/api";
import { ConvertImg } from "app/common/function";
import { DEMO_AVATAR } from "../../../keys";
import { useNavigate } from "react-router-dom";

const Container = styled("div")(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const ReferralCreate = () => {

  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser1, setSelectedUser1] = useState(null);
  const [selectedUser2, setSelectedUser2] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const [searchValue2, setSearchValue2] = useState("");
  const [focus1, setFocus1] = useState(false);
  const [focus2, setFocus2] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("Sent Credit Successful!");

  const suggestions1 = useMemo(() => {
    return users.filter((item) =>
      item?.displayName?.toLowerCase().includes(searchValue1.toLowerCase())
    );
  }, [users, searchValue1]);

  const suggestions2 = useMemo(() => {
    return users.filter((item) =>
      item?.displayName?.toLowerCase().includes(searchValue2.toLowerCase())
    );
  }, [users, searchValue2]);

  useEffect(() => {
    const loadData = async () => {
      const response = await GetUsers();
      console.log(response)
      if (response) {
        const reUsers = response.map((item) => {
          return {
            ...item,
            displayName:
              item?.firstName && item?.firstName !== ""
                ? `${item?.firstName} ${item?.lastName}`
                : item?.username,
          };
        });
        setUsers(reUsers);
      }
    };

    loadData().then();
  }, []);

  const handleSelect1 = (item) => {
    setSelectedUser1(item);
    setSearchValue1(
      item?.firstName && item?.firstName !== ""
        ? `${item?.firstName} ${item?.lastName}`
        : item?.username
    );
    setFocus1(false);
  };

  const handleSelect2 = (item) => {
    setSelectedUser2(item);
    setSearchValue2(
      item?.firstName && item?.firstName !== ""
        ? `${item?.firstName} ${item?.lastName}`
        : item?.username
    );
    setFocus2(false);
  };

  const onCreate = async () => {

    if (!selectedUser1) return;
    if (!selectedUser2) return;

    setIsLoading(true);

    const response = await CreateReferral({
      refCode: selectedUser1.account,
      account: selectedUser2.account,
    });

    if (response?.success) {
      setIsLoading(false);
      setMessage("Referred Successful!");
      setOpen(true);
    } else {
      setMessage(response?.message || "Something went wrong");
      setOpen(true);
      setIsLoading(false);
    }
  };

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Admin", path: "/admin/admins" },
            { name: "Referral Create" },
          ]}
        />
      </Box>

      <SimpleCard title="Manual Crate">
        <Box position="relative" mb={4}>

          <TextField
            label="Referral Creator"
            value={searchValue1}
            onChange={(event) => setSearchValue1(event.target.value)}
            sx={{ width: 300, height: 50 }}
            onFocus={() => { setFocus1(true); setFocus2(false); }}
            onBlur={() => setTimeout(() => setFocus1(false), 1000)}
          />

          {
            searchValue1 && suggestions1.length > 0 && focus1 && (
              <Box
                maxWidth={400}
                maxHeight={400}
                bgcolor="white"
                borderRadius={2}
                boxShadow={3}
                p={1}
                overflow="auto"
                position="absolute"
                top={54}
                zIndex={99}
              >
                {
                  suggestions1.map((item, index) => (
                    <Box
                      key={index}
                      p={1}
                      display="flex"
                      alignItems="center"
                      sx={{ cursor: "pointer" }}
                      onClick={() => handleSelect1(item)}
                    >
                      <Avatar src={ConvertImg(item.avatar) || DEMO_AVATAR} alt="" />
                      <Typography ml={2}>{item.displayName}</Typography>
                    </Box>
                  ))}
              </Box>
            )
          }

        </Box>
        <Box position="relative" mb={4}>

          <TextField
            label="Referred User"
            value={searchValue2}
            onChange={(event) => setSearchValue2(event.target.value)}
            sx={{ width: 300, height: 50 }}
            onFocus={() => { setFocus2(true); setFocus1(false); }}
            onBlur={() => setTimeout(() => setFocus2(false), 1000)}
          />

          {
            searchValue2 && suggestions2.length > 0 && focus2 && (
              <Box
                maxWidth={400}
                maxHeight={400}
                bgcolor="white"
                borderRadius={2}
                boxShadow={3}
                p={1}
                overflow="auto"
                position="absolute"
                top={54}
                zIndex={99}
              >
                {
                  suggestions2.map((item, index) => (
                    <Box
                      key={index}
                      p={1}
                      display="flex"
                      alignItems="center"
                      sx={{ cursor: "pointer" }}
                      onClick={() => handleSelect2(item)}
                    >
                      <Avatar src={ConvertImg(item.avatar) || DEMO_AVATAR} alt="" />
                      <Typography ml={2}>{item.displayName}</Typography>
                    </Box>
                  ))}
              </Box>
            )
          }
        </Box>

        <Button
          variant="contained"
          color="primary"
          disabled={!(selectedUser1 && selectedUser2 && searchValue1 && searchValue2)}
          onClick={onCreate}
        >
          Create
        </Button>

        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate('/admin/referrals')}
          style={{ marginLeft: 12 }}
        >
          View Referrals
        </Button>
      </SimpleCard>

      <Box py={12} />

      <SimpleLoadingDialog open={isLoading} />

      <Snackbar
        open={open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={handleClose}
      >
        <Alert
          variant="filled"
          severity={
            message === "Sent Credit Successful!" ? "success" : "warning"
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

export default ReferralCreate;
