import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
} from '@mui/material';

interface AddLotteryModalProps {
  open: boolean;
  onClose: () => void;
}

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

export function AddLotteryModal({ open, onClose }: AddLotteryModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" component="h2" sx={{ mb: 3 }}>
          Add New Lottery
        </Typography>

        <Stack spacing={3}>
          <TextField
            label="Lottery Name"
            placeholder="Enter lottery name"
            fullWidth
          />

          <TextField
            label="Prize"
            placeholder="Enter prize description"
            fullWidth
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="contained" onClick={onClose}>
              Create
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
