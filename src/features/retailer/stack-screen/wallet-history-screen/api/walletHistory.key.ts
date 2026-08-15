/**Local Import */
import { FilterData } from '../model/historyFilter.model';

export const walletHistoryKeys = {
    list: (userId: string | null, filterData: FilterData) =>
        ['wallet_history', userId, filterData] as const,
};
