import React, { useEffect, useState } from 'react';
import { Avatar, Box, Chip, styled, Typography } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import { GetIndividualUserNotifications, GetUserAnalytic } from 'app/common/api';
import { useParams } from "react-router-dom";
import { getDisplayName } from 'app/common/function';
import Grid from '@mui/material/Unstable_Grid2'; // Grid version 2
import moment from 'moment';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },

  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' },
  },
}));

const Img = styled('img')(() => ({
  width: '73px',
  height: '120px',
  marginRight: '12px',
  border: '1px solid #000',
  borderRadius: 6,
  boxShadow: '2px 2px 2px 0px rgba(82, 74, 74, 0.35)',
  background: '#000'
}));

const Title1 = styled('div')(() => ({
  color: 'blue',
  background: '#666666',
  '-webkit-background-clip': 'text',
  '-moz-background-clip': 'text',
  backgroundClip: 'text',
  // textShadow: '0px 3px 3px rgba(255,255,255,0.5)',
  fontSize: 34,
  marginTop: 12
}));

const AppUserDetailPage = () => {

  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [activities, setActivities] = useState([]);

  const loadData = async () => {
    const response1 = await GetUserAnalytic({ userAccount: id });
    const response2 = await GetIndividualUserNotifications({ account: id, pageSize: 100 });
    setUserData(response1);
    setActivities(response2);
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, [])

  return (
    <Container>

      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Users', path: '/contents/users' }, { name: 'User' }]} />
      </Box>

      <SimpleCard title='Users'>

        <Grid container spacing={3}>

          <Grid item md={2} sm={6} xs={12}>
            <Avatar
              alt="Remy Sharp"
              src={userData?.user?.avatar}
              sx={{ width: 130, height: 130 }}
              style={{ backgroundColor: "#000" }}
            />
          </Grid>

          <Grid item md={4} sm={6} xs={12}>

            <Typography variant="h4" component="h2">
              {getDisplayName(userData?.user)}
            </Typography>

            <Box marginTop={1}>Email: <Chip label={userData?.user?.email} /></Box>
            <Box marginTop={1}>Wallet: <Chip label={id} /></Box>
            <Box marginTop={1}>KlikCoins: <Chip label={userData?.user?.balance} /></Box>
            <Box marginTop={1}>Credits: <Chip label={userData?.user?.credit} /></Box>
            <Box marginTop={1}>Auction Dollar: <Chip label={userData?.user?.auctionDollar} /></Box>
            <Box marginTop={1}>Created Date: <Chip label={moment(userData?.user?.createdAt).fromNow()} /></Box>
            <Box marginTop={1}>Last Activity Date: <Chip label={moment(userData?.user?.updatedAt).fromNow()} /></Box>

          </Grid>

          <Grid item md={6} sm={6} xs={12}>
            <Title1> Keys </Title1>

            <Grid container direction={'row'}>
              {userData?.lazyMints?.map((item, index) => <div key={index}>
                <Img src={item.thumbnail} alt='' />
              </div>)}
              {userData?.lazyMints.length === 0 && <Typography variant='caption'>No keys</Typography>}
            </Grid>

            <Title1> Images </Title1>

            <Grid container direction={'row'}>
              {userData?.images?.map((item, index) => <div key={index}>
                <Img src={item.imageUrl} alt='' />
              </div>)}
              {userData?.images.length === 0 && <Typography variant='caption'>No images</Typography>}

            </Grid>

            <Title1> Videos </Title1>

            <Grid container direction={'row'}>
              {userData?.videos?.map((item, index) => <div key={index}>
                <Img src={item.uploadcare_thumbnail} alt='' />
              </div>)}
              {userData?.videos.length === 0 && <Typography variant='caption'>No videos</Typography>}
            </Grid>

            <Title1> Followers ({userData?.followers}) </Title1>
            <Title1> Followings ({userData?.followings}) </Title1>
            <Title1> Likes ({userData?.likes}) </Title1>
            <Title1> Comments ({userData?.comments}) </Title1>


          </Grid>

          <Grid item md={12} sm={12} xs={12}>
            <Title1> Activities </Title1>
            {activities.map((item, index) => <div key={index}>
              {item.body}
            </div>)}
          </Grid>


        </Grid>

      </SimpleCard>

    </Container>
  );
};

export default AppUserDetailPage;
