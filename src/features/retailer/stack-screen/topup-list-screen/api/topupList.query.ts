/**Local Import */
import {
    useInfinitePgTransactionsQuery,
    useInfiniteRechargeRequestsQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { TopupFilterData } from '../model/topupList.model';
import { topupListKeys } from '@features/retailer/shared/api/retailerShared.key';
import { formatDate } from '@utils';

export const useOnlineTopupHistory = (userId: string | null, type: string) => {
    return useInfinitePgTransactionsQuery(
        userId,
        topupListKeys.online(userId, type),
        !!userId && type === 'online',
        '10',
    );
};

/**
 * Get manual topup history
 * @param userId
 * @param type
 */
export const useManualTopupHistory = (
    userId: string | null,
    type: string,
    filterData: TopupFilterData,
) => {
    return useInfiniteRechargeRequestsQuery(
        userId,
        topupListKeys.manual(userId, type, filterData),
        !!userId && type === 'manual',
        (page) => ({
            ...(filterData.status && { status: filterData.status }),
            ...(filterData.startDate && {
                startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.endDate && {
                endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.rqtId && { rqtId: filterData.rqtId }),
            ...(filterData.mode && { mode: filterData.mode }),
            size: '10',
            page,
        }),
    );
};
