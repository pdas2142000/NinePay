import { Control } from 'react-hook-form';
import PasswordIcon from '@svgs/password.svg';
import {
    ProfileChangePasswordBuilderItem,
    ProfileChangePasswordFormValues,
} from '../model/profileChangePassword.model';

export const ProfileChangePasswordBuilder = (
    control: Control<ProfileChangePasswordFormValues>,
): ProfileChangePasswordBuilderItem[] => [
    {
        name: 'currentPassword',
        parent: 'Profile_Change_Password',
        type: 'password',
        label: true,
        placeholder: true,
        required: true,
        isPasswordShow: false,
        control,
        Icon: PasswordIcon,
        size: 18,
    },
    {
        name: 'newPassword',
        parent: 'Profile_Change_Password',
        type: 'password',
        label: true,
        placeholder: true,
        required: true,
        isPasswordShow: false,
        control,
        Icon: PasswordIcon,
        size: 18,
    },
    {
        name: 'confirmPassword',
        parent: 'Profile_Change_Password',
        type: 'password',
        label: true,
        placeholder: true,
        required: true,
        isPasswordShow: false,
        control,
        Icon: PasswordIcon,
        size: 18,
    },
];
