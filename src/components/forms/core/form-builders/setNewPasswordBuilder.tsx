import { Control } from 'react-hook-form';
import { SetNewPassword } from '../../../../views/auth/types/AuthFormTypes';

/*Icons*/
import OtpIcon from '@svgs/otp.svg';
import PasswordIcon from '@svgs/password.svg';
import { KeyboardTypeOptions } from 'react-native';

interface ForgetBuilderItem {
    name: keyof SetNewPassword;
    control: Control<SetNewPassword>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    type?: string;
    length?: number;
    keyboardType?: KeyboardTypeOptions;
    isPasswordShow?: boolean;
}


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
