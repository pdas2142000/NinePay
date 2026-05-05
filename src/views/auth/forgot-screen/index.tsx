/**React Imports */
import React from 'react';

/*Local Import*/
import AuthLayout from '../auth-layout';
import { ForgetFormValues } from '../types/AuthFormTypes';
import ForgotForm from './ForgotForm';
import { ForgotSchema } from '../../../components/forms/core';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Components */
import Button from '../../../components/button/Button';

/*Main export*/
const ForgotScreen: React.FC = () => {
    const { control, handleSubmit } = useForm<ForgetFormValues>({
        resolver: yupResolver(ForgotSchema),
    });
    const OnSubmit = (data: ForgetFormValues) => {
        console.log(data);
    };
    return (
        <AuthLayout
            {...{
                title: 'Welcome Back!',
                subText: 'Please login to your account',
                isGoback: true,
            }}
        >
            <ForgotForm
                {...{
                    control,
                }}
            />
            <Button
                {...{
                    title: 'Submit',
                    onPress: handleSubmit(OnSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
        </AuthLayout>
    );
};

export default ForgotScreen;
