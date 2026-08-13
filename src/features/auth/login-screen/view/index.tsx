import React from 'react';

import { AuthLayout } from '@layout';

import LoginForm from './LoginForm';

const LoginScreen: React.FC = () => (
    <AuthLayout
        title="Welcome Back!"
        subText="Log in securely to manage your money, anytime, anywhere."
        footerText="Don't have an account? "
        footerLink="Join & Grow With NinePay!"
        screenName="SetRolesScreen"
    >
        <LoginForm />
    </AuthLayout>
);

export default LoginScreen;
