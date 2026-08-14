import { RouteProp } from '@react-navigation/native';
export type {
    OnlineTopupHistoryResponse,
    OnlineTopupRequestHistoryItem,
} from '../../transaction-history-screen/model/transactionHistory.model';

type TopupListRouteParams = {
    TopupList: {
        type: string;
    };
};

export type TopupListRouteProp = RouteProp<TopupListRouteParams, 'TopupList'>;

export interface RechargeRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface ManualRequestItem {
    amount: number;
    paymentMode: string;
    transactionId: string;
    rechargeRequestId: string;
    isReceiptUploaded: boolean;
    status: string;
    walletId: string;
    customeRechargeRequestId: string;
    email: string;
    phone: string;
    role: string;
    createdAt: string;
    companyBankName: string;
    companyBankLogoUrl: string;
}

export interface ManualRequestResponse {
    content: ManualRequestItem[];
    totalPages: number;
    pageSize: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
}
export interface TopupFilterData {
    startDate: string | null;
    endDate: string | null;
    status: string | null;
    rqtId: string | null;
    mode: string | null;
}

export interface TopupFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<TopupFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
    filterData: TopupFilterData;
}
