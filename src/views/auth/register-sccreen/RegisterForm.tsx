/**React Imports */
import { View } from 'react-native';
import React from 'react';

/** Local Import*/
import { InputForm } from '../../../components/forms/fields';
import { RegisterBuilder } from '../../../components/forms/core';
import { RegisterScreenStyles as styles } from './styles';

/** Types*/
interface RegisterFormProps {
    control: any;
}

/** Main export*/
const RegisterForm: React.FC<RegisterFormProps> = ({ control }) => {
    return (
        <View style={styles.np_form_content}>
            {RegisterBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
        </View>
    );
};

export default RegisterForm;
