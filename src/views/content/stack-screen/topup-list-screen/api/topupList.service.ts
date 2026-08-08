import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    ManualRequestResponse,
    OnlineTopupHistoryResponse,
    TopupFilterData,
} from '../model/topupLIst.model';
import { formatDate } from '../../../../../utils';

export const OnlineTopupHistoryApi = async (
    userId: string | null,
    page: number,
): Promise<OnlineTopupHistoryResponse> => {
    return makeRequest<OnlineTopupHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: 'api/v1/users/airpay-transactions',
        params: {
            userId: userId,
            size: '10',
            page,
        },
    });
};

/**
 * Recharge request API
 * @param userId
 * @param filterData
 * @param pageParam
 * @returns
 */
export const ManualTopupHistoryApi = async (
    userId: string,
    filterData: TopupFilterData,
    pageParam: number,
): Promise<ManualRequestResponse> => {
    return makeRequest<ManualRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${userId}/all`,
        params: {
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
            page: pageParam,
        },
    });
};
