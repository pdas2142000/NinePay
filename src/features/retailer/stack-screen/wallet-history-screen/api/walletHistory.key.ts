/**Local Import */
import { FilterData } from '../model/historyFilter.model';

export const walletHistoryKeys = {
    list: (
        userId: string | null,
        search: string,
        filterData: FilterData,
    ) => ['wallet_history', userId, search, filterData] as const,
};
