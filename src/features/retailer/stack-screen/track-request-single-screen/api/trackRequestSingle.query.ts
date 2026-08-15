/**Local Import */
import {
    useInfiniteSupportRequestsQuery,
    usePgTransactionsQuery,
    useRechargeRequestsQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { RequestTabType } from '../model/trackRequestSingle.model';
import { trackRequestSingleKeys } from '@features/retailer/shared/api/retailerShared.key';

export const useGetSupportRequest = (
    userId: string | null,
    activeToggle: RequestTabType | undefined,
) => {
    return useInfiniteSupportRequestsQuery(
        userId,
        trackRequestSingleKeys.support(userId),
        !!userId && activeToggle === 'SUPPORT',
        (page) => ({ size: '10', page }),
    );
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
    return useRechargeRequestsQuery(
        userId,
        trackRequestSingleKeys.recharge(userId),
        !!userId && activeToggle === 'RECHARGE',
    );
};

/**
 * Get PG transaction request history
 */
export const usePGTransactionRequestHistory = (userId: string | null) => {
    return usePgTransactionsQuery(
        userId,
        trackRequestSingleKeys.paymentHistory(userId),
        !!userId,
    );
};
