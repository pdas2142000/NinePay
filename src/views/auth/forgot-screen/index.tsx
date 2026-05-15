/**React Imports */
import React from 'react';

/*Local Import*/
import AuthLayout from '../auth-layout';
import ForgotForm from './ForgotForm';

/*Main export*/
const ForgotScreen: React.FC = () => {
    return (
        <AuthLayout
            {...{
                title: 'Forgot Your Password?',
                subText:
                    'Enter your registered mobile number or email to receive an OTP and reset your password.',
                isGoback: true,
            }}
        >
            <ForgotForm />
        </AuthLayout>
    );
};

export default ForgotScreen;
