/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import { InputForm } from '../../../components/forms/fields';
import { LoginBuilder } from '../../../components/forms/core';

/** Liabary*/
import { Control } from 'react-hook-form';
import { LoginFormValues } from '../types/AuthFormTypes';

/*Types*/
interface LoginFormProps {
    control: Control<LoginFormValues>;
}

/*Main export*/
const LoginForm: React.FC<LoginFormProps> = ({ control }) => {
    const [remember, setRemember] = useState<boolean>(false);
    return (
        <View style={styles.np_form_content}>
            {LoginBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <View style={styles.np_row}>
                <TouchableOpacity
                    style={styles.np_remember_container}
                    onPress={() => setRemember(!remember)}
                    activeOpacity={0.7}
                >
                    <View
                        style={[
                            styles.np_checkbox,
                            remember && styles.np_checked_box,
                        ]}
                    >
                        {remember && <View style={styles.np_inner_tick} />}
                    </View>
                    <Text style={styles.np_remember_text}>Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => console.log('Forgot Password')}
                >
                    <Text style={styles.np_forgot_text}>Forgot password?</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default LoginForm;
