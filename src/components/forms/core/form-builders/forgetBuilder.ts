/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';

/** Liabary */
import { Control } from 'react-hook-form';

/** Local Import */
import {ForgetBuilderItem, ForgetFormValues,} from '../../../../models/auth-models/forgot.model';

/**Main Export */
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
            required: true,
            control: control,
            Icon: UserIdIcon,
            size: 15,
        },
    ];
};