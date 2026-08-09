/*Liabary */
import { Control } from 'react-hook-form';

export interface ForgotFormValues {
    userId: string;
}

export interface ForgotPayload {
    usernameOrMobile: string;
}

export interface ForgotBuilderItem {
    name: keyof ForgotFormValues;
    control: Control<ForgotFormValues>;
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
