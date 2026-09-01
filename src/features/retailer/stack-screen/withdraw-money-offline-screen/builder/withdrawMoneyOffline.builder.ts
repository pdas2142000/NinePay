/**Library */
import { Control } from 'react-hook-form';

/**Local Imports */
import { WithdrawMoneyOfflineFormValue } from '../model/withdrawMoneyOffline.model';

interface WithdrawMoneyOfflineBuilderItem {
    name: keyof WithdrawMoneyOfflineFormValue;
    type: 'amount';
    control: Control<WithdrawMoneyOfflineFormValue>;
}

export interface WithdrawDetailsBuilderItem {
    name: keyof WithdrawMoneyOfflineFormValue;
    type: 'dropdown' | 'textarea';
    control: Control<WithdrawMoneyOfflineFormValue>;
    label: boolean;
    options: { id: string; value: string }[];
    fieldLabel?: string;
    placeholderText?: string;
    parent?: string;
    textAreaHeight?: number;
}

export const WithdrawAmountBuilder = (
    control: Control<WithdrawMoneyOfflineFormValue>,
): WithdrawMoneyOfflineBuilderItem[] => [
    {
        name: 'amount',
        type: 'amount',
        control,
    },
];

export const WithdrawDetailsBuilder = (
    control: Control<WithdrawMoneyOfflineFormValue>,
    bankOptions: { id: string; value: string }[],
): WithdrawDetailsBuilderItem[] => [
    {
        name: 'bankDetailsId',
        type: 'dropdown',
        control,
        label: true,
        options: bankOptions,
        fieldLabel: 'Select Your Bank',
        placeholderText: 'Select your bank',
    },
    {
        name: 'note',
        type: 'textarea',
        control,
        label: true,
        options: [],
        parent: 'menual_add_money',
        textAreaHeight: 120,
    },
];
