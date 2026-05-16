/**React Imports */
import React from 'react';

/*Local Import*/
import LoginForm from './LoginForm';

/**Components */
import AuthLayout from '../../../components/layout/auth-layout';

/*Main export*/
const LoginScreen: React.FC = () => {
    return (
        <AuthLayout
            {...{
                title: 'Welcome Back!',
                subText: 'Please enter your credentials to access your account',
                footerText: 'Don’t have an account? ',
                footerLink: 'Join NinePay!',
                screenName: 'RegisterScreen',
            }}
        >
            <LoginForm />
        </AuthLayout>
    );
};

export default LoginScreen;
