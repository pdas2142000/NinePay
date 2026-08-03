import { useQuery } from '@tanstack/react-query';
import {
    getAttachment,
    getRechargeRequest,
    getSupportTicketRequest,
} from './trackDetails.service';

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
export const useRechargeDetails = (rechargeId: string, type: string) => {
    return useQuery({
        queryKey: ['recharge_details_key', rechargeId],
        queryFn: () => getRechargeRequest(rechargeId),
        enabled: !!rechargeId && type === 'RECHARGE',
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
