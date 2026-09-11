import type { BbpsHistoryFilterData } from '../model/historyDetails.model';

export const historyDetailsKeys = {
    recharge: (
        userId: string,
        accountNumber?: string,
        filterData?: BbpsHistoryFilterData,
    ) =>
        accountNumber !== undefined && filterData !== undefined
            ? ([
                  'recharge_history',
                  userId,
                  accountNumber,
                  filterData.startDate,
                  filterData.endDate,
                  filterData.transactionStatus,
              ] as const)
            : (['recharge_history', userId] as const),
    bbpsTransactions: (
        userId: string,
        search?: string,
        filterData?: BbpsHistoryFilterData,
    ) =>
        search !== undefined && filterData !== undefined
            ? ([
                  'bbps_transaction_history',
                  userId,
                  search,
                  filterData,
              ] as const)
            : (['bbps_transaction_history', userId] as const),
};
