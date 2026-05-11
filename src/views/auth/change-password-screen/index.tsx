import React from 'react';
import AuthLayout from '../auth-layout';
import ChangePasswordForm from './ChangePasswordForm';

const ChangePasswordScreen: React.FC = () => {
    return (
        <AuthLayout
            {...{
                title: 'Change Password',
                subText: 'Enter your new password and confirm password',
                isGoback: true,
            }}
        >
            <ChangePasswordForm />
        </AuthLayout>
    );
};

export default ChangePasswordScreen;
