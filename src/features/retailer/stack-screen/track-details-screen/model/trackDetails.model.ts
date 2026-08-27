/**Library */
import { RouteProp } from '@react-navigation/native';

/**Local Import */
import { RequestTabType } from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import type { SupportTicketDetailsResponse } from '@features/retailer/shared/model/retailerShared.model';
import type { BbpsServiceHistoryItem } from '@features/retailer/tab-screen/history-screen/helper';
import type { BbpsTransactionDetails } from '@features/retailer/stack-screen/history-details-screen/model/historyDetails.model';

export type TrackDetailsRouteProp = RouteProp<
    {
        TrackDetailsScreen: {
            id: string;
            ref?: string;
            type: RequestTabType | 'BBPS_HISTORY' | 'COMPLAINT';
            backToProfile?: boolean;
            headerType?: string;
            billPaymentData?: BbpsServiceHistoryItem | BbpsTransactionDetails;
            complaintData?: ComplaintDetailsData;
        };
    },
    'TrackDetailsScreen'
>;

export interface attachmentDataType {
    attachmentId: string;
    fileType: string;
    label: string;
    Icon?: React.ComponentType<any>;
    size?: number;
    fileName: string;
    fileSize: string;
}

export interface RechargeDetailsProps {
    getStatusColor: (status: string) => string;
    rechargeDetailsData: any;
    headerType?: string;
}

export interface SupportDetailsProps {
    supportDetailsData: SupportTicketDetailsResponse;
    getStatusColor: (status: string) => string;
}

export interface BillPaymentDetailsProps {
    billPaymentData: BbpsServiceHistoryItem | BbpsTransactionDetails;
    getStatusColor: (status: string) => string;
}

export interface ComplaintDetailsData {
    complaintId: string;
    requestId: string;
    transactionReferenceId: string;
    complaintType: string;
    disposition: string;
    description: string;
    assignedTo: string;
    responseCode: string;
    responseReason: string;
    status: string;
    createdAt: string;
}

export interface ComplaintDetailsProps {
    complaintData: ComplaintDetailsData;
    getStatusColor: (status: string) => string;
}

export interface AirpaySingleTransactionProps {
    userId: string | null;
    orderId: string;
    headerType?: string;
}
