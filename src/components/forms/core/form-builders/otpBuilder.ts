import { Control } from 'react-hook-form';
/*Icons*/
import OtpIcon from '@svgs/otp.svg';
import { KeyboardTypeOptions } from 'react-native';
import { OtpFormValues } from '../../../../models/auth-models/otp.model';
import { isUat } from '../../../../theme';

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
    isDisabled: boolean;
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
            isDisabled: !isUat ? false : true,
        },
    ];
};
