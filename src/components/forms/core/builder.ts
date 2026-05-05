/** Liabary*/
import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';
import PasswordIcon from '@svgs/password.svg';
import {
    ForgetFormValues,
    LoginFormValues,
} from '../../../views/auth/types/AuthFormTypes';

export const LoginBuilder = (control: Control<LoginFormValues>) => {
    return [
        {
            name: 'userId',
            parent: 'Login',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: UserIdIcon,
            size: 15,
        },
        {
            name: 'password',
            parent: 'Login',
            type: 'password',
            label: true,
            control: control,
            placeholder: true,
            isPasswordShow: false,
            keyboardType: 'numeric' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 17,
        },
    ];
};

export const ForgetBuilder = (control: Control<ForgetFormValues>) => {
    return [
        {
            name: 'userId',
            parent: 'Forgot',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: UserIdIcon,
            size: 15,
        },
    ];
};
