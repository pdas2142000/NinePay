import React from 'react';
import AuthLayout from '../auth-layout';
import ChangePasswordForm from './ChangePasswordForm';

interface ChangePasswordFormProps {
    route: {
        params: {
            phoneNumber?: string;
            isForgetPassword?: boolean;
            isFourcedPassword?: boolean;
        };
    };
}

const ChangePasswordScreen: React.FC<ChangePasswordFormProps> = ({ route }) => {
    const { phoneNumber, isForgetPassword, isFourcedPassword } = route.params;
    console.log('isFourcedPassword', isFourcedPassword);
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
                    isForgetPassword,
                    isFourcedPassword
                }}
            />
        </AuthLayout>
    );
};

export default ChangePasswordScreen;
