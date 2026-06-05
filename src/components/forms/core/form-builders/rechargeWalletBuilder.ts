import UserIdIcon from '@svgs/user-id.svg';
import { Control } from 'react-hook-form';
import DateIcon from '@svgs/date.svg';
import ModeIcon from '@svgs//wallet/mode.svg';
import { PickerType } from 'src/components/common/custom-date-picker/CustomDatePicker';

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
    options: DropdownItem[];
    dateType?: PickerType;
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
            Icon: ModeIcon,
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
            Icon: DateIcon,
            size: 18,
            options: [],
            dateType: 'single',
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
            options: [],
        },
        {
            name: 'note',
            parent: 'menual_add_money',
            type: 'textarea',
            label: true,
            control: control,
            placeholder: true,
            options: [],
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
            options: [],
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
