/** Liabary */
import { Control } from 'react-hook-form';

/** React Imports */
import { KeyboardTypeOptions } from 'react-native';

export interface LoginFormValues {
    userId: string;
    password: string;
}

interface BaseField {
    name: keyof LoginFormValues;
    control: Control<LoginFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    isImage?: boolean;
    photo?: any;
    length?: number;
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
