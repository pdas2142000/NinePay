/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Liabary*/
import { Control } from 'react-hook-form';

/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';
import PasswordIcon from '@svgs/password.svg';

/*Types*/
import {
    LoginBuilderItem,
    LoginFormValues,
} from '@features/auth/login-screen/model/login.model';

/** Login form builder */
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
            required: true,
            control: control,
            Icon: UserIdIcon,
            size: 18,
        },
        {
            name: 'password',
            parent: 'Login',
            type: 'password',
            label: true,
            control: control,
            placeholder: true,
            required: true,
            isPasswordShow: false,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
    ];
};
