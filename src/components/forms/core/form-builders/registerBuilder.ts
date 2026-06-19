/*Local Import*/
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
import { KeyboardTypeOptions } from 'react-native';
import { ProfileDetailsFormValues } from '../../../../models/auth-models/profileDetails.model';

interface BaseField {
    name: keyof ProfileDetailsFormValues;
    control: Control<ProfileDetailsFormValues>;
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

interface length extends BaseField {
    length?: number;
}

type ProfileDetailsBuilderItem =
    | TextField
    | DropdownField
    | IsDesabled
    | keyboard
    | length;
export const ProfileDetailsBuilder = (
    control: Control<ProfileDetailsFormValues>,
): ProfileDetailsBuilderItem[] => {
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
            name: 'confirm_fullname',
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
            name: 'confirm_email',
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
            keyboardType: 'phone-pad',
            length: 10,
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
            keyboardType: 'number-pad',
            length: 6,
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
            isDisabled: false,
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
            isDisabled: false,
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
        // {
        //     name: 'gstin',
        //     parent: 'Register',
        //     type: 'text',
        //     label: true,
        //     placeholder: true,
        //     control: control,
        //     Icon: GstIcon,
        //     size: 18,
        //     length: 15,
        // },
        {
            name: 'pan_number',
            parent: 'Register',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            isImage: true,
            photo: require('@images/pan.png'),
            length: 10,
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
            length: 12,
            keyboardType: 'number-pad',
        },
    ];
};
