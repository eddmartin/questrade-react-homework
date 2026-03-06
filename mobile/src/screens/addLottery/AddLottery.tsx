import { Form, Formik } from "formik";
import { View, Text, Button, TextInput, StyleSheet, SafeAreaContext, Pressable } from "react-native";
import * as Yup from 'yup';
import { useNewLottery } from "../../hooks/useNewLottery";
import { useStackNavigation } from "../../navigation/StackNavigation";

const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required').min(4, 'Name must be at least 4 characters'),
    prize: Yup.string().required('Prize is required').min(4, 'Prize must be at least 4 characters'),
});

export default function AddLottery() {

    const { createNewLottery } = useNewLottery();
    const navigation = useStackNavigation();

    async function handleCreate(values: { name: string; prize: string }) {
        await createNewLottery({ name: values.name, prize: values.prize });

        navigation.navigate('Home');
    }

    return (

        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Add Lottery</Text>
            </View>
            <Formik
            initialValues={{ name: '', prize: '' }}
            validationSchema={validationSchema}
            onSubmit={handleCreate}>
                {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (

                <View style={styles.form}>
                    <Text style={styles.text}>Lottery Name</Text>
                    <TextInput style={styles.input} value={values.name} onChangeText={handleChange('name')} onBlur={handleBlur('name')} />
                    {errors.name && <Text style={styles.error}>{errors.name}</Text>}

                    <Text style={styles.text}>Prize</Text>
                    <TextInput style={styles.input} value={values.prize} onChangeText={handleChange('prize')} onBlur={handleBlur('prize')} />
                    {errors.prize && <Text style={styles.error}>{errors.prize}</Text>}
                    <Pressable
                        style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : null,
                            (!touched.prize && !touched.name) || Object.keys(errors).length > 0 
                            ? styles.buttonDisabled : null]} 
                        disabled={(!touched.prize && !touched.name) || Object.keys(errors).length > 0}
                        onPress={() => handleCreate(values)}
                    >
                        <Text style={styles.buttonText}>Create</Text>
                    </Pressable>
                </View>
        )}
        </Formik>
    </View>
    );
}   

export const styles = StyleSheet.create({
    
    header: {
        flexDirection: 'row',
        width: '100%',
        padding: 20,
    },
    form: {
        width: '100%',
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    input: {
        borderBottomWidth: 1,
        borderColor: 'gray',
        padding: 10,
        marginBottom: 10,
        width: '100%',
        fontSize: 16,
    },
    button: {
        backgroundColor: 'blue',
        color: 'white',
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
        width: '30%'
    },
    buttonPressed: {
        backgroundColor: 'darkblue',
    },
    buttonDisabled: {
        backgroundColor: 'gray',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    error: {
        color: 'red',
        fontSize: 12,
        marginBottom: 10,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});