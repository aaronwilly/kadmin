import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Grid,
  Input,
  Slider,
  Snackbar,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import { Breadcrumb, } from "app/components";
import SimpleLoadingDialog from "app/views/contents/dialog/SimpleLoadingDialog";
import { ApiGetFollowerStatus, ApiGetFollowStatus, GetUsers, GiveFollowerManual, GiveFollowingManual } from "app/common/api";
import { ConvertImg } from "app/common/function";
import { DEMO_AVATAR } from "../../../keys";
import UtilService from "app/utils/utilService";
import PersonIcon from '@mui/icons-material/Group';
import { NavLink } from "react-router-dom";

const Container = styled("div")(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const GiveFollowPage = () => {

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [value, setValue] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("Giving Follows Successful!");
  const [searchValue, setSearchValue] = useState("");
  const [focus, setFocus] = useState(false);
  const [followings, setFollowings] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [generatedFollowers, setGeneratedFollowers] = useState([]);
  const [generatedFollowing, setGeneratedFollowing] = useState([]);
  const [isFollower, setIsFollower] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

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

  const handleSelect = async (item) => {
    setSelectedUser(item);
    setSearchValue(
      item?.firstName && item?.firstName !== ""
        ? `${item?.firstName} ${item?.lastName}`
        : item?.username
    );
    setFocus(false);

    const response1 = await ApiGetFollowerStatus({ userId: item.account });
    setFollowers(response1);

    const response2 = await ApiGetFollowStatus({ userId: item.account });
    setFollowings(response2);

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

  const onBulkFollower = async () => {

    setIsLoading(true);

    const request = {
      userId: selectedUser.account,
      likerIds: generatedFollowers.map(x => x.account),
    }

    const response = await GiveFollowingManual(request);

    if (response?.success) {
      setIsLoading(false);
      setMessage("Giving Follows Successful!!");
      setOpen(true);
      setGeneratedFollowers([]);
      setGeneratedFollowing([]);
      setIsFollowing(false);
      setIsFollower(false);
      const response = await ApiGetFollowerStatus({ userId: selectedUser.account });
      setFollowers(response);
    } else {
      setMessage(response?.message || "Something went wrong");
      setOpen(true);
    }
  };

  const onBulkFollowing = async () => {

    setIsLoading(true);

    const request = {
      userId: selectedUser.account,
      likerIds: generatedFollowing.map(x => x.account),
    }

    const response = await GiveFollowerManual(request);

    if (response?.success) {
      setIsLoading(false);
      setMessage("Giving Follows Successful!!");
      setOpen(true);
      setGeneratedFollowers([]);
      setGeneratedFollowing([]);
      setIsFollowing(false);
      setIsFollower(false);
      const response = await ApiGetFollowStatus({ userId: selectedUser.account });
      setFollowings(response);
    } else {
      setMessage(response?.message || "Something went wrong");
      setOpen(true);
    }
  };

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  const onGenerateFollower = () => {
    const randomUsers = users.sort(() => Math.random() - 0.5).slice(0, value);
    const foIds = followers.map(item => item.likerId);
    setGeneratedFollowers(randomUsers.filter(x => !foIds.includes(x.account)));
    setIsFollower(true);
    setIsFollowing(false);
  }

  const onGenerateFollowing = () => {
    const randomUsers = users.sort(() => Math.random() - 0.5).slice(0, value);
    const foIds = followings.map(item => item.userId);
    setGeneratedFollowing(randomUsers.filter(x => !foIds.includes(x.account)));
    setIsFollowing(true);
    setIsFollower(false);
  }

  return (
    <Container>

      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Admin", path: "/admin/admins" },
            { name: "Give Follows" },
          ]}
        />
      </Box>

      <Grid container>

        <Grid item md={6} xs={12}>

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
                />
                <Box sx={{ mt: 1 }} />
              </div>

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
              User Counts ({users.length})
            </Typography>
            <Grid container spacing={2} alignItems="center">
              <Grid item>
                <PersonIcon />
              </Grid>
              <Grid item xs>
                <Slider
                  aria-labelledby="input-slider"
                  max={users.length}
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
                    max: users.length,
                    type: "number",
                  }}
                  value={value}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                />
              </Grid>
            </Grid>
          </Box>

          <Typography variant="h6" style={{ display: 'flex', flexDirection: 'row' }}>

            <div style={{ color: 'red' }}>{UtilService.fullName(selectedUser) || 'Someone'}</div> &nbsp;

            is going to make followers

            <div style={{ color: 'red' }}> &nbsp; {value} &nbsp; </div>

            users &nbsp;<Button onClick={onGenerateFollower}>Generate</Button>

            <Button
              variant="contained"
              disabled={!(selectedUser && generatedFollowers.length > 0)}
              color="primary"
              onClick={onBulkFollower}
            >
              Bulk Follower
            </Button>
          </Typography>

          <Typography variant="h6" style={{ display: 'flex', flexDirection: 'row', marginTop: 12 }}>

            <div style={{ color: 'red' }}>{UtilService.fullName(selectedUser) || 'Someone'}</div> &nbsp;

            is going to make followings

            <div style={{ color: 'red' }}> &nbsp; {value} &nbsp; </div>

            users &nbsp;<Button onClick={onGenerateFollowing}>Generate</Button>

            <Button
              variant="contained"
              disabled={!(selectedUser && generatedFollowing.length > 0)}
              color="primary"
              onClick={onBulkFollowing}
            >
              Bulk Following
            </Button>
          </Typography>

        </Grid>

        <Grid item md={6} xs={12}>
          <Typography variant="h5">
            {(UtilService.fullName(selectedUser) || 'Someone') + `'s Follower ( ${followers.length} )`}
          </Typography>

          <Box flexDirection={'row'} display={'flex'} flexWrap={'wrap'}>
            {followers?.slice(0, 30)?.map((item, index) => <div key={index}>
              <NavLink to={`/contents/users/${item.likerId}`}>
                <Avatar src={item?.liker?.avatar} style={{ background: '#000', margin: 5, border: '1px solid #000' }} />
              </NavLink>
            </div>)}
          </Box>

          <Typography variant="h5" style={{ marginTop: 22 }}>
            {(UtilService.fullName(selectedUser) || 'Someone') + `'s Following ( ${followings.length} )`}
          </Typography>

          <Box flexDirection={'row'} display={'flex'} flexWrap={'wrap'}>
            {followings?.slice(0, 30)?.map((item, index) => <div key={index}>
              <NavLink to={`/contents/users/${item.userId}`}>
                <Avatar src={item?.user?.avatar} style={{ background: '#000', margin: 5, border: '1px solid #000' }} />
              </NavLink>
            </div>)}
          </Box>

          {
            isFollower && <>
              <Typography variant="h5" style={{ marginTop: 20 }}>
                {`Generating Followers ( ${generatedFollowers.length} )`}
              </Typography>

              <Box flexDirection={'row'} display={'flex'} flexWrap={'wrap'}>
                {generatedFollowers?.slice(0, 30)?.map((item, index) => <div key={index}>
                  <NavLink to={`/contents/users/${item.account}`}>
                    <Avatar src={item?.avatar} style={{ background: '#000', margin: 5, border: '1px solid #000' }} />
                  </NavLink>
                </div>)}
              </Box>
            </>
          }

          {
            isFollowing && <>
              <Typography variant="h5" style={{ marginTop: 20 }}>
                {`Generating Followings ( ${generatedFollowing.length} )`}
              </Typography>

              <Box flexDirection={'row'} display={'flex'} flexWrap={'wrap'}>
                {generatedFollowing?.slice(0, 30)?.map((item, index) => <div key={index}>
                  <NavLink to={`/contents/users/${item.account}`}>
                    <Avatar src={item?.avatar} style={{ background: '#000', margin: 5, border: '1px solid #000' }} />
                  </NavLink>
                </div>)}
              </Box>
            </>
          }

        </Grid>

      </Grid>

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
            message === "Giving Follows Successful!!"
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

export default GiveFollowPage;
