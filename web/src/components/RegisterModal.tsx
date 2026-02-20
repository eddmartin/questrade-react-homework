import { Box, Button, Modal, Stack, TextField, Typography } from "@mui/material";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import { modalStyle } from "../styles/sharedStyles";
export function RegisterModal({ open, onClose, onRegisterSubmit }: { open: boolean, onClose: () => void, onRegisterSubmit: (name: string) => void, onSuccess: () => void }) {

    const validationSchema = Yup.object({
        name: Yup.string()
            .min(3, 'Name must be at least 3 characters')
            .max(50, 'Name must be less than 50 characters')
            .required('Name is required'),
    });

    function handleSubmit(values: { name: string; }) {
        onRegisterSubmit(values.name)
    }

    function handleClose(): void {   
        onClose();     
    }


    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={modalStyle}>
                <Typography variant="h6" component="h2" sx={{ mb: 3 }}>
                    Register for Lottery
                </Typography>

                <Formik
                    initialValues={{ name: '' }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
                        <Form>
                            <Stack spacing={3}>
                                <TextField
                                    name="name"
                                    label="Name"
                                    placeholder="Enter your name"
                                    value={values.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.name && Boolean(errors.name)}
                                    helperText={errors && errors.name}
                                    fullWidth
                                />
                                <Stack direction="row" spacing={2} justifyContent="flex-end">
                                    <Button variant="outlined" onClick={() => onClose()} disabled={isSubmitting}>
                                        Cancel
                                    </Button>
                                    <Button variant="contained" type="submit" loading={isSubmitting} disabled={touched.name && Boolean(errors.name)}>
                                        Register
                                    </Button>
                                </Stack>
                            </Stack>
                        </Form>
                    )}
                </Formik>
            </Box>
        </Modal>
    )
}