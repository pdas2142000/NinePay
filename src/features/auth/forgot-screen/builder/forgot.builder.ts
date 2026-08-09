/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';

/** Liabary */
import { Control } from 'react-hook-form';

/** Local Import */
import {
    ForgotBuilderItem,
    ForgotFormValues,
} from '@features/auth/forgot-screen/model/forgot.model';

/**Main Export */
export const ForgotBuilder = (
    control: Control<ForgotFormValues>,
): ForgotBuilderItem[] => {
    return [
        {
            name: 'userId',
            parent: 'Forgot',
            type: 'text',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            Icon: UserIdIcon,
            size: 15,
        },
    ];
};
