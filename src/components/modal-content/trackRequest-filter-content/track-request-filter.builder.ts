/**Components */
import { PickerType } from '@comp/custom-date-picker/CustomDatePicker';

/**Liabary */
import { Control } from 'react-hook-form';

/**Icon */
import DateIcon from '@svgs/date.svg';
import CategoryIcon from '@svgs/category.svg';
import ProgressIcon from '@svgs/progress.svg';

/*Types */
interface TrackRequestFilterBuilderItem {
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

export const TrackRequestFilterBuilder = (
    control: Control<any>,
): TrackRequestFilterBuilderItem[] => {
    return [
        {
            name: 'status',
            parent: 'track_request_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: Status,
            Icon: ProgressIcon,
            size: 15,
        },
        {
            name: 'category',
            parent: 'track_request_filter',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            options: Category,
            Icon: CategoryIcon,
            size: 15,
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
    ];
};

const Status = [
    { id: 'PENDING', value: 'Pending' },
    { id: 'IN_PROGRESS', value: 'In Progress' },
    { id: 'RESOLVED', value: 'Resolved' },
    { id: 'REJECTED', value: 'Rejected' },
];

const Category = [
    { id: 'WALLET', value: 'Wallet' },
    { id: 'TRANSACTION', value: 'Transaction' },
    { id: 'WITHDRAW', value: 'Withdraw' },
    { id: 'KYC', value: 'KYC' },
    { id: 'TECHNICAL', value: 'Technical' },
    { id: 'OTHER', value: 'Other' },
    { id: 'SERVICES', value: 'Services' },
];
