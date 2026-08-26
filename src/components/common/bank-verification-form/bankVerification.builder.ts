/** React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Icons */
import PasswordIcon from '@svgs/password.svg';

/** Styles */
import { colors } from '@theme';

export type BankDetailsFieldName =
    | 'bank_name'
    | 'ifsc_code'
    | 'bank_branch_name'
    | 'bank_branch_city'
    | 'bank_account_name'
    | 'bank_account_number'
    | 'bank_branch_address';

export interface BankDetailsFieldConfig {
    name: BankDetailsFieldName;
    parent: 'Setup_Wallet';
    type: 'text' | 'textarea';
    label: true;
    required: true;
    keyboardType: KeyboardTypeOptions;
    Icon?: React.ComponentType<any>;
    size?: number;
    length: number;
    isDisabled?: boolean;
    disabledBackgroundColor?: string;
    textAreaHeight?: number;
}

export const BankVerificationFieldsBuilder = (): BankDetailsFieldConfig[] => [
    {
        name: 'bank_account_number',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        keyboardType: 'number-pad',
        Icon: PasswordIcon,
        size: 18,
        length: 20,
    },
    {
        name: 'ifsc_code',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 11,
    },
];

export const VerifiedBankDetailsBuilder = (): BankDetailsFieldConfig[] => [
    {
        name: 'bank_account_name',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
        disabledBackgroundColor: colors.np_primary + '08',
    },
    {
        name: 'bank_name',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
        disabledBackgroundColor: colors.np_primary + '08',
    },
    {
        name: 'bank_branch_name',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
        disabledBackgroundColor: colors.np_primary + '08',
    },
    {
        name: 'bank_branch_city',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
        disabledBackgroundColor: colors.np_primary + '08',
    },
    {
        name: 'bank_branch_address',
        parent: 'Setup_Wallet',
        type: 'textarea',
        label: true,
        required: true,
        keyboardType: 'default',
        length: 255,
        isDisabled: true,
        disabledBackgroundColor: colors.np_primary + '08',
        textAreaHeight: 100,
    },
];
