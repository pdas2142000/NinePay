/**React Imports */
import { View } from 'react-native';
import React from 'react';

/** Liabary*/
import { Control } from 'react-hook-form';

/*Local Import*/
import { ForgotStyles as styles } from './styles';
import { ForgetFormValues } from '../types/AuthFormTypes';
import { ForgetBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';

/** Types*/
interface ForgotFormProps {
    control: Control<ForgetFormValues>;
}

/*Main export*/
const ForgotForm: React.FC<ForgotFormProps> = ({ control }) => {
    return (
        <View style={styles.np_form_content}>
            {ForgetBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
        </View>
    );
};

export default ForgotForm;
