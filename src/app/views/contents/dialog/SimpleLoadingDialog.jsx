import { CircularProgress } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import { SimpleCard } from 'app/components';

export default function SimpleLoadingDialog(props) {
  const { onClose, selectedValue, ...other } = props;

  function handleClose() {
    onClose(selectedValue);
  }

  return (
    <Dialog onClose={handleClose} aria-labelledby="simple-dialog-title" {...other}>
      <SimpleCard>
        <CircularProgress className="progress" />
      </SimpleCard>
    </Dialog>
  );
}
