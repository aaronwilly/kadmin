import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  Icon,
  Input,
  Slider,
  Snackbar,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import SimpleLoadingDialog from "app/views/contents/dialog/SimpleLoadingDialog";
import { GetUsers, UpdateAuctionDollar } from "app/common/api";
import { ConvertImg } from "app/common/function";
import { DEMO_AVATAR } from "../../../keys";
import UtilService from "app/utils/utilService";

const Container = styled("div")(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const AuctionDollar = () => {

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [value, setValue] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("Sent Auction Dollar Successful!");
  const [searchValue, setSearchValue] = useState("");
  const [focus, setFocus] = useState(false);
  const [isAll, setIsAll] = useState(false);

  const suggestions = useMemo(() => {
    return users.filter((item) =>
      item?.displayName?.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [users, searchValue]);

  useEffect(() => {
    const loadData = async () => {
      const response = await GetUsers();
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

  const handleSelect = (item) => {
    setSelectedUser(item);
    setSearchValue(
      item?.firstName && item?.firstName !== ""
        ? `${item?.firstName} ${item?.lastName}`
        : item?.username
    );
    setFocus(false);
  };

  const handleSliderChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleBlur = () => {
    if (value < 0) {
      setValue(0);
    } else if (value > 10000) {
      setValue(10000);
    }
  };

  const handleInputChange = (event) => {
    setValue(event.target.value === "" ? "" : Number(event.target.value));
  };

  const onSend = async () => {
    // if (!selectedUser) return;
    setIsLoading(true);
    const response = await UpdateAuctionDollar({
      account: selectedUser ? selectedUser.account : null,
      amount: value,
      isAll
    });
    if (response?.success) {
      setIsLoading(false);
      setMessage("Sent Auction Dollar Successful!");
      setOpen(true);
    } else {
      setMessage(response?.message || "Something went wrong");
      setOpen(true);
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
            { name: "Auction Dollar" },
          ]}
        />
      </Box>

      <SimpleCard title={"Auction Dollar"}>
        <Box position="relative" mb={4}>

          <Grid container>

            <div style={{ flexDirection: 'column', display: 'flex' }}>
              <TextField
                label="Choose a user"
                sx={{ width: 300, height: 50, marginRight: 2 }}
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                onFocus={() => setFocus(true)}
                onBlur={() => setTimeout(() => setFocus(false), 1000)}
                disabled={isAll}
              />
              <Box sx={{ mt: 1 }} />
              <Typography variant="button">{isAll ? 'All Users' :UtilService.fullName(selectedUser)}</Typography>
            </div>

            <FormControlLabel
              control={
                <Checkbox
                  value={!isAll}
                  onChange={(e) => {
                    setSelectedUser(null);
                    setSearchValue("");
                    setIsAll(e.target.checked)
                  }
                  } />}
              label="All Users"
            />

          </Grid>

          {searchValue && suggestions.length > 0 && focus && (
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
              {suggestions.map((item, index) => (
                <Box
                  key={index}
                  p={1}
                  display="flex"
                  alignItems="center"
                  sx={{ cursor: "pointer" }}
                  onClick={() => handleSelect(item)}
                >
                  <Avatar src={ConvertImg(item.avatar) || DEMO_AVATAR} alt="" />
                  <Typography ml={2}>{item.displayName}</Typography>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        <Box width={250} mb={4}>
          <Typography id="input-slider" gutterBottom>
            Amounts
          </Typography>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <Icon fontSize="large">{"monetization_on"}</Icon>
            </Grid>
            <Grid item xs>
              <Slider
                aria-labelledby="input-slider"
                max={10000}
                value={typeof value === "number" ? value : 0}
                onChange={handleSliderChange}
              />
            </Grid>
            <Grid item>
              <Input
                margin="dense"
                sx={{ width: 60 }}
                inputProps={{
                  "aria-labelledby": "input-slider",
                  min: 0,
                  max: 10000,
                  type: "number",
                }}
                value={value}
                onChange={handleInputChange}
                onBlur={handleBlur}
              />
            </Grid>
          </Grid>
        </Box>

        <Button
          variant="contained"
          disabled={!selectedUser && !isAll}
          color="primary"
          onClick={onSend}
        >
          Send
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
            message === "Sent Auction Dollar Successful!"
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

export default AuctionDollar;
