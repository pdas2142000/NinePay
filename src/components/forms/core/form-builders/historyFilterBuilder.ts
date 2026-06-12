import { PickerType } from '@comp/custom-date-picker/CustomDatePicker';
import { Control } from 'react-hook-form';

interface HistoryFilterBuilderItem {
    name: string;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<any>;
    options: any[];
    dateType?: PickerType;
}

export const HistoryFilterBuilder = (
    control: Control<any>,
): HistoryFilterBuilderItem[] => {
    return [
        {
            name: 'txn_id',
            parent: 'history_filter',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            options: [],
        },
        {
            name: 'select_amount',
            parent: 'history_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: amountRanges,
        },
        {
            name: 'select_date',
            parent: 'history_filter',
            type: 'date',
            label: true,
            placeholder: true,
            control: control,
            dateType: 'range',
            options: [],
        },
        {
            name: 'txn_status',
            parent: 'history_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: transactionStatus,
        },
        {
            name: 'txn_type',
            parent: 'history_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: transactionTypes,
        },
    ];
};

const amountRanges = [
    { id: '10-500', value: '₹10 - ₹500' },
    { id: '1000-2000', value: '₹1,000 - ₹2,000' },
    { id: '2000-5000', value: '₹2,000 - ₹5,000' },
    { id: '5000-10000', value: '₹5,000 - ₹10,000' },
    { id: '10000-20000', value: '₹10,000 - ₹20,000' },
];

const transactionStatus = [
    { id: 'CREATED', value: 'Created' },
    { id: 'PENDING', value: 'Pending' },
    { id: 'SUCCESS', value: 'Success' },
    { id: 'FAILED', value: 'Failed' },
];

const transactionTypes = [
    { id: 'CREDIT', value: 'Credit' },
    { id: 'DEBIT', value: 'Debit' },
];
