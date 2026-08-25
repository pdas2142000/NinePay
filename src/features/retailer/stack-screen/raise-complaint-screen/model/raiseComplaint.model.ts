/**Library */
import { Control } from 'react-hook-form';

export interface RaiseComplaintFormValues {
    complaint_type: string;
    transaction_ref_id: string;
    complaint_disposition: string;
    complaint_description: string;
}

export interface RaiseComplaintOption {
    id: string;
    value: string;
}

export interface RegisterComplaintPayload {
    complaintType: string;
    txnRefId: string;
    complaintDesc: string;
    complaintDisposition: string;
}

export interface RegisterComplaintResponse {
    requestId: string;
    complaintAssigned: string;
    complaintId: string;
    responseCode: string;
    responseReason: string;
}

export interface RegisterComplaintMutationParams {
    userId: string;
    payload: RegisterComplaintPayload;
}

export interface RaiseComplaintBuilderItem {
    name: keyof RaiseComplaintFormValues;
    parent: 'Raise_Complaint';
    type: 'dropdown' | 'text' | 'textarea';
    label: boolean;
    required: boolean;
    control: Control<RaiseComplaintFormValues>;
    options?: RaiseComplaintOption[];
    length?: number;
}
