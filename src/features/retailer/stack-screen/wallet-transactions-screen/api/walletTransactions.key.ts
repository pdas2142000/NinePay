/**Local Import */
import { FilterData } from '../model/historyFilter.model';

export const walletTransactionsKeys = {
    list: (
        userId: string | null,
        search: string,
        filterData: FilterData,
    ) => ['wallet_transactions', userId, search, filterData] as const,
};
