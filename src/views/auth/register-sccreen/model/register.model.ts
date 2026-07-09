import React from 'react';
import { Control } from 'react-hook-form';

interface RoleType {
    id: string;
    value: string;
}
export const Role: RoleType[] = [
    { id: 'DISTRIBUTOR', value: 'Distributor' },
    { id: 'RETAILER', value: 'Retailer' },
];

export interface ProfileDetailsFormValues {
    role: string;
}

export interface RegisterBuilderItem {
    name: keyof ProfileDetailsFormValues;
    control: Control<ProfileDetailsFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type: string;
    options?: any;
    Icon?: React.ComponentType<any>;
    size?: number;
}
