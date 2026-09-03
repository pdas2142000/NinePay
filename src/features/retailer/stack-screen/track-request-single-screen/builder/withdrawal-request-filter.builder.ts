import type { Control } from 'react-hook-form';

import type { PickerType } from '@comp/custom-date-picker';

interface WithdrawalRequestFilterBuilderItem {
    name: string;
    parent: string;
    type: 'date';
    label: boolean;
    placeholder: boolean;
    control: Control<any>;
    options: [];
    dateType: PickerType;
}

export const WithdrawalRequestFilterBuilder = (
    control: Control<any>,
): WithdrawalRequestFilterBuilderItem[] => [
    {
        name: 'select_date',
        parent: 'withdrawal_request_filter',
        type: 'date',
        label: true,
        placeholder: true,
        control,
        options: [],
        dateType: 'range',
    },
];
