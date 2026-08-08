/*Liabary */
import { Control } from 'react-hook-form';

export interface ForgetFormValues {
    userId: string;
}

export interface ForgotPayload {
    usernameOrMobile: string;
}

export interface ForgetBuilderItem {
    name: keyof ForgetFormValues;
    control: Control<ForgetFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    type?: string;
    required?: boolean;
}

export type ForgotResponse = {
    status: string;
    message: string;
};
