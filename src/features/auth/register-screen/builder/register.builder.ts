/** Liabaries */
import { Control } from 'react-hook-form';

/** Local Import */
import {
    ProfileDetailsBuilderItem,
    RegisterBuilderItem,
    Role,
    VarificationFormValues,
} from '@features/auth/register-screen/model/register.model';

/** Icons */
import RoleIcon from '@svgs/register/role.svg';
import EmailIcon from '@svgs/register/email.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';
import PanImage from '@images/pan.svg';

/** Register Role Builder */
export const RegisterRoleBuilder = (
    control: Control<{ role: string }>,
): RegisterBuilderItem[] => {
    return [
        {
            name: 'role',
            parent: 'Register',
            type: 'dropdown',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            Icon: RoleIcon,
            size: 16,
            options: Role,
        },
    ];
};

/** Verification Fields Builder */
export const VerificationFieldsBuilder = (
    control: Control<VarificationFormValues>,
): ProfileDetailsBuilderItem[] => {
    return [
        {
            name: 'phone',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            Icon: PhoneCallIcon,
            size: 16,
            keyboardType: 'phone-pad',
            length: 10,
            isVeifyBtnShow: true,
        },
        {
            name: 'email',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            Icon: EmailIcon,
            size: 16,
            isVeifyBtnShow: true,
        },
        {
            name: 'aadhaar_number',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            isImage: true,
            photo: require('@images/aadhaar.png'),
            length: 12,
            keyboardType: 'number-pad',
            isVeifyBtnShow: true,
        },
        {
            name: 'pan_number',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            required: true,
            control: control,
            isImage: true,
            photo: PanImage,
            length: 10,
            isVeifyBtnShow: true,
        },
    ];
};
