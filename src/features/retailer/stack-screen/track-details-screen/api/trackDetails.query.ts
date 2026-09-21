/**Local Import */
import {
    usePgTransactionStatusQuery,
    useRechargeDetailsQuery,
    useRequestAttachmentQuery,
    useSupportTicketQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { trackDetailsKeys } from '@features/retailer/shared/api/retailerShared.key';
import { AirpaySingleTransactionProps } from '../model/trackDetails.model';
import { useQuery } from '@tanstack/react-query';
import {
    fetchCommercialCalculation,
    fetchPaymentRequestDetails,
    fetchServiceRechargeDetails,
    fetchWithdrawalDetails,
} from './trackDetails.api';

export const useServiceRechargeDetails = (
    userId: string,
    requestId: string,
    type: string,
) =>
    useQuery({
        queryKey: ['service_recharge_details', userId, requestId],
        queryFn: () => fetchServiceRechargeDetails(userId, requestId),
        enabled: !!userId && !!requestId && type === 'RECHARGE_HISTORY',
    });

export const useSupportTicketDetails = (ticketId: string, type?: string) => {
    return useSupportTicketQuery(
        ticketId,
        trackDetailsKeys.support(ticketId),
        !!ticketId && type === 'SUPPORT',
    );
};

/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useRechargeDetails = (
    rechargeId: string,
    type: string,
    headerType?: string,
) => {
    return useRechargeDetailsQuery(
        rechargeId,
        trackDetailsKeys.recharge(rechargeId),
        !!rechargeId && type === 'RECHARGE' && headerType === 'manual',
    );
};

export const useWithdrawalDetails = (requestId: string, type: string) =>
    useQuery({
        queryKey: trackDetailsKeys.withdrawal(requestId),
        queryFn: () => fetchWithdrawalDetails(requestId),
        enabled: !!requestId && type === 'WITHDRAWAL',
    });

export const usePaymentRequestDetails = (
    retailerId: string | null,
    cmsTxnId: string,
    type: string,
) =>
    useQuery({
        queryKey: trackDetailsKeys.paymentRequest(retailerId, cmsTxnId),
        queryFn: () => fetchPaymentRequestDetails(retailerId!, cmsTxnId),
        enabled: !!retailerId && !!cmsTxnId && type === 'PAYMENT_REQUEST',
    });

export const useCommercialCalculation = (
    userId: string | null,
    transactionCustomId: string | undefined,
) =>
    useQuery({
        queryKey: trackDetailsKeys.commercial(userId, transactionCustomId),
        queryFn: () =>
            fetchCommercialCalculation(userId!, transactionCustomId!),
        enabled: false,
    });

/**
 * Fetch attachments for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useAttachment = (ticketId: string, type: string) => {
    return useRequestAttachmentQuery(
        ticketId,
        type,
        trackDetailsKeys.attachment(ticketId),
        !!ticketId && ['SUPPORT', 'RECHARGE', 'WITHDRAWAL'].includes(type),
    );
};

/**
 * Get term and condition pdf
 */
export const useAirpaySingleStatus = ({
    userId,
    orderId,
    headerType,
}: AirpaySingleTransactionProps) => {
    return usePgTransactionStatusQuery(
        userId,
        orderId,
        trackDetailsKeys.payment(userId, orderId),
        !!userId && headerType === 'online',
    );
};
