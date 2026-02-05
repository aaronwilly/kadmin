import React, { useEffect, useMemo, useState } from 'react';
import { Avatar, Box, Button, Grid, MenuItem, Select, Snackbar, styled, TextField, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { CreateBulkKlikPasses, GetBrands, GetCollections, GetUsers } from 'app/common/api';
import { ConvertImg } from 'app/common/function';
import { DEMO_AVATAR } from 'keys';

const placeholder = [
  {
    "title": "title",
    "description": "description",
    "imageUrl": "https://picsum.photos/200",
    "royalties": 150,
    "tags": "image,thumbnail",
    "type": "ERC1155",
    "supply": 5,
    "totalSupply": 5
  },
  {
    "title": "title",
    "description": "description",
    "imageUrl": "https://picsum.photos/200",
    "royalties": 150,
    "tags": "image,thumbnail",
    "type": "ERC721",
    "supply": 1,
    "totalSupply": 1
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

const KlikPasses = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [focus, setFocus] = useState(false);
  const [open, setOpen] = useState(false);
  const [brands, setBrands] = useState([]);
  const [collections, setCollections] = useState([]);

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
    brand: Yup.string(),
    collection: Yup.string(),
  });

  const { register, handleSubmit, formState: { errors }, setValue, reset, getValues, watch } = useForm({ resolver: yupResolver(schema) });

  const watchCreatorId = watch('creatorId');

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

  useEffect(() => {
    const fetchBrandAndCollection = async () => {
      const response1 = await GetBrands({ creatorId: watchCreatorId })
      const response2 = await GetCollections({ creatorId: watchCreatorId })
      response1 && setBrands(response1);
      response2 && setCollections(response2);
    }

    fetchBrandAndCollection();
  }, [watchCreatorId])

  const handleSelect = (item) => {
    setSearchValue((item?.firstName && item?.firstName !== '') ? `${item?.firstName} ${item?.lastName}` : item?.username);
    setValue('creatorId', item.account);
    setFocus(false);
  };

  const onUpload = async (data) => {
    const response = await CreateBulkKlikPasses({ klikPasses: JSON.parse(data.jsonArrayData), creatorId: data.creatorId, brand: data.brand, collection: data.collection });
    response?.success && setOpen(true);
    response?.success && reset({ jsonArrayData: '', creatorId: '', brand: '', collection: '' });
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
            <Typography>Create multiple keys with JSON. You can upload 100 ~ 1000 keys with one click.(title, description, imageUrl, royalties, type, supply, totalSupply fields are required, others are optional.)</Typography><br/>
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
          {watchCreatorId && <Box mb={4}>
            <Typography fontWeight={600}>Brand</Typography>
            <Select sx={{ width: 300, height: 50 }} value={getValues('brand')} onChange={event => setValue('brand', event.target.value)}>
              {brands.length > 0 ?
                brands.map((item, index) => (
                  <MenuItem key={index} value={item._id}>{item.title}</MenuItem>
                ))
                :
                <MenuItem value=''>No Brand</MenuItem>
              }
            </Select>
            <Typography fontSize={12} color='#f00'>{errors.brand?.message}</Typography>
          </Box>}
          {watchCreatorId && <Box mb={4}>
            <Typography fontWeight={600}>Collection</Typography>
            <Select sx={{ width: 300, height: 50 }} value={getValues('collection')} onChange={event => setValue('collection', event.target.value)}>
              {collections.length > 0 ?
                collections.map((item, index) => (
                  <MenuItem key={index} value={item._id}>{item.title}</MenuItem>
                ))
                :
                <MenuItem value=''>No Collection</MenuItem>
              }
            </Select>
            <Typography fontSize={12} color='#f00'>{errors.collection?.message}</Typography>
          </Box>}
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

export default KlikPasses;
