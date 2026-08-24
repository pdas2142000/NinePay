/**Local Import */
import {
    usePgTransactionStatusQuery,
    useRechargeDetailsQuery,
    useRequestAttachmentQuery,
    useSupportTicketQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { trackDetailsKeys } from '@features/retailer/shared/api/retailerShared.key';
import { AirpaySingleTransactionProps } from '../model/trackDetails.model';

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
        !!ticketId && ['SUPPORT', 'RECHARGE'].includes(type),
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
