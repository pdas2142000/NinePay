/**React Imports */
import React from 'react';

/**Local Import */
import ChangePasswordForm from './ChangePasswordForm';
import { ChangePasswordScreenProps } from '../../../models/auth-models/changePassword.model';

/**Components */
import AuthLayout from '../../../components/layout/auth-layout';

/**Main Export */
const ChangePasswordScreen: React.FC<ChangePasswordScreenProps> = ({ route, }) => {

    const {
        phoneNumber,
        isForgetPassword,
        isFourcedPassword,
        session,
        username,
    } = route.params;

    return (
        <AuthLayout
            {...{
                title: 'Change Password',
                subText: 'Choose a strong new password and confirm it to secure your account.',
                isGoback: true,
            }}
        >
            <ChangePasswordForm
                {...{
                    phoneNumber,
                    isForgetPassword,
                    isFourcedPassword,
                    session,
                    username,
                }}
            />
        </AuthLayout>
    );
};

export default ChangePasswordScreen;