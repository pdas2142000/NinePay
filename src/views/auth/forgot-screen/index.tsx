/**React Imports */
import React from 'react';

/*Components */
import ForgotForm from './ForgotForm';
import AuthLayout from '../../../components/layout/auth-layout';

/*Main export*/
const ForgotScreen: React.FC = () => {
    
    return (
        <AuthLayout
            {...{
                title: 'Forgot Your Password?',
                subText: 'Enter your registered mobile number or User ID to receive an OTP and reset your password.',
            }}
        >
            <ForgotForm />
        </AuthLayout>
    );
};

export default ForgotScreen;