import { Box, Card, Grid, Icon, IconButton, styled, Tooltip } from '@mui/material';
import { Small } from 'app/components/Typography';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GetCounts } from '../../../common/api';

const StyledCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '24px !important',
  background: theme.palette.background.paper,
  [theme.breakpoints.down('sm')]: { padding: '16px !important' },
}));

const ContentBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  '& small': { color: theme.palette.text.secondary },
  '& .icon': { opacity: 0.6, fontSize: '44px', color: theme.palette.primary.main },
}));

const Heading = styled('span')(({ theme }) => ({
  margin: 0,
  marginLeft: 12,
  marginTop: '4px',
  fontSize: '14px',
  fontWeight: '500',
  color: theme.palette.primary.main,
}));

const StatCards = () => {

  const navigate = useNavigate();

  const [countList, setCountList] = useState([]);

  useEffect(() => {
    const loadCountList = async () => {
      const response = await GetCounts();
      setCountList(response);
    }

    loadCountList().then();
  }, [])

  if (countList.length === 0) return <></>

  return (
    <Grid container spacing={3} sx={{ mb: '24px' }}>
      <Grid item xs={12} md={6} lg={3}>
        <StyledCard elevation={6}>
          <ContentBox>
            <Icon className='icon'>{'person'}</Icon>
            <div>
              <Box ml='12px'>
                <Small>All Users</Small>
                <Heading>{countList[0].amount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Deleted Users</Small>
                <Heading>{countList[0].delCount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Fraud Users</Small>
                <Heading>{countList[0].fraudCount}</Heading>
              </Box>
            </div>

          </ContentBox>

          <Tooltip title='View Details' placement='top' onClick={() => navigate('/contents/users')}>
            <IconButton>
              <Icon>arrow_right_alt</Icon>
            </IconButton>
          </Tooltip>
        </StyledCard>
      </Grid>

      <Grid item xs={12} md={6} lg={3}>
        <StyledCard elevation={6}>
          <ContentBox>
            <Icon className='icon'>{'ondemand_video'}</Icon>
            <div>
              <Box ml='12px'>
                <Small>All Videos</Small>
                <Heading>{countList[1].amount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Deleted Videos</Small>
                <Heading>{countList[1].videoDeletedCount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Locked Videos</Small>
                <Heading>{countList[1].videoLockedCount}</Heading>
              </Box>
            </div>

          </ContentBox>

          <Tooltip title='View Details' placement='top' onClick={() => navigate('/contents/videos')}>
            <IconButton>
              <Icon>arrow_right_alt</Icon>
            </IconButton>
          </Tooltip>
          
        </StyledCard>
      </Grid>

      <Grid item xs={12} md={6} lg={3}>
        <StyledCard elevation={6}>
          <ContentBox>
            <Icon className='icon'>{'image'}</Icon>
            <div>
              <Box ml='12px'>
                <Small>All Images</Small>
                <Heading>{countList[2].amount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Deleted Images</Small>
                <Heading>{countList[2].imageDeletedCount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Locked Images</Small>
                <Heading>{countList[2].imageLockedCount}</Heading>
              </Box>
            </div>

          </ContentBox>

          <Tooltip title='View Details' placement='top' onClick={() => navigate('/contents/images')}>
            <IconButton>
              <Icon>arrow_right_alt</Icon>
            </IconButton>
          </Tooltip>
        </StyledCard>
      </Grid>

      <Grid item xs={12} md={6} lg={3}>
        <StyledCard elevation={6}>
          <ContentBox>
            <Icon className='icon'>{'key'}</Icon>
            <div>
              <Box ml='12px'>
                <Small>All Keys</Small>
                <Heading>{countList[3].amount}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>On Sale Keys</Small>
                <Heading>{countList[3].onSaleKeys}</Heading>
              </Box>
              <Box ml='12px'>
                <Small>Fraud Keys</Small>
                <Heading>{countList[3].fraudKeysCount}</Heading>
              </Box>
            </div>

          </ContentBox>

          <Tooltip title='View Details' placement='top' onClick={() => navigate('/contents/keys')}>
            <IconButton>
              <Icon>arrow_right_alt</Icon>
            </IconButton>
          </Tooltip>
        </StyledCard>
      </Grid>
    </Grid>
  );
};

export default StatCards;
