/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import {
    AddNewBankAccountBuilderItem,
    AddNewBankAccountFormValue,
} from '../model/addNewBankAccount.model';

/** Icons */
import PasswordIcon from '@svgs/password.svg';

/** Builder */
export const AddNewBankVerificationBuilder = (
    control: Control<AddNewBankAccountFormValue>,
    isVerified: boolean,
): AddNewBankAccountBuilderItem[] => [
    {
        name: 'bank_account_number',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'number-pad',
        Icon: PasswordIcon,
        size: 18,
        length: 20,
        isEditableWhenVerified: true,
    },
    {
        name: 'ifsc_code',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 11,
        isVeifyBtnShow: true,
        isVerified,
        isEditableWhenVerified: true,
    },
];

export const AddNewBankDetailsBuilder = (
    control: Control<AddNewBankAccountFormValue>,
): AddNewBankAccountBuilderItem[] => [
    {
        name: 'bank_account_name',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
    },
    {
        name: 'bank_name',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
    },
    {
        name: 'bank_branch_name',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
    },
    {
        name: 'bank_branch_city',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 100,
        isDisabled: true,
    },
    {
        name: 'bank_branch_address',
        parent: 'Setup_Wallet',
        type: 'text',
        label: true,
        required: true,
        control,
        keyboardType: 'default',
        Icon: PasswordIcon,
        size: 18,
        length: 255,
        isDisabled: true,
    },
];
