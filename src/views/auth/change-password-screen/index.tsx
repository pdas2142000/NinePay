import React from 'react';
import AuthLayout from '../auth-layout';
import ChangePasswordForm from './ChangePasswordForm';

interface ChangePasswordFormProps {
    route: {
        params: {
            phoneNumber?: string;
            isForgetPassword?: boolean;
        };
    };
}

const ChangePasswordScreen: React.FC<ChangePasswordFormProps> = ({ route }) => {
    const { phoneNumber,isForgetPassword } = route.params;
    return (
        <AuthLayout
            {...{
                title: 'Change Password',
                subText: 'Enter your new password and confirm password',
                isGoback: true,
            }}
        >
            <ChangePasswordForm
                {...{
                    phoneNumber,
                    isForgetPassword
                }}
            />
        </AuthLayout>
    );
};

export default ChangePasswordScreen;
