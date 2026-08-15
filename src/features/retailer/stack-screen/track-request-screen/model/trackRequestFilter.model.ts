/**Local Import */
import type { SupportTicketItem } from '@features/retailer/shared/model/retailerShared.model';

export interface TrackRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface TrackRequestFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<TrackRequestFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ToggleOption<T extends string> {
    label: string;
    value: T;
}

export type RequestType = 'SUPPORT' | 'WALLET';

export type RequestTabType = 'SUPPORT' | 'RECHARGE' | 'WITHDRAW';

export interface ToggleType<T extends string> {
    label: string;
    value: T;
}

export interface SupportRequestDataProps {
    AllTicketsData: SupportTicketItem[];
    getStatusColor: (status: string) => string;
}

export interface WithdrawRequestItem {
    userId: string;
    customeWithdrawRequestId: string;
    amount: number;
    status: string;
    withdrawRequestId: string;
    isReceiptUploaded: boolean;
    createdAt: string;
    beneficiaryName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
}

export interface WithdrawRequestResponse {
    content: WithdrawRequestItem[];
    numberOfElements: number;
    paged: boolean;
    pageNumber: number;
    pageSize: number;
}
