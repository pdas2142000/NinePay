/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Liabary*/
import { Control } from 'react-hook-form';

/*Local Import*/
import { LoginFormValues } from '../../../../views/auth/types/AuthFormTypes';

/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';
import PasswordIcon from '@svgs/password.svg';

/*Types*/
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

type LoginBuilderItem = TextField | PasswordField;

export const LoginBuilder = (
    control: Control<LoginFormValues>,
): LoginBuilderItem[] => {
    return [
        {
            name: 'userId',
            parent: 'Login',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: UserIdIcon,
            size: 18,
            length: 10,
        },
        {
            name: 'password',
            parent: 'Login',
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
