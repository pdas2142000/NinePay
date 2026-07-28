/**React Imports */
import React, { useEffect } from 'react';

/*Local Import*/
import LoginForm from './LoginForm';

/**Components */
import AuthLayout from '../../../components/layout/auth-layout';
import { getFCMTokenOnly } from '@services/media/notification.service';

/*Main export*/
const LoginScreen: React.FC = () => {

    useEffect(() => {
        const fetchToken = async () => {
            const token = await getFCMTokenOnly();
            console.log('FCM Token =>', token);
        };
        fetchToken();
    }, []);

    return (
        <AuthLayout
            {...{
                title: 'Welcome Back!',
                subText: 'Log in securely to manage your money, anytime, anywhere.',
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