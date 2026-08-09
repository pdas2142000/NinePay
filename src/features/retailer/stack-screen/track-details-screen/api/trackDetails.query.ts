import { useQuery } from '@tanstack/react-query';
import {
    AirpaySingleTransactionApi,
    getAttachment,
    getRechargeRequest,
    getSupportTicketRequest,
} from './trackDetails.api';
import { trackDetailsKeys } from './trackDetails.key';
import { AirpaySingleTransactionProps } from '../model/trackDetails.model';

/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useSupportTicketDetails = (ticketId: string, type?: string) => {
    return useQuery({
        queryKey: trackDetailsKeys.support(ticketId),
        queryFn: () => getSupportTicketRequest(ticketId),
        enabled: !!ticketId && type === 'SUPPORT',
    });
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
    return useQuery({
        queryKey: trackDetailsKeys.recharge(rechargeId),
        queryFn: () => getRechargeRequest(rechargeId),
        enabled: !!rechargeId && type === 'RECHARGE' && headerType === 'manual',
    });
};

/**
 * Fetch attachments for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useAttachment = (ticketId: string, type: string) => {
    return useQuery<string>({
        queryKey: trackDetailsKeys.attachment(ticketId),
        queryFn: () => getAttachment(ticketId, type),
        enabled: !!ticketId,
    });
};

/**
 * Get term and condition pdf
 */
export const useAirpaySingleStatus = ({
    userId,
    orderId,
    headerType,
}: AirpaySingleTransactionProps) => {
    return useQuery({
        queryKey: trackDetailsKeys.payment(userId, orderId),
        queryFn: () => AirpaySingleTransactionApi(userId, orderId),
        enabled: !!userId && headerType === 'online',
    });
};
