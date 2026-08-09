import { useQuery } from '@tanstack/react-query';
import {
    AirpaySingleTransactionApi,
    getAttachment,
    getRechargeRequest,
    getSupportTicketRequest,
} from './trackDetails.service';
import { AirpaySingleTransactionProps } from '../model/trackDetails.model';

/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useSupportTicketDetails = (ticketId: string, type?: string) => {
    return useQuery({
        queryKey: ['suooprt_details_key', ticketId],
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
        queryKey: ['recharge_details_key', rechargeId],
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
        queryKey: ['attachment_key', ticketId],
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
        queryKey: ['airpay_single_status', userId, orderId],
        queryFn: () => AirpaySingleTransactionApi(userId, orderId),
        enabled: !!userId && headerType === 'online',
    });
};
