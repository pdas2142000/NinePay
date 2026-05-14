/*Local Import*/
import { RegisterFormValues } from '../../../../views/auth/types/AuthFormTypes';
import { Role } from '../../../../views/auth/register-sccreen/helper';

/** Liabary*/
import { Control } from 'react-hook-form';

/*Icons*/
import UserIcon from '@svgs/register/user.svg';
import EmailIcon from '@svgs/register/email.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';
import RoleIcon from '@svgs/register/role.svg';
import DistrictIcon from '@svgs/register/district.svg';
import StateIcon from '@svgs/register/state.svg';
import PincodeIcon from '@svgs/register/pincode.svg';
import FullAddressIcon from '@svgs/register/location-home.svg';
import GstIcon from '@svgs/register/gst.svg';
import { KeyboardTypeOptions } from 'react-native';

interface BaseField {
    name: keyof RegisterFormValues;
    control: Control<RegisterFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    isImage?: boolean;
    photo?: any;
}

interface TextField extends BaseField {
    type: 'text';
}

interface DropdownField extends BaseField {
    type: 'dropdown';
    options: any;
}

interface IsDesabled extends BaseField {
    isDisabled?: boolean;
}
interface keyboard extends BaseField {
    keyboardType?: KeyboardTypeOptions;
}

type RegisterBuilderItem = TextField | DropdownField | IsDesabled | keyboard;
export const RegisterBuilder = (
    control: Control<RegisterFormValues>,
): RegisterBuilderItem[] => {
    return [
        {
            name: 'fullname',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: UserIcon,
            size: 15,
        },
        {
            name: 'email',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: EmailIcon,
            size: 16,
        },
        {
            name: 'phone',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: PhoneCallIcon,
            size: 16,
        },
        {
            name: 'role',
            parent: 'Register',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            Icon: RoleIcon,
            size: 16,
            options: Role,
        },
        {
            name: 'pincode',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: PincodeIcon,
            size: 18,
            keyboardType: 'numeric',
        },
        {
            name: 'district',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: DistrictIcon,
            size: 18,
            isDisabled: true,
        },
        {
            name: 'state',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: StateIcon,
            size: 15,
            isDisabled: true,
        },
        {
            name: 'full_address',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: FullAddressIcon,
            size: 18,
        },
        {
            name: 'gstin',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: GstIcon,
            size: 18,
        },
        {
            name: 'pan_number',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            isImage: true,
            photo: require('@images/pan.png'),
        },
        {
            name: 'aadhaar_number',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            isImage: true,
            photo: require('@images/aadhaar.png'),
        },
    ];
};
