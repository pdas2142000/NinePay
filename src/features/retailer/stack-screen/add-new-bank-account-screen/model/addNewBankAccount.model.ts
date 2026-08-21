/** React Imports */
import { KeyboardTypeOptions } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

export interface AddNewBankAccountFormValue {
    bank_account_number: string;
    ifsc_code: string;
    bank_account_name: string;
    bank_name: string;
    bank_branch_name: string;
    bank_branch_city: string;
    bank_branch_address: string;
}

export interface AddNewBankAccountBuilderItem {
    name: keyof AddNewBankAccountFormValue;
    control: Control<AddNewBankAccountFormValue>;
    parent: 'Setup_Wallet';
    type: 'text';
    label: true;
    required: true;
    keyboardType: KeyboardTypeOptions;
    Icon: React.ComponentType<any>;
    size: number;
    length?: number;
}
