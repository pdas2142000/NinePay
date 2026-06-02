import { Control } from 'react-hook-form';
import RupeeIcon from '@svgs/rupee.svg';
import BankIcon from '@svgs/dmt.svg';
import CardIcon from '@svgs/wallet/card.svg';
import { KeyboardTypeOptions } from 'react-native';

interface AddMoneyBuilderItem {
    name: keyof formValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<formValue>;
    Icon?: any;
    size?: number;
    options: any;
    keyboardType?: KeyboardTypeOptions;
}

export interface formValue {
    amount: string;
    payment_mode?: string;
    choose_bank?: string;
}

export type TransactionType = 'ADD_MONEY' | 'WITHDRAW';

export const AddMoneyBuilder = (
    control: Control<formValue>,
    type: TransactionType,
): AddMoneyBuilderItem[] => {
    const fields: AddMoneyBuilderItem[] = [
        {
            name: 'amount',
            parent: 'transfer',
            type: 'text',
            label: false,
            placeholder: true,
            control,
            Icon: RupeeIcon,
            size: 13,
            options: [],
            keyboardType: 'numeric',
        },
    ];

    if (type === 'ADD_MONEY') {
        fields.push({
            name: 'payment_mode',
            parent: 'transfer',
            type: 'dropdown',
            label: false,
            placeholder: true,
            control,
            Icon: CardIcon,
            size: 14,
            options: paymentOption,
        });
    }

    if (type === 'WITHDRAW') {
        fields.push({
            name: 'choose_bank',
            parent: 'transfer',
            type: 'dropdown',
            label: false,
            placeholder: true,
            control,
            Icon: BankIcon,
            size: 14,
            options: BankOption,
        });
    }

    return fields;
};

const paymentOption = [
    {
        value: 'UPI',
        id: 'UPI',
    },
    {
        value: 'NEFT',
        id: 'NEFT',
    },
];
const BankOption = [
    {
        value: 'HDFC Bank - XXXX1234',
        id: 'HDFC',
    },
    {
        value: 'ICICI Bank - XXXX5678',
        id: 'ICICI',
    },
];
