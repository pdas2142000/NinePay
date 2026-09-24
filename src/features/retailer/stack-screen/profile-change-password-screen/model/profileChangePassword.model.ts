import { Control } from 'react-hook-form';

export interface ProfileChangePasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export interface ProfileChangePasswordRequest
    extends ProfileChangePasswordFormValues {}

export interface ProfileChangePasswordResponse {
    success: boolean;
    message: string;
}

interface ProfilePasswordField {
    name: keyof ProfileChangePasswordFormValues;
    parent: 'Profile_Change_Password';
    type: 'password';
    label: true;
    placeholder: true;
    required: true;
    isPasswordShow: false;
    control: Control<ProfileChangePasswordFormValues>;
    Icon: any;
    size: number;
}

export type ProfileChangePasswordBuilderItem = ProfilePasswordField;
