import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, CircularProgress, Grid, Snackbar, styled, TextField, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { v4 as uuidv4 } from 'uuid';
import { CreateBlog, GetBlog, UpdateBlog, uploadImageToS3 } from 'app/common/api';
import ReactQuill from 'react-quill';
import "react-quill/dist/quill.snow.css";

const Container = styled('div')(({ theme }) => ({
  margin: 30,

  [theme.breakpoints.down('sm')]: { margin: 16 },
  '& .breadcrumb': {
    marginBottom: 30,
    [theme.breakpoints.down('sm')]: { marginBottom: 16 },
  },
}));


const Blog = ({ onChange }) => {

  const navigate = useNavigate();
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [open, setOpen] = useState(false);
  const [contents, setContents] = useState([{ id: "1", category: "", description: "" }])

  const fileInputRef = useRef(null);

  const schema = Yup.object().shape({
    image: Yup.string().required('required'),
    category: Yup.string().required('required'),
    title: Yup.string().required('required'),
    note: Yup.string().required('required'),
  });

  const { register, handleSubmit, formState: { errors }, setValue, getValues, watch, reset } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    const fetchBlog = async () => {
      const response = await GetBlog({ _id: id });
      if (response) {
        setBlog(response);
        setContents(response.contents || [{ id: "1", category: "", description: "" }]); // Ensure a default value
      }
    };
  
    if (id !== 'new') fetchBlog();
  }, [id]);

  useEffect(() => {
    if (blog) {
      reset(prevValues => {
        if (JSON.stringify(prevValues) !== JSON.stringify(blog)) {
          return { image: blog.image, category: blog.category, title: blog.title, description: blog.description, note: blog.note };
        }
        return prevValues; // Avoid unnecessary updates
      });
    }
  }, [blog, reset]);

  const handleAddContent = () => {
    setContents([...contents, { id: Math.random().toString(), category: "", description: "" }])
  }

  const handleCategoryChange = (id, value) => {
    setContents(prevContents => 
      prevContents.map(content => 
        content.id === id ? { ...content, category: value } : content
      )
    );
  };

  const handleDescriptionChange = (id, value) => {
    setContents(prevContents => 
      prevContents.map(content => 
        content.id === id ? { ...content, description: value } : content
      )
    );
  }

  const removeBase64Header = (base64String) => {
    const headerIndex = base64String.indexOf(',');
    if (headerIndex !== -1) {
      return base64String.substring(headerIndex + 1);
    }
    return base64String;
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result;
        const response = await uploadImageToS3(uuidv4(), { path: 'blog', image: removeBase64Header(base64), type: 'image/png' });
        response.location && setValue('image', response.location);
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  }

  const onSave = async (data) => {

    const request = { ...data, contents }

    if (id === 'new') {
      const response = await CreateBlog(request);
      response?.success && setOpen(true);
      reset({ image: '', category: '', title: '', description: '', note: '', contents: [{ id: "1", category: "", description: "" }] });
      setContents('');
    } else {
      const response = await UpdateBlog({ ...request, _id: id });
      response?.success && setOpen(true);
    }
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

      <Box display='flex'>

        <Box>
          <input type='file' accept='image/*' style={{ display: 'none' }} onChange={handleFileChange} ref={fileInputRef} />
          <Button variant='contained' onClick={() => fileInputRef.current.click()}>{uploading ? <CircularProgress color='inherit' /> : 'Upload Image'}</Button>
        </Box>

        <Box ml={1}>
          {watch('image') !== '' && <img src={getValues('image')} alt='' style={{ width: 300 }} />}
        </Box>

      </Box>

      <Typography fontSize={12} color='#f00'>{errors.image?.message}</Typography>

      <Grid container>
        <Grid item xs={12} lg={8} my={2}>
          <Typography fontWeight={600}>Category</Typography>
          <TextField {...register('category')} fullWidth placeholder='Category' />
          <Typography fontSize={12} color='#f00'>{errors.category?.message}</Typography>
        </Grid>

        <Grid item xs={12} lg={8} my={2}>
          <Typography fontWeight={600}>Title</Typography>
          <TextField {...register('title')} fullWidth placeholder='Title' />
          <Typography fontSize={12} color='#f00'>{errors.title?.message}</Typography>
        </Grid>

        <Grid item xs={12} lg={8} my={2}>
          <Typography fontWeight={600}>Note</Typography>
          <TextField {...register('note')} fullWidth placeholder='Note' />
          <Typography fontSize={12} color='#f00'>{errors.note?.message}</Typography>
        </Grid>

        <Grid item xs={12} lg={8} my={2}>

          <Grid container direction={'row'} justifyContent={'space-between'} mb={2}>
            <Typography fontWeight={600}>Contents</Typography>
          </Grid>

          {contents?.map((content, index) => (
            <div key={index} className="space-y-4 p-6 border rounded-lg">

              <Typography mt={5} fontWeight={600}>Content {index + 1}</Typography>

              <div className="space-y-2">
                <TextField
                  id={`category-${content.id}`}
                  value={content.category}
                  onChange={(e) => handleCategoryChange(content.id, e.target.value)}
                  placeholder="Enter Category"
                  fullWidth
                />
              </div>
              <br />
              <div className="space-y-2 mt-2">
                <div className="min-h-[200px]">
                  <ReactQuill
                    theme="snow"
                    value={content.description}
                    onChange={(value) => handleDescriptionChange(content.id, value)}
                  />
                </div>
              </div>
            </div>
          ))}

          <br/>
          <Button className='mt-2' variant='outlined' onClick={handleAddContent}>New</Button>
          <Typography fontSize={12} color='#f00'>{errors.description?.message}</Typography>

        </Grid>
        <Grid item xs={12} lg={8} my={2}>
          <Button variant='contained' sx={{ float: 'right' }} onClick={handleSubmit(onSave)}>{id === 'new' ? 'Save' : 'Update'}</Button>
        </Grid>
      </Grid>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        onClose={handleClose}
        message={id === 'new' ? 'The Blog is successfully saved!' : 'The Blog is successfully updated!'}
      />
    </Container>
  )
}

export default Blog;