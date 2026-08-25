/**Library */
import { Control } from 'react-hook-form';

/**Local Imports */
import type {
    RaiseComplaintBuilderItem,
    RaiseComplaintFormValues,
} from '../model/raiseComplaint.model';
import {
    ComplaintDispositionOptions,
    ComplaintTypeOptions,
} from '../helper/raiseComplaint.helper';

export const RaiseComplaintBuilder = (
    control: Control<RaiseComplaintFormValues>,
): RaiseComplaintBuilderItem[] => [
    {
        name: 'complaint_type',
        parent: 'Raise_Complaint',
        type: 'dropdown',
        label: true,
        required: true,
        control,
        options: ComplaintTypeOptions,
    },
    {
        name: 'transaction_ref_id',
        parent: 'Raise_Complaint',
        type: 'text',
        label: true,
        required: true,
        control,
        length: 100,
    },
    {
        name: 'complaint_disposition',
        parent: 'Raise_Complaint',
        type: 'dropdown',
        label: true,
        required: true,
        control,
        options: ComplaintDispositionOptions,
    },
    {
        name: 'complaint_description',
        parent: 'Raise_Complaint',
        type: 'textarea',
        label: true,
        required: true,
        control,
        length: 1000,
    },
];
