/**Library */
import type { Control } from 'react-hook-form';

/**Components */
import type { PickerType } from '@comp/custom-date-picker';

interface BbpsHistoryFilterBuilderItem {
    name: string;
    parent: string;
    type: 'date' | 'dropdown';
    label: boolean;
    placeholder: boolean;
    control: Control<any>;
    options: Array<{ id: string; value: string }>;
    dateType?: PickerType;
}

export const BbpsHistoryFilterBuilder = (
    control: Control<any>,
    isRecharge = false,
): BbpsHistoryFilterBuilderItem[] => [
    {
        name: 'select_date',
        parent: 'bbps_history_filter',
        type: 'date',
        label: true,
        placeholder: true,
        control,
        options: [],
        dateType: 'range',
    },
    {
        name: 'transaction_status',
        parent: 'bbps_history_filter',
        type: 'dropdown',
        label: true,
        placeholder: true,
        control,
        options: isRecharge
            ? transactionStatusOptions.map((option) =>
                  option.id === 'PENDING'
                      ? { id: 'INITIATED', value: 'Initiated' }
                      : option,
              )
            : transactionStatusOptions,
    },
    {
        name: 'biller_category',
        parent: 'bbps_history_filter',
        type: 'dropdown',
        label: true,
        placeholder: true,
        control,
        options: billerCategoryOptions,
    },
    {
        name: 'payment_mode',
        parent: 'bbps_history_filter',
        type: 'dropdown',
        label: true,
        placeholder: true,
        control,
        options: paymentModeOptions,
    },
];

// TODO: Replace these dummy options with BBPS master-data API values.
const transactionStatusOptions = [
    { id: 'SUCCESS', value: 'Success' },
    { id: 'PENDING', value: 'Pending' },
    { id: 'PROCESSING', value: 'Processing' },
    { id: 'FAILED', value: 'Failed' },
];

const billerCategoryOptions = [
    { id: 'FASTAG', value: 'FASTag' },
    { id: 'ELECTRICITY', value: 'Electricity' },
    { id: 'MOBILE_POSTPAID', value: 'Mobile Postpaid' },
    { id: 'DTH', value: 'DTH' },
    { id: 'WATER', value: 'Water' },
];

const paymentModeOptions = [
    { id: 'CASH', value: 'Cash' },
    { id: 'UPI', value: 'UPI' },
    { id: 'WALLET', value: 'Wallet' },
    { id: 'NET_BANKING', value: 'Net Banking' },
];
