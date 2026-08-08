/**Liabary */
import { Control } from 'react-hook-form';

/**Icon */
// import IDIcon from '@svgs/user-id.svg';
// import RupeeIcon from '@svgs/rupee.svg';
// import DateIcon from '@svgs/date.svg';
// import TransactionIcon from '@svgs/transfer.svg';
import { PickerType } from '@comp/custom-date-picker/CustomDatePicker';

interface TopupFilterBuilderItem {
    name: string;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<any>;
    options: any[];
    dateType?: PickerType;
}

export const TopupFilterBuilder = (
    control: Control<any>,
): TopupFilterBuilderItem[] => {
    return [
        {
            name: 'rqt_id',
            parent: 'topup_filter',
            type: 'text',
            label: true,
            placeholder: true,
            control: control,
            options: [],
        },
        {
            name: 'status',
            parent: 'topup_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: statusData,
        },
        {
            name: 'select_date',
            parent: 'topup_filter',
            type: 'date',
            label: true,
            placeholder: true,
            control: control,
            dateType: 'range',
            options: [],
        },
        {
            name: 'payment_mode',
            parent: 'topup_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: paymentModeData,
        },
    ];
};

const statusData = [
    { id: 'PENDING', value: 'Pending' },
    { id: 'PROCESSING', value: 'Processing' },
    { id: 'APPROVED', value: 'Approved' },
    { id: 'REJECTED', value: 'Rejected' },
    { id: 'FAILED', value: 'Failed' },
];

const paymentModeData = [
    { id: 'UPI', value: 'UPI' },
    { id: 'RTGS', value: 'RTGS' },
    { id: 'NEFT', value: 'NEFT' },
    { id: 'CHEQUE', value: 'Cheque' },
    { id: 'BANK_ACCOUNT', value: 'Bank Account' },
    { id: 'CDM', value: 'CDM' },
];
