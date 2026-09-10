import type { BbpsHistoryFilterData } from '../model/historyDetails.model';

export const historyDetailsKeys = {
    recharge: (userId: string) => ['recharge_history', userId] as const,
    bbpsTransactions: (
        userId: string,
        search?: string,
        filterData?: BbpsHistoryFilterData,
    ) =>
        search !== undefined && filterData !== undefined
            ? (['bbps_transaction_history', userId, search, filterData] as const)
            : (['bbps_transaction_history', userId] as const),
};
