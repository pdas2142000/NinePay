/**Components */
import { PickerType } from '@comp/custom-date-picker/CustomDatePicker';

/**Liabary */
import { Control } from 'react-hook-form';

/**Icon */
import IDIcon from '@svgs/user-id.svg';
import RupeeIcon from '@svgs/rupee.svg';
import DateIcon from '@svgs/date.svg';
import TransactionIcon from '@svgs/transfer.svg';

/*Types */
interface HistoryFilterBuilderItem {
    name: string;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<any>;
    options: any[];
    dateType?: PickerType;
    Icon?: any;
    size?: number;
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
            Icon: IDIcon,
            size: 16,
        },
        {
            name: 'select_amount',
            parent: 'history_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: amountRanges,
            Icon: RupeeIcon,
            size: 10,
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
            Icon: DateIcon,
            size: 18,
        },
        {
            name: 'txn_status',
            parent: 'history_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: transactionStatus,
            Icon: TransactionIcon,
            size: 15,
        },
        {
            name: 'txn_type',
            parent: 'history_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: transactionTypes,
            Icon: TransactionIcon,
            size: 15,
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
