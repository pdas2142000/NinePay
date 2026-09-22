/**Library */
import { RouteProp } from '@react-navigation/native';

/**Local Import */
import { RequestTabType } from '@features/retailer/stack-screen/track-request-single-screen/model/trackRequestSingle.model';
import type { SupportTicketDetailsResponse } from '@features/retailer/shared/model/retailerShared.model';
import type { BbpsTransactionDetails } from '@features/retailer/stack-screen/history-details-screen/model/historyDetails.model';

export type TrackDetailsRouteProp = RouteProp<
    {
        TrackDetailsScreen: {
            id: string;
            ref?: string;
            type:
                | RequestTabType
                | 'BBPS_HISTORY'
                | 'RECHARGE_HISTORY'
                | 'COMPLAINT';
            backToProfile?: boolean;
            headerType?: string;
            billPaymentData?: BbpsTransactionDetails;
            complaintData?: ComplaintDetailsData;
        };
    },
    'TrackDetailsScreen'
>;

export interface attachmentDataType {
    attachmentId: string;
    fileType: string;
    label: string;
    directUrl?: string;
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
    billPaymentData: BbpsTransactionDetails;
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

export interface CommercialCalculationResponse {
    transactionCustomId: string;
    transactionAmount: number;
    totalGrossCommission: number;
    totalGstAmount: number;
    totalTdsAmount: number;
    totalTaxAmount: number;
    totalNetCommission: number;
}

export interface WithdrawalDocument {
    documentId: string;
    userId: string;
    rechargeRequestId: string;
    withdrawRequestId: string;
    customeRequestId: string;
    transactionType: string;
    bannerType: string;
    documentType: string;
    s3Bucket: string;
    s3Key: string;
    fileName: string;
    mimeType: string;
    fileSize: number;
    amount: number;
    createdAt: string;
    receipt: boolean;
}

export interface WithdrawalDetailsResponse {
    amount: number;
    withdrawRequestId: string;
    status: string;
    beneficiaryName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    adminId: string;
    action: string | null;
    walletId: string;
    isReceiptUploaded: boolean;
    role: string;
    phone: string;
    email: string;
    customeWithdrawRequestId: string;
    createdAt: string;
    updatedAt: string;
    remarks?: string | null;
    documents: WithdrawalDocument[];
}

export interface WithdrawalDetailsProps {
    withdrawalDetailsData: WithdrawalDetailsResponse;
    getStatusColor: (status: string) => string;
}

export interface PaymentRequestDetailsResponse {
    amount: number;
    calculationDetails: PaymentRequestCalculationDetails | null;
    paymentProofUrl?: string | null;
    clientCode: string;
    clientEmpId: string;
    clientMobileNumber: string;
    collectionNumber: string;
    denominationJson: Record<string, number> | null;
    district: string;
    fullAddress: string;
    location: string | null;
    misDate: string;
    pincode: string;
    state: string;
    status: string;
    submittedAt: string;
    updatedAt: string;
    utrNumber: string | null;
}

export interface PaymentRequestCalculationDetails {
    calculationType: string;
    grossAmount: number;
    surchargeType: string;
    surchargeRate: number;
    surchargeAmount: number;
    gstRate: number;
    gstAmount: number;
    tdsRate: number;
    tdsAmount: number;
    commissionType: string;
    commissionRate: number;
    commissionAmount: number;
    clientPayableAmount: number;
    calculatedAt: string;
}

export interface PaymentRequestDetailsProps {
    paymentRequestDetailsData: PaymentRequestDetailsResponse;
    getStatusColor: (status: string) => string;
}
