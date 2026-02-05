import React, { useEffect, useMemo, useState } from 'react';
import {Avatar, Box, Button, Grid, Snackbar, styled, TextField, Typography} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { CreateBulkVideos, GetUsers } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import { DEMO_AVATAR } from 'keys';

const placeholder = [
  {
    "title": "Big Buck Bunny",
    "description": "Big Buck Bunny tells the story of a giant rabbit with a heart bigger than himself. When one sunny day three rodents rudely harass him, something snaps... and the rabbit ain't no bunny anymore! In the typical cartoon tradition he prepares the nasty rodents a comical revenge.\\n\\nLicensed under the Creative Commons Attribution license\\nhttp://www.bigbuckbunny.org",
    "category": "category",
    "videoId": "uuid",
    "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "thumbnail": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
    "duration": 596
  }
]

const Container = styled('div')(({ theme }) => ({
  margin: 30,

  [theme.breakpoints.down('sm')]: { margin: 16 },
  '& .breadcrumb': {
    marginBottom: 30,
    [theme.breakpoints.down('sm')]: { marginBottom: 16 },
  },
}));

const Videos = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [focus, setFocus] = useState(false);
  const [open, setOpen] = useState(false);

  const schema = Yup.object().shape({
    jsonArrayData: Yup.string()
      .required('required')
      .test('is-json-array', 'Invalid format: expected an json array', function (value) {
        try {
          return Array.isArray(JSON.parse(value)) && JSON.parse(value).length > 0;
        } catch (error) {
          return false;
        }
      }),
    creatorId: Yup.string().required('required'),
  });

  const { register, handleSubmit, formState: { errors }, setValue, reset } = useForm({ resolver: yupResolver(schema) });

  const suggestions = useMemo(() => {
    return users.filter(item => item?.displayName?.toLowerCase().includes(searchValue.toLowerCase()));
  }, [users, searchValue])

  useEffect(() => {
    const fetchData = async () => {
      const response = await GetUsers();
      if (response) {
        const reUsers = response.map(item => {
          return {
            ...item,
            displayName: (item?.firstName && item?.firstName !== '') ? `${item?.firstName} ${item?.lastName}` : item?.username,
          }
        })
        setUsers(reUsers);
      }
    }

    fetchData().then();
  }, [])

  const handleSelect = (item) => {
    setSearchValue((item?.firstName && item?.firstName !== '') ? `${item?.firstName} ${item?.lastName}` : item?.username);
    setValue('creatorId', item.account);
    setFocus(false);
  };

  const onUpload = async (data) => {
    const response = await CreateBulkVideos({ videos: JSON.parse(data.jsonArrayData), creatorId: data.creatorId });
    response?.success && setOpen(true);
    response?.success && reset({ jsonArrayData: '', creatorId: '' });
    response?.success && setSearchValue('');
  }

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  return (
    <Container>
      <Box className='breadcrumb'>
        <ArrowBackIcon sx={{ cursor: 'pointer' }} onClick={() => navigate(-1)} />
      </Box>

      <Grid container>
        <Grid item xs={12} lg={8} p={2}>
          <Box mb={2}>
            <Typography>Create multiple videos with JSON. You can upload 100 ~ 1000 videos with one click.(videoUrl field is required, others are optional.)</Typography><br/>
            <Typography fontWeight={600}>JSON Array Data</Typography>
            <TextField { ...register('jsonArrayData')} fullWidth multiline={true} rows={25} placeholder={JSON.stringify(placeholder, null, 2)} />
            <Typography fontSize={12} color='#f00'>{errors.jsonArrayData?.message}</Typography>
          </Box>
        </Grid>
        <Grid item xs={12} lg={4} p={2}>
          <Box mb={4}>
            <Typography fontWeight={600}>Creator</Typography>
            <Box position='relative'>
              <TextField
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                sx={{ width: 300, height: 50 }}
                onFocus={() => setFocus(true)}
                onBlur={() => setTimeout(() => setFocus(false), 1000)}
              />
              {searchValue && suggestions.length > 0 && focus &&
                <Box maxWidth={400} maxHeight={400} bgcolor='white' borderRadius={2} boxShadow={3} p={1} overflow='auto' position='absolute' top={54} zIndex={99}>
                  {suggestions.map((item, index) => (
                    <Box key={index} p={1} display='flex' alignItems='center' sx={{ cursor: 'pointer' }} onClick={() => handleSelect(item)}>
                      <Avatar src={ConvertImg(item.avatar) || DEMO_AVATAR} alt='' />
                      <Typography ml={2}>{item.displayName}</Typography>
                    </Box>
                  ))}
                </Box>
              }
            </Box>
            <Typography fontSize={12} color='#f00'>{errors.creatorId?.message}</Typography>
          </Box>
          <Button variant='contained' sx={{ float: 'right' }} onClick={handleSubmit(onUpload)}>Upload</Button>
        </Grid>
      </Grid>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        onClose={handleClose}
        message='The data is successfully uploaded!'
      />
    </Container>
  )
}

export default Videos;
