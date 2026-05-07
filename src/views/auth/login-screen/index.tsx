/**React Imports */
import React from 'react';

/*Local Import*/
import LoginForm from './LoginForm';
import { LoginFormValues } from '../types/AuthFormTypes';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Components */
import Button from '../../../components/button/Button';
import { LoginSchema } from '../../../components/forms/core';
import AuthLayout from '../auth-layout';

/*Main export*/
const LoginScreen: React.FC = () => {
    const { control, handleSubmit, reset } = useForm<LoginFormValues>({
        resolver: yupResolver(LoginSchema),
    });
    const OnSubmit = (data: LoginFormValues) => {
        console.log(data);
        reset();
    };

    return (
        <AuthLayout
            {...{
                title: 'Welcome Back!',
                subText: 'Please login to your account',
                footerText: 'Don’t have an account? ',
                footerLink: 'Join NinePay!',
                screenName: 'RegisterScreen',
            }}
        >
            <LoginForm
                {...{
                    control,
                }}
            />
            <Button
                {...{
                    title: 'Login',
                    onPress: handleSubmit(OnSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
        </AuthLayout>
    );
};

export default LoginScreen;
