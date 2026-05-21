/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Liabary */
import { Control } from 'react-hook-form';

/*Icons*/
import OtpIcon from '@svgs/otp.svg';
import PasswordIcon from '@svgs/password.svg';

/**Local Import */
import {
    ForgetBuilderItem,
    SetNewPassword,
} from '../../../../models/auth-models/setNewPassword.model';

export const SetNewPasswordBuilder = (
    control: Control<SetNewPassword>,
): ForgetBuilderItem[] => {
    return [
        {
            name: 'otp',
            parent: 'Set_New_Password',
            type: 'text',
            label: true,
            placeholder: true,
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
            isPasswordShow: false,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
    ];
};
