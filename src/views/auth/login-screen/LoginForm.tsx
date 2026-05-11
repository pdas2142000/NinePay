/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useState } from 'react';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import { InputForm } from '../../../components/forms/fields';
import { LoginBuilder, LoginSchema } from '../../../components/forms/core';
import { LoginFormValues } from '../types/AuthFormTypes';
import { colors, IconProps, ms } from '../../../theme';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { yupResolver } from '@hookform/resolvers/yup';

/** Icons */
import CheckIcon from '@svgs/check.svg';

/**Components */
import Button from '../../../components/button/Button';

/*Main export*/
const LoginForm: React.FC = () => {
    const [remember, setRemember] = useState<boolean>(false);
    const Navigation = useNavigation<any>();

    const { control, handleSubmit, reset } = useForm<LoginFormValues>({
        resolver: yupResolver(LoginSchema),
    });
    const OnSubmit = (data: LoginFormValues) => {
        console.log(data);
        reset();
    };

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('ForgotScreen');
    }, [Navigation]);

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
                            {
                                borderColor: remember
                                    ? colors.np_primary
                                    : colors.np_gray,
                            },
                        ]}
                    >
                        {remember && (
                            <CheckIcon
                                {...IconProps(ms(12))}
                                fill={colors.np_primary}
                            />
                        )}
                    </View>
                    <Text style={styles.np_remember_text}>Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onNavigationScreen}>
                    <Text style={styles.np_forgot_text}>Forgot password?</Text>
                </TouchableOpacity>
            </View>
            <Button
                {...{
                    title: 'Login',
                    onPress: handleSubmit(OnSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default LoginForm;
