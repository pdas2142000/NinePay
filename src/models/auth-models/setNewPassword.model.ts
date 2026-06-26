/** React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Liabary */
import { Control } from 'react-hook-form';

export interface SetNewPasswordFormProps {
    phoneNumber: string;
}

export interface SetNewPassword {
    password: string;
    confirm_password: string;
    otp: string;
}

export type SetNewPasswordPayload = {
    usernameOrMobile: string;
    newPassword: string;
    otp: string;
};

export interface ForgetBuilderItem {
    name: keyof SetNewPassword;
    control: Control<SetNewPassword>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    type?: string;
    length?: number;
    keyboardType?: KeyboardTypeOptions;
    isPasswordShow?: boolean;
}

export interface SetNewPasswordScreenProps {
    route: {
        params: {
            phoneNumber: string;
        };
    };
}

export type SetNewPasswordResponse = {
    status: string;
    username: string;
    accessToken: string;
    refreshToken: string;
    idToken: string;
    expiresIn: number;
    session: string;
    message: string;
};

export type FcmResponse = {
    deviceTokenId: string;
    userId: string;
    userType: string;
    platform: 'ANDROID' | 'IOS';
    deviceId: string;
    appVersion: string;
    active: boolean; 
    lastUsedAt: string;
    status: string;
};

export type RegisterDeviceTokenPayload = {
    userId: string;
    userType: string;
    fcmToken: string;
    platform: 'ANDROID' | 'IOS';
    deviceId: string;
    appVersion: string;
};