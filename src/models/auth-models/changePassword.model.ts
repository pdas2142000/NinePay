import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

export type ChangePasswordFormProps = {
    phoneNumber: string | undefined;
    isFourcedPassword?: boolean;
    session?: string;
    username?: string;
};

export interface ChangePasswordFormValues {
    password: string;
    confirm_password: string;
}

interface BaseField {
    name: string;
    control: Control<ChangePasswordFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type?: string;
    Icon?: any;
    size?: number;
}

interface isPasswordShow extends BaseField {
    isPasswordShow: boolean;
    keyboardType: KeyboardTypeOptions;
}

export type RegisterBuilderItem = BaseField | isPasswordShow;

export interface ChangePasswordScreenProps {
    route: {
        params: {
            phoneNumber?: string;
            isForgetPassword?: boolean;
            isFourcedPassword?: boolean;
            session?: string;
            username?: string;
        };
    };
}

export interface ChangePasswordPayloadProps {
    session: string;
    newPassword: string;
    username: string;
}
