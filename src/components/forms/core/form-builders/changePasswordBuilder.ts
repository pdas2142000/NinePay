import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

/*Icons*/
import PasswordIcon from '@svgs/password.svg';
import { ChangePasswordFormValues } from '../../../../views/auth/types/AuthFormTypes';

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

type RegisterBuilderItem = BaseField | isPasswordShow;

export const ChangePasswordBuilder = (
    control: Control<ChangePasswordFormValues>,
): RegisterBuilderItem[] => {
    return [
        {
            name: 'password',
            parent: 'Change_Passwprd',
            type: 'password',
            label: true,
            control: control,
            placeholder: true,
            isPasswordShow: false,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
        {
            name: 'confirm_password',
            parent: 'Change_Passwprd',
            type: 'password',
            label: true,
            control: control,
            placeholder: true,
            isPasswordShow: false,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
    ];
};
