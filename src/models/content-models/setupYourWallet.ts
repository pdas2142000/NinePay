import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

export interface ReviewWalletItem {
    label: string;
    value: string;
}

export interface SetupYourWalletFormValue {
    business_name: string;
    business_address: string;
    business_type: string;
    trade_license_number: string;
    gstin?: string | null;
    district: string;
    state: string;
    city: string;
    bank_account_number: string;
    bank_name: string;
    ifsc_code: string;
    bank_branch_name: string;
    bank_branch_city: string;
    bank_branch_address: string;
    bank_account_name: string;
}

interface BaseField {
    name: string;
    control: Control<SetupYourWalletFormValue>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type?: string;
    Icon?: any;
    size?: number;
    keyboardType?: KeyboardTypeOptions;
    length?: number;
}
export type BusinessDetailsBuilderItem = BaseField;
