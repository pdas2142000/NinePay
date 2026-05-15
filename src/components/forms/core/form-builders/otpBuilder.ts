import { Control } from 'react-hook-form';
/*Icons*/
import OtpIcon from '@svgs/otp.svg';
import { OtpFormValues } from '../../../../views/auth/types/AuthFormTypes';
import { KeyboardTypeOptions } from 'react-native';

interface BaseField {
    name: string;
    control: Control<OtpFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type?: string;
    Icon?: any;
    size?: number;
    length?: number;
    keyboardType?: KeyboardTypeOptions;
}

type RegisterBuilderItem = BaseField;

export const OtpBuilder = (
    control: Control<OtpFormValues>,
): RegisterBuilderItem[] => {
    return [
        {
            name: 'otp',
            parent: 'OTP',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: OtpIcon,
            size: 20,
            length: 6,
            keyboardType: 'numeric',
        },
    ];
};
