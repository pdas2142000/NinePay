import { Control } from 'react-hook-form';
import RupeeIcon from '@svgs/rupee.svg';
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
    payment_mode: string;
}

export const AddMoneyBuilder = (
    control: Control<formValue>,
): AddMoneyBuilderItem[] => {
    return [
        {
            name: 'amount',
            parent: 'transfer',
            type: 'text',
            label: false,
            placeholder: true,
            control: control,
            Icon: RupeeIcon,
            size: 13,
            options: [],
            keyboardType: 'numeric',
        },
        {
            name: 'payment_mode',
            parent: 'transfer',
            type: 'dropdown',
            label: false,
            placeholder: true,
            control: control,
            Icon: CardIcon,
            size: 14,
            options: paymentOption,
        },
    ];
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
