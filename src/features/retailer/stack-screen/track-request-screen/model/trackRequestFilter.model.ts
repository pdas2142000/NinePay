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
    updatedAt: string;
    beneficiaryName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
}

export interface WithdrawRequestSort {
    unsorted: boolean;
    sorted: boolean;
    empty: boolean;
}

export interface WithdrawRequestPageable {
    unpaged: boolean;
    pageNumber: number;
    paged: boolean;
    pageSize: number;
    offset: number;
    sort: WithdrawRequestSort;
}

export interface WithdrawRequestResponse {
    totalPages: number;
    totalElements: number;
    pageable: WithdrawRequestPageable;
    content: WithdrawRequestItem[];
    numberOfElements: number;
    first: boolean;
    last: boolean;
    size: number;
    number: number;
    sort: WithdrawRequestSort;
    empty: boolean;
}
