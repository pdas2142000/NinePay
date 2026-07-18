import React from 'react';
import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

interface RoleType {
    id: string;
    value: string;
}
export const Role: RoleType[] = [
    { id: 'DISTRIBUTOR', value: 'Distributor' },
    { id: 'RETAILER', value: 'Retailer' },
];

export interface RegisterRoleFormValues {
    role: string;
}

export interface RegisterBuilderItem {
    name: keyof RegisterRoleFormValues;
    control: Control<RegisterRoleFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type: string;
    options?: any;
    Icon?: React.ComponentType<any>;
    size?: number;
}

export interface VarificationFormValues {
    email: string;
    phone: string;
    pan_number: string;
    aadhaar_number: string;
}

export interface ProfileDetailsBuilderItem {
    name: keyof VarificationFormValues;
    control: Control<VarificationFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    isImage?: boolean;
    photo?: any;
    length?: number;
    keyboardType?: KeyboardTypeOptions;
    type?: string;
    isVeifyBtnShow?: boolean;
}

export type VerificationModelType =
    | 'phone'
    | 'email'
    | 'aadhaar_number'
    | 'pan_number';

export interface mobileType {
    mobile: string;
}
export interface mobileResponse {
    requestId: string;
    status: string;
}
