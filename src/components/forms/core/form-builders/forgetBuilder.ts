/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';
import { Control } from 'react-hook-form';
import { ForgetFormValues } from '../../../../models/auth-models/forgot.model';

interface ForgetBuilderItem {
    name: keyof ForgetFormValues;
    control: Control<ForgetFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    type?: string;
}

export const ForgetBuilder = (
    control: Control<ForgetFormValues>,
): ForgetBuilderItem[] => {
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
