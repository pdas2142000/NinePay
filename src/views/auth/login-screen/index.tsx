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
                subText:
                    'Log in securely to manage your money, anytime, anywhere.',
                footerText: 'Don’t have an account? ',
                footerLink: 'Join & Grow With NinePay!',
                screenName: 'SetRolesScreen',
            }}
        >
            <LoginForm />
        </AuthLayout>
    );
};

export default LoginScreen;
