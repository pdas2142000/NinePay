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
                title: 'Welcome Back!',
                subText: 'Please login to your account',
                isGoback: true,
            }}
        >
            <ForgotForm />
        </AuthLayout>
    );
};

export default ForgotScreen;
