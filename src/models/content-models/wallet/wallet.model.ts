import { PickerType } from '@comp/custom-date-picker/CustomDatePicker';
import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

export type PaymentMode =
    | 'CASH_DEPOSIT'
    | 'CHEQUE_DEPOSIT'
    | 'NEFT'
    | 'RTGS'
    | 'UPI'
    | 'BANK_TRANSFER';

export type DepositMoneyPayload = {
    amount: number;
    paymentMode: PaymentMode;
    transactionId: string;
    remarks: string;
    paymentDate: string; // ISO date string
};

export type DepositMoneyMutationPayload = {
    data: DepositMoneyPayload;
    userId: string;
};

export interface DepositMoneyResponse {
    walletRechargeId: string;
    customeRequestId: string;
    rechargeRequestId: string;
    userId: string;
    walletId: string;
    amount: number;
    paymentMode: string;
    transactionId: string;
    status: string;
}

export type DocumentResponse = {
    receipt: boolean;
    fileName: string;
    rechargeRequestId: string;
    customeRequestId: string;
};

export interface WalletBannerProps {
    imageUri?: string;
    title?: string;
}

interface DropdownItem {
    id: string;
    value: string;
}

type DepositMode = 'UPI' | 'RTGS' | 'NEFT' | 'CHEQUE' | 'BANK_ACCOUNT' | 'CDM';

export interface RechargeWalletformValue {
    amount: string;
    deposit_mode: DepositMode;
    transaction_date: {
        date: string;
    };
    transaction_id: string;
    note: string;
}
export interface DepositSlipformValue {
    file: string;
}

export interface RechargeWalletBuilderItem {
    name: keyof RechargeWalletformValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<RechargeWalletformValue>;
    Icon?: any;
    size?: number;
    options: DropdownItem[];
    dateType?: PickerType;
    keyboardType?: KeyboardTypeOptions;
    length?: number;
}
export interface DepositSlipBuilderItem {
    name: keyof DepositSlipformValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<DepositSlipformValue>;
    Icon?: any;
    size?: number;
}
