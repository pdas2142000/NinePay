import { Control } from 'react-hook-form';
/*Icons*/
import OtpIcon from '@svgs/otp.svg';

interface BaseField {
    name: string;
    control: Control<any>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type?: string;
    Icon?: any;
    size?: number;
}

type RegisterBuilderItem = BaseField;

export const OtpBuilder = (control: Control<any>): RegisterBuilderItem[] => {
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
        },
    ];
};
