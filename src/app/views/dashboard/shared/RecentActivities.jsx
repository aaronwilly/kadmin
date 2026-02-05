import { useEffect, useState } from 'react';
import { Card, colors, Fab, Grid, Icon, lighten, styled, useTheme } from '@mui/material';
import { GetKeysTransfer, GetUserAnalytics } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import { DEMO_AVATAR } from 'keys';
import { NavLink } from 'react-router-dom';

const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
}));

const FabIcon = styled(Fab)(() => ({
  width: '44px !important',
  height: '44px !important',
  boxShadow: 'none !important',
}));

const H3 = styled('h3')(({ textcolor }) => ({
  margin: 0,
  color: textcolor,
  fontWeight: '500',
  marginLeft: '12px',
}));

const Img = styled('img')(() => ({
  width: '73px',
  height: '120px',
  marginRight: '12px',
  border: '1px solid #000',
  borderRadius: 6,
  boxShadow: '2px 2px 2px 0px rgba(82, 74, 74, 0.35)'
}));

const Avatar = styled('img')(() => ({
  width: '24px',
  height: '24px',
  marginRight: '4px',
}));

const Cspan = styled('span')(() => ({
  marginLeft: 4,
  fontSize: 12,
  color: colors.blue[700],
}));

const BoLine = styled('div')(() => ({
  width: 210,
  // border: '1px solid brown',
  margin: 3,
  padding: 4,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  borderRadius: 5,
  background: '#f0f0f0',
  overflow: 'hidden'
}));

const RecentActivities = () => {

  const { palette } = useTheme();
  const textError = palette.error.main;
  const bgError = lighten(palette.error.main, 0.85);

  const [klikPasses, setKlikPasses] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    loadKlikPasses();
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const loadUsers = async () => {
    const response = await GetUserAnalytics({ limit: 21 })
    setAllUsers(response)
  }

  const loadKlikPasses = async () => {
    const response = await GetKeysTransfer({ limits: 16 });
    response && setKlikPasses(response)
  }

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} md={6}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ background: 'rgba(9, 182, 109, 0.15)' }}>
              <Icon sx={{ color: '#08ad6c' }}>trending_up</Icon>
            </FabIcon>
            <H3 textcolor={'#08ad6c'}>Recent Selling Keys</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            {klikPasses.map((item, index) => <div key={index}>
              <Img src={item.klikpass.thumbnail} />
              <div style={{ textAlign: 'center', marginLeft: -8, marginTop: -8 }}>{item.price}</div>
            </div>)}
          </ContentBox>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ background: bgError, overflow: 'hidden' }}>
              <Icon sx={{ color: textError }}>star_outline</Icon>
            </FabIcon>
            <H3 textcolor={textError}>Recent Joined Users</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            {allUsers.map((item, index) =>
              <NavLink
                key={index}
                to={`/contents/users/${item.account}`}
              >
                <BoLine>
                  <Avatar src={ConvertImg(item?.avatar) || DEMO_AVATAR} alt='' loading='lazy' width={30} height={30} />
                  <Cspan>{item.email || item.phone}</Cspan>
                </BoLine>
              </NavLink>
            )}
          </ContentBox>
        </Card>
      </Grid>
    </Grid>
  );
};

export default RecentActivities;
