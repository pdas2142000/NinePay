/**Library */
import { RouteProp } from '@react-navigation/native';

type TrackRequestRouteParams = {
    header: string;
    type: string;
};

export type RequestTabType =
    | 'SUPPORT'
    | 'RECHARGE'
    | 'WITHDRAWAL'
    | 'BANK_REQUEST'
    | 'PAYMENT_REQUEST';

export interface RequestListDataProps {
    ListData?: any[];
    getStatusColor: (status: string) => string;
    getStatusText: (status: string) => string;
    type: RequestTabType;
    headerType?: string;
}

export type TrackRequestRouteProp = RouteProp<
    { TrackRequest: TrackRequestRouteParams },
    'TrackRequest'
>;

export interface TrackRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface SupportRequestFilterProps {
    filterData: TrackRequestFilterData;
    setFilterData: React.Dispatch<React.SetStateAction<TrackRequestFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface WithdrawalRequestFilterData {
    startDate: string | null;
    endDate: string | null;
}

export interface WithdrawalRequestFilterProps {
    filterData: WithdrawalRequestFilterData;
    setFilterData: React.Dispatch<
        React.SetStateAction<WithdrawalRequestFilterData>
    >;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface Sort {
    unsorted: boolean;
    sorted: boolean;
    empty: boolean;
}

export interface Pageable {
    unpaged: boolean;
    paged: boolean;
    pageSize: number;
    pageNumber: number;
    offset: number;
    sort: Sort;
}
