/** Library */
import { Control } from 'react-hook-form';

/** React Imports */
import { KeyboardTypeOptions } from 'react-native';

export interface LoginFormValues {
    userId: string;
    password: string;
}
export interface LoginRequest {
    username: string;
    password: string;
    deviceInfo?: {
        country: string;
        state: string;
        city: string;
        latitude: number;
        longitude: number;
    };
}
export interface ResendFormValues {
    username: string;
    session: string;
}

interface BaseField {
    name: keyof LoginFormValues;
    control: Control<LoginFormValues>;
    parent?: string;
    label?: boolean;
    required?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    isImage?: boolean;
    photo?: any;
}

interface TextField extends BaseField {
    type: 'text';
}

interface PasswordField extends BaseField {
    type: 'password';
    isPasswordShow: boolean;
    keyboardType: KeyboardTypeOptions;
}

export type LoginBuilderItem = TextField | PasswordField;

export interface LoginResponseType {
    status: string;
    username: string;
    accessToken: string;
    refreshToken: string;
    idToken: string;
    expiresIn: number;
    session: string;
    message: string;
    resendCooldownSeconds: number;
}
