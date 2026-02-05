import { useEffect, useState } from 'react';
import { Box, styled, TextField, Button, MenuItem, Select, Modal, Typography, Grid } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import SimpleLoadingDialog from 'app/views/contents/dialog/SimpleLoadingDialog';
import { GetNotificationTemplates, CreateNotificationTemplate, UpdateNotificationTemplate } from 'app/common/api';
import { CapitalizeString } from 'app/common/function';

const TextArea = styled(TextField)(() => ({
  width: '100%',
  marginBottom: '16px',
  marginTop: '16px'
}));

const Selecting = styled(Select)(() => ({
  width: 200,
}));

const Container = styled('div')(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' },
  },
}));

const exportBtnStyle = {
  position: 'absolute',
  top: 12,
  right: 16,
};

const formBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 5,
};

const NotificationTemplate = () => {

  const [notificationTemplates, setNotificationTemplates] = useState([]);
  const [type, setType] = useState('');
  const [body, setBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [trigger, setTrigger] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [newType, setNewType] = useState('');
  const [newBody, setNewBody] = useState('{{username}} {{link}}');

  useEffect(() => {
    const loadData = async () => {
      const response = await GetNotificationTemplates();
      response && setNotificationTemplates(response);
    }

    loadData().then();
  }, [trigger])

  const onHandleChange = (event) => {
    const found = notificationTemplates.find(item => item.type === event.target.value);
    setType(found.type);
    setBody(found.body);
  };

  const onSave = async () => {
    setIsLoading(true);
    await UpdateNotificationTemplate({ type, body });
    setIsLoading(false);
    setTrigger(trigger + 1);
  }

  const onAdd = async () => {
    const response = await CreateNotificationTemplate({ type: newType, body: newBody });
    response?.success && setModalVisible(false);
    setTrigger(trigger + 1);
  }

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: 'Contents', path: '/contents/guide' }, { name: 'Notification Templates' }]} />
      </Box>

      <SimpleCard title="Notification Templates">
        <Button variant='outlined' sx={exportBtnStyle} onClick={() => setModalVisible(true)}>Add</Button>
        <Selecting size="small" value={type} onChange={onHandleChange}>
          {notificationTemplates.map((item, index) => (
            <MenuItem key={index} value={item.type}>{CapitalizeString(item.type)}</MenuItem>
          ))}
        </Selecting>

        <TextArea
          type="text"
          label="Body"
          value={body || ''}
          onChange={e => setBody(e.target.value)}
          validators={["required"]}
          errorMessages={["this field is required"]}
        />

        <Button variant="contained" color="primary" onClick={onSave}>Save</Button>

      </SimpleCard>

      <Box py={12} />

      <SimpleLoadingDialog open={isLoading} />

      <Modal open={modalVisible} onClose={() => setModalVisible(false)}>
        <Box sx={formBoxStyle}>
          <Typography variant='h4' textAlign='center'>Add New Notification Template</Typography>
          <Grid container>
            <Grid item xs={12} mt={2}>
              <Typography mb={1} fontWeight={600}>Type</Typography>
              <TextField size='small' sx={{ width: '100%' }} value={newType} onChange={event => setNewType(event.target.value)} />
            </Grid>
            <Grid item xs={12} mt={2}>
              <Typography mb={1} fontWeight={600}>Body</Typography>
              <TextField size='small' sx={{ width: '100%' }} value={newBody} onChange={event => setNewBody(event.target.value)} />
            </Grid>
          </Grid>
          <Box pt={5} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant='outlined' sx={{ minWidth: '25%' }} disabled={newType === '' || newBody === '{{username}} {{link}}'} onClick={() => onAdd()}>Add</Button>
          </Box>
        </Box>
      </Modal>
    </Container>
  );
};

export default NotificationTemplate;
