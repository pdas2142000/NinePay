/** Liabary*/
import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

/*Icons*/
import UserIdIcon from '@svgs/user-id.svg';
import PasswordIcon from '@svgs/password.svg';

/*Register Icons*/
import UserIcon from '@svgs/register/user.svg';
import EmailIcon from '@svgs/register/email.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';
import RoleIcon from '@svgs/register/role.svg';
import DistrictIcon from '@svgs/register/district.svg';
import StateIcon from '@svgs/register/state.svg';
import PincodeIcon from '@svgs/register/pincode.svg';
import FullAddressIcon from '@svgs/register/location-home.svg';

import {
    ForgetFormValues,
    LoginFormValues,
    RegisterFormValues,
} from '../../../views/auth/types/AuthFormTypes';

export const LoginBuilder = (control: Control<LoginFormValues>) => {
    return [
        {
            name: 'userId',
            parent: 'Login',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: UserIdIcon,
            size: 18,
        },
        {
            name: 'password',
            parent: 'Login',
            type: 'password',
            label: true,
            control: control,
            placeholder: true,
            isPasswordShow: false,
            keyboardType: 'numeric' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
    ];
};

export const ForgetBuilder = (control: Control<ForgetFormValues>) => {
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

export const RegisterBuilder = (control: Control<RegisterFormValues>) => {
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
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            Icon: RoleIcon,
            size: 16,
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
            photo: '@images/aadhaar.png',
        },
    ];
};

export const UploadDocumentBuilder = (control: Control<any>) => {
    return [
        {
            name: 'aadhaar_front',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: true,
            previewImage: require('@images/aadhaar_front.png'),
            imageMode: 'cover',
        },
        {
            name: 'aadhaar_back',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: true,
            previewImage: require('@images/aadhaar_back.png'),
            imageMode: 'cover',
        },
        {
            name: 'pan_card',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            previewImage: require('@images/pancard.png'),
            imageMode: 'cover',
        },
        {
            name: 'signature',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            previewImage: require('@images/signature.png'),
            imageMode: 'contain',
        },
        {
            name: 'profile_picture',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            previewImage: require('@images/user.png'),
            imageMode: 'contain',
        },
    ];
};
