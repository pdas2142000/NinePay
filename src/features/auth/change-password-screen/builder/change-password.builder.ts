/** Library */
import { Control } from 'react-hook-form';

/** React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Local Import */
import {
    ChangePasswordFormValues,
    ChangePasswordBuilderItem,
} from '@features/auth/change-password-screen/model/changePassword.model';

/*Icons*/
import PasswordIcon from '@svgs/password.svg';

/**Main Export */
export const ChangePasswordBuilder = (
    control: Control<ChangePasswordFormValues>,
): ChangePasswordBuilderItem[] => {
    return [
        {
            name: 'password',
            parent: 'Change_Passwprd',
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
        {
            name: 'confirm_password',
            parent: 'Change_Passwprd',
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
