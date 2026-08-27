import type { BbpsHistoryFilterData } from '../model/historyDetails.model';

export const historyDetailsKeys = {
    bbpsTransactions: (
        userId: string,
        search: string,
        filterData: BbpsHistoryFilterData,
    ) => ['bbps_transaction_history', userId, search, filterData] as const,
};
