import UserIdIcon from '@svgs/user-id.svg';
import { Control } from 'react-hook-form';

interface DropdownItem {
    id: string;
    value: string;
}

export interface RechargeWalletformValue {
    amount: string;
    deposit_mode: string;
    transaction_date: string;
    transaction_id: string;
    note?: string | undefined;
}

interface RechargeWalletBuilderItem {
    name: keyof RechargeWalletformValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<RechargeWalletformValue>;
    Icon?: any;
    size?: number;
    options?: DropdownItem[];
}

export const RechargeWalletBuilder = (
    control: Control<RechargeWalletformValue>,
): RechargeWalletBuilderItem[] => {
    return [
        {
            name: 'deposit_mode',
            parent: 'menual_add_money',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            Icon: UserIdIcon,
            size: 18,
            options: mode,
        },
        {
            name: 'transaction_date',
            parent: 'menual_add_money',
            type: 'date',
            label: true,
            control: control,
            placeholder: true,
            Icon: UserIdIcon,
            size: 18,
        },
        {
            name: 'transaction_id',
            parent: 'menual_add_money',
            type: 'text',
            label: true,
            control: control,
            placeholder: true,
            Icon: UserIdIcon,
            size: 18,
        },
        {
            name: 'note',
            parent: 'menual_add_money',
            type: 'text',
            label: true,
            control: control,
            placeholder: true,
            Icon: UserIdIcon,
            size: 18,
        },
    ];
};
export const AmountBuilder = (
    control: Control<RechargeWalletformValue>,
): RechargeWalletBuilderItem[] => {
    return [
        {
            name: 'amount',
            parent: 'menual_add_money',
            type: 'amount',
            label: true,
            control: control,
            placeholder: true,
            Icon: UserIdIcon,
            size: 18,
        },
    ];
};

const mode: DropdownItem[] = [
    { id: 'CASH_DEPOSIT', value: 'Cash Deposit' },
    { id: 'CHEQUE_DEPOSIT', value: 'Cheque Deposit' },
    { id: 'NEFT', value: 'NEFT' },
    { id: 'RTGS', value: 'RTGS' },
    { id: 'UPI', value: 'UPI' },
    { id: 'BANK_TRANSFER', value: 'Bank Transfer' },
];
