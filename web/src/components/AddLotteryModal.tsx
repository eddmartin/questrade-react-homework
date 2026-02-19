import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
} from '@mui/material';
import { Formik, Form } from 'formik';
import { useState } from 'react';
import * as Yup from 'yup';
import { createLottery, type Lottery } from '../services/lotteryService';

interface AddLotteryModalProps {
  open: boolean;
  onClose: () => void;
  onLotteryCreated: () => void;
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

const inputMinLength = 4;

const validationSchema = Yup.object({
  name: Yup.string()
    .min(inputMinLength, `Lottery name must be at least ${inputMinLength} characters`)
    .required('Lottery name is required'),
  prize: Yup.string()
    .min(inputMinLength, `Prize must be at least ${inputMinLength} characters`)
    .required('Prize is required'),
});



export function AddLotteryModal({ open, onClose, onLotteryCreated }: AddLotteryModalProps) {
  const [formIsSubmitting, setFormIsSubmitting] = useState(false);

  const handleClose = (onClose: () => void) => {
    if (formIsSubmitting)
      return;
  
    onClose();
  };

  const handleSubmit = async (values: { name: string; prize: string }) => {
    if (!validationSchema.isValidSync(values)) {
      console.error('Invalid form values', values);
      return;
    }

    setFormIsSubmitting(true);


    setTimeout(async () => {
      const lottery: Lottery = { name: values.name, prize: values.prize, type: 'simple' };
  
      try {
        await createLottery(lottery);
        onLotteryCreated();
        onClose();
      } catch (error) {
        console.error(error);
        setFormIsSubmitting(false);
      } finally {
        setFormIsSubmitting(false);
      }
    }, 2000);
  };

  return (    
    <Modal open={open} onClose={() =>handleClose(onClose)}>
      <Box sx={modalStyle}>
        <Typography variant="h6" component="h2" sx={{ mb: 3 }}>
          Add New Lottery
        </Typography>

        <Formik
          initialValues={{ name: '', prize: '' }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form>
              <Stack spacing={3}>
                <TextField
                  name="name"
                  label="Lottery Name"
                  placeholder="Enter lottery name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.name && Boolean(errors.name)}
                  helperText={errors && errors.name}
                  fullWidth
                />

                <TextField
                  name="prize"
                  label="Prize"
                  placeholder="Enter prize description"
                  value={values.prize}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.prize && Boolean(errors.prize)}
                  helperText={errors && errors.prize}                  
                  fullWidth
                />

                <Stack direction="row" spacing={2} justifyContent="flex-end">
                  <Button variant="outlined" onClick={() => handleClose(onClose)} disabled={formIsSubmitting}>
                    Cancel
                  </Button>
                  <Button 
                    variant="contained" 
                    type="submit" 
                    loading={formIsSubmitting} 
                    disabled={touched.name && touched.prize && Object.keys(errors).length > 0} 
                  >
                    Create
                  </Button>
                </Stack>
              </Stack>
            </Form>
          )}
        </Formik>
      </Box>
    </Modal>
  );
}
