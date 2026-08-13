/**React Imports */
import React, { useMemo } from 'react';

/**Local Import */
import SetNewPasswordForm from './SetNewPasswordForm';
import { maskPhoneNumber } from '@utils';
import { SetNewPasswordScreenProps } from '../model/setNewPassword.model';

/**Components */
import { AuthLayout } from '@layout';

/**Main Export */
const SetNewPasswordScreen: React.FC<SetNewPasswordScreenProps> = ({
    route,
}) => {
    const { phoneNumber } = route.params || {};
    const maskedNumber = useMemo(() => {
        return maskPhoneNumber(phoneNumber);
    }, [phoneNumber]);

    return (
        <AuthLayout
            {...{
                title: 'Set New Password?',
                subText: `Enter the 6-digit code sent to ${maskedNumber} to reset your password.`,
            }}
        >
            <SetNewPasswordForm
                {...{
                    phoneNumber,
                }}
            />
        </AuthLayout>
    );
};

export default SetNewPasswordScreen;
