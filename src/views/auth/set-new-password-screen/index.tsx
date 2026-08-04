/**React Imports */
import React, { useMemo } from 'react';

/**Local Import */
import SetNewPasswordForm from './SetNewPasswordForm';
import { maskPhoneNumber } from '../../../utils/maskPhone';
import { SetNewPasswordScreenProps } from '../../../models/auth-models/setNewPassword.model';

/**Components */
import AuthLayout from '../../../components/layout/auth-layout';

/**Main Export */
const SetNewPasswordScreen: React.FC<SetNewPasswordScreenProps> = ({ route, }) => {

    const { phoneNumber } = route.params || {};
    const maskedNumber = useMemo(() => {
        return maskPhoneNumber(phoneNumber);
    }, [phoneNumber]);

    return (
        <AuthLayout
            {...{
                title: 'Set New Password?',
                subText: `We've sent a 6-digit verification code to your registered mobile number ending in ${maskedNumber}. Enter it below to continue and reset your password.`,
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