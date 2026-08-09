/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/*Icons*/
import OtpIcon from '@svgs/otp.svg';
import PasswordIcon from '@svgs/password.svg';

/** Liabary */
import { Control } from 'react-hook-form';

/**Local Import */
import {
    SetNewPasswordBuilderItem,
    SetNewPassword,
} from '@features/auth/set-new-password-screen/model/setNewPassword.model';

/** Set New Password Builder */
export const SetNewPasswordBuilder = (
    control: Control<SetNewPassword>,
): SetNewPasswordBuilderItem[] => {
    return [
        {
            name: 'otp',
            parent: 'Set_New_Password',
            type: 'text',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            Icon: OtpIcon,
            size: 20,
            length: 6,
            keyboardType: 'numeric',
        },
        {
            name: 'password',
            parent: 'Set_New_Password',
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
            parent: 'Set_New_Password',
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
