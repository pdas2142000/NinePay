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
} from '../../../../models/auth-models/login.model';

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
