/**React Imports */
import React from 'react';

/**Local Import */
import ChangePasswordForm from './ChangePasswordForm';

/**Components */
import AuthLayout from '../../../components/layout/auth-layout';

/**Types */
import { ChangePasswordScreenProps } from '../../../models/auth-models/changePassword.model';

const ChangePasswordScreen: React.FC<ChangePasswordScreenProps> = ({
    route,
}) => {
    const { phoneNumber, isForgetPassword, isFourcedPassword } = route.params;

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
                    isFourcedPassword,
                }}
            />
        </AuthLayout>
    );
};

export default ChangePasswordScreen;
