import { useQuery } from '@tanstack/react-query';
import { RequestTabType } from '../model/trackRequestSingle.model';
import { getRechargeRequest, getSupportRequest } from './trackRequest.service';

/**
 * Fetch support tickets with infinite pagination.
 * @param userId
 * @param filterData
 * @returns
 */
export const useGetSupportRequest = (
    userId: string | null,
    activeToggle: RequestTabType | undefined,
) => {
    console.log('userId', userId, activeToggle);
    return useQuery({
        queryKey: ['track_support_request', userId, 'SUPPORT'],
        queryFn: () => getSupportRequest(userId!),
        enabled: !!userId && activeToggle === 'SUPPORT',
    });
};

/**
 * Fetch recharge tickets .
 * @param userId
 * @param activeToggle
 * @returns
 */
export const useRechargeRequest = (
    userId: string | null,
    activeToggle: RequestTabType,
) => {
    return useQuery({
        queryKey: ['recharge_request', userId, 'RECHARGE'],
        queryFn: () => getRechargeRequest(userId!),
        enabled: !!userId && activeToggle === 'RECHARGE',
    });
};
