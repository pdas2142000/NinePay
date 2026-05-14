import React from 'react';
import AuthLayout from '../auth-layout';
import ChangePasswordForm from './ChangePasswordForm';

interface ChangePasswordFormProps {
    route: any;
}

const ChangePasswordScreen: React.FC<ChangePasswordFormProps> = ({ route }) => {
    console.log('object', route);
    const { phoneNumber } = route.params;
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
                    phoneNumber
                }}
            />
        </AuthLayout>
    );
};

export default ChangePasswordScreen;
