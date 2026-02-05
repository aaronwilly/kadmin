import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Checkbox, Grid, Modal, Snackbar, TextField } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { Box, styled,  } from '@mui/system';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Paragraph } from 'app/components/Typography';
import useAuth from 'app/hooks/useAuth';
import { SendCode, VerifyCode } from '../../common/api';

const FlexBox = styled(Box)(() => ({ display: 'flex', alignItems: 'center' }));

const JustifyBox = styled(FlexBox)(() => ({ justifyContent: 'center' }));

const ContentBox = styled(Box)(() => ({
  height: '100%',
  padding: 24,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const JWTRoot = styled(JustifyBox)(() => ({
  minHeight: '100% !important',
  background: '#1A2038',

  '& .card': {
    maxWidth: 800,
    minHeight: 400,
    borderRadius: 12,
    margin: '1rem',
    display: 'flex',
    alignItems: 'center',
  },
}));

const style = {
  width: '300px',
  height: '200px',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between'
};

const initialValues = {
  email: '',
  password: '',
  remember: true,
};

const validationSchema = Yup.object().shape({
  password: Yup.string().min(6, 'Password must be 6 character length').required('Password is required!'),
  email: Yup.string().email('Invalid Email address').required('Email is required!'),
});

const JwtLogin = () => {
  const navigate = useNavigate();
  const { login, setSession } = useAuth();

  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [open, setOpen] = useState(false);
  const [jwtToken, setJwtToken] = useState(null);

  const handleFormSubmit = async (values) => {
    setLoading(true);
    try {
      const accessToken = await login(values.email, values.password);
      if (accessToken) {
        setJwtToken(accessToken);
        setEmail(values.email);
        setModalVisible(true);
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
    }
  };

  const onSendAgain = async () => {
    await SendCode({ email });
  }

  const onVerify = async () => {
    const response = await VerifyCode({ email, code })
    if (response?.success) {
      setSession(jwtToken);
      navigate('/');
    } else {
      setOpen(true);
    }
  }

  const handleClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  }

  return (
    <JWTRoot>
      <Card className='card'>
        <Grid container>
          <Grid item sm={6} xs={12} p={6}>
            <img src='/assets/images/new/logo.png' alt='' style={{ width: '100%' }} />
          </Grid>

          <Grid item sm={6} xs={12}>
            <ContentBox>
              <Formik
                onSubmit={handleFormSubmit}
                initialValues={initialValues}
                validationSchema={validationSchema}
              >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
                  <form onSubmit={handleSubmit}>
                    <TextField
                      fullWidth
                      size='small'
                      type='email'
                      name='email'
                      label='Email'
                      variant='outlined'
                      onBlur={handleBlur}
                      value={values.email}
                      onChange={handleChange}
                      helperText={touched.email && errors.email}
                      error={Boolean(errors.email && touched.email)}
                      sx={{ mb: 3 }}
                    />

                    <TextField
                      fullWidth
                      size='small'
                      name='password'
                      type='password'
                      label='Password'
                      variant='outlined'
                      onBlur={handleBlur}
                      value={values.password}
                      onChange={handleChange}
                      helperText={touched.password && errors.password}
                      error={Boolean(errors.password && touched.password)}
                      sx={{ mb: 1.5 }}
                    />

                    <FlexBox justifyContent='space-between'>
                      <FlexBox gap={1}>
                        <Checkbox
                          size='small'
                          name='remember'
                          onChange={handleChange}
                          checked={values.remember}
                          sx={{ padding: 0 }}
                        />

                        <Paragraph>Remember Me</Paragraph>
                      </FlexBox>

                    </FlexBox>

                    <LoadingButton
                      type='submit'
                      color='primary'
                      loading={loading}
                      variant='contained'
                      sx={{ my: 2 }}
                    >
                      Login
                    </LoadingButton>
                  </form>
                )}
              </Formik>
            </ContentBox>
          </Grid>
        </Grid>
      </Card>

      <Modal
        open={modalVisible}
        onClose={() => setModalVisible(false)}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box sx={style}>
          <TextField id='outlined-basic' label='Verification Code' variant='outlined' value={code} onChange={event => setCode(event.target.value)} />
          <FlexBox justifyContent='space-between'>
            <Button color='primary' variant='outlined' onClick={onSendAgain}>Send Again</Button>
            <Button color='primary' variant='contained' onClick={onVerify}>Verify</Button>
          </FlexBox>
        </Box>
      </Modal>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity='error' sx={{ width: '100%' }} variant='filled'>
          Verification Failed!
        </Alert>
      </Snackbar>
    </JWTRoot>
  );
};

export default JwtLogin;
