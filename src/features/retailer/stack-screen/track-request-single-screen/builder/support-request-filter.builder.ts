import type { Control } from 'react-hook-form';

import type { PickerType } from '@comp/custom-date-picker';

interface SupportRequestFilterBuilderItem {
    name: string;
    parent: string;
    type: 'date' | 'dropdown';
    label: boolean;
    placeholder: boolean;
    control: Control<any>;
    options: Array<{ id: string; value: string }>;
    dateType?: PickerType;
}

export const SupportRequestFilterBuilder = (
    control: Control<any>,
): SupportRequestFilterBuilderItem[] => [
    {
        name: 'select_date',
        parent: 'support_request_filter',
        type: 'date',
        label: true,
        placeholder: true,
        control,
        options: [],
        dateType: 'range',
    },
    {
        name: 'status',
        parent: 'support_request_filter',
        type: 'dropdown',
        label: true,
        placeholder: true,
        control,
        options: ticketStatusOptions,
    },
    {
        name: 'category',
        parent: 'support_request_filter',
        type: 'dropdown',
        label: true,
        placeholder: true,
        control,
        options: ticketCategoryOptions,
    },
];

const ticketStatusOptions = [
    { id: 'DRAFT', value: 'Draft' },
    { id: 'PENDING', value: 'Pending' },
    { id: 'IN_PROGRESS', value: 'In Progress' },
    { id: 'RESOLVED', value: 'Resolved' },
    { id: 'REJECTED', value: 'Rejected' },
];

const ticketCategoryOptions = [
    { id: 'WALLET', value: 'Wallet' },
    { id: 'TRANSACTION', value: 'Transaction' },
    { id: 'WITHDRAW', value: 'Withdraw' },
    { id: 'KYC', value: 'KYC' },
    { id: 'TECHNICAL', value: 'Technical' },
    { id: 'OTHER', value: 'Other' },
    { id: 'SERVICES', value: 'Services' },
];
