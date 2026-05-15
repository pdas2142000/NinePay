import React from 'react';
import AuthLayout from '../auth-layout';
import SetNewPasswordForm from './SetNewPasswordForm';

interface SetNewPasswordScreenProps {
    route: {
        params: {
            phoneNumber: string;
        };
    };
}

const SetNewPasswordScreen: React.FC<SetNewPasswordScreenProps> = ({
    route,
}) => {
    const { phoneNumber } = route.params || {};
    const maskedNumber = phoneNumber
        ? `${phoneNumber.slice(0, 2)}******${phoneNumber.slice(-2)}`
        : '';
    return (
        <AuthLayout
            {...{
                title: 'Set New Password?',
                subText: `We’ve sent a verification code to your registered mobile number ending in ${maskedNumber}. Please enter the OTP below to continue.`,
                isGoback: true,
            }}
        >
            <SetNewPasswordForm
                {...{
                    phoneNumber
                }}
            />
        </AuthLayout>
    );
};

export default SetNewPasswordScreen;
